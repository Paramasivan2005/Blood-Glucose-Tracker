import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import pool from "../config/db.js"
import { registerValidator, loginValidator } from "../validators/authValidator.js"
import { generateAccessToken, generateRefreshToken, hashRefreshToken } from "../utils/tokenUtils.js"
import { randomInt } from "crypto"
import { sendPasswordResetOTP } from "../services/emailService.js"


const refreshCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/api/auth",
}

const setRefreshCookie = (res, token) => {
    res.cookie("refreshToken", token, {
        ...refreshCookieOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
};

// signup logic
export const registerUser = async (req, res) => {
    try {
        // validate request body
        const validation = registerValidator.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "validation failed",
            })
        }

        const { name, email, password } = validation.data;

        // checking email 
        const existingUser = await pool.query(
            `SELECT id FROM users WHERE email = $1`,
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already registered",
            });
        };

        // hashing password
        const salted = 12;
        const hashedPassword = await bcrypt.hash(password, salted);

        // insert into database
        const result = await pool.query(
            `INSERT INTO users(name, email, password)
            VALUES($1, $2, $3)
            RETURNING id, name, email, created_at
            `, [name, email, hashedPassword]
        );

        const user = result.rows[0];

        // generate jwt
        const accessToken = generateAccessToken(user.id);
        const refreshToken = generateRefreshToken(user.id)
        const decoded = jwt.decode(refreshToken);

        await pool.query(
            `INSERT INTO refresh_tokens
            (user_id,token_hash,expires_at)
            VALUES($1, $2, $3) `,
            [
                user.id,
                hashRefreshToken(refreshToken),
                new Date(decoded.exp * 1000)
            ]
        );

        setRefreshCookie(res, refreshToken);

        // send response
        return res.status(201).json({
            success: true,
            message: "Account created successfully",
            user,
        })
    } catch (error) {
        console.error("Signup error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

// Refresh access token
export const refreshAccessToken = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            success: false,
            message: "Refresh token is required",
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET
        );
    } catch {
        res.clearCookie("refreshToken", refreshCookieOptions);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired refresh token. Please log in again.",
        });
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const oldTokenHash = hashRefreshToken(refreshToken);

        const existingToken = await client.query(
            `SELECT id, user_id
             FROM refresh_tokens
             WHERE token_hash = $1
               AND user_id = $2
               AND revoked_at IS NULL
               AND expires_at > NOW()
             FOR UPDATE`,
            [oldTokenHash, decoded.userId]
        );

        if (existingToken.rows.length === 0) {
            await client.query("ROLLBACK");
            res.clearCookie("refreshToken", refreshCookieOptions);

            return res.status(401).json({
                success: false,
                message: "Refresh token is no longer valid. Please log in again.",
            });
        }

        // Revoke the old refresh token
        await client.query(
            `UPDATE refresh_tokens
             SET revoked_at = NOW()
             WHERE id = $1`,
            [existingToken.rows[0].id]
        );

        // Generate new tokens
        const newAccessToken = generateAccessToken(decoded.userId);
        const newRefreshToken = generateRefreshToken(decoded.userId);
        const newDecoded = jwt.decode(newRefreshToken);

        // Store the new refresh token hash
        await client.query(
            `INSERT INTO refresh_tokens
             (user_id, token_hash, expires_at)
             VALUES ($1, $2, $3)`,
            [
                decoded.userId,
                hashRefreshToken(newRefreshToken),
                new Date(newDecoded.exp * 1000),
            ]
        );

        await client.query("COMMIT");

        setRefreshCookie(res, newRefreshToken);

        return res.status(200).json({
            success: true,
            message: "Access token refreshed successfully",
            accessToken: newAccessToken,
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Token refresh error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not refresh token",
        });

    } finally {
        client.release();
    }
};

export const loginUser = async (req, res) => {
    try {
        const validation = loginValidator.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "validation failed",
            })
        }

        const { email, password } = validation.data;

        // finding user
        const result = await pool.query(
            `SELECT id, name, email, password
            FROM users
            WHERE email= $1`,
            [email.trim()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        };

        const user = result.rows[0];

        // compare password
        const isPasswordValid = await bcrypt.compare(
            password, user.password
        )
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "invalid email or password",
            });
        };

        // generate access and refresh token
        const accessToken = generateAccessToken(user.id);
        const refreshToken = generateRefreshToken(user.id);

        const decoded = jwt.decode(refreshToken)

        if (!decoded || typeof decoded === "string" || !decoded.exp) {
            throw new Error("Invalid refresh token configuration");
        }

        // store hashed refresh token in database
        await pool.query(
            `INSERT INTO refresh_tokens
            (user_id, token_hash, expires_at)
            VALUES($1, $2, $3)`,
            [
                user.id,
                hashRefreshToken(refreshToken),
                new Date(decoded.exp * 1000),
            ]
        );

        setRefreshCookie(res, refreshToken)

        // response
        return res.status(200).json({
            success: true,
            message: "Login successfull",
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        })
    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

export const forgetPassword = async (req, res) => {
    try {
        const { email } = req.body

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email is Required",
            });
        };

        const normalEmail = email.trim().toLowerCase();

        const result = await pool.query(
            `SELECT id, email FROM users WHERE LOWER(email) = $1`,
            [normalEmail]
        );

        if (result.rows.length === 0) {
            return res.status(200).json({
                success: true,
                message: "If the account exists, an OTP has been sent.",
            });
        };

        const user = result.rows[0];

        const otp = randomInt(100000, 1000000).toString();

        await pool.query(
            `INSERT INTO password_reset_otps
             (user_id, otp, expires_at, attempts, verified_at)
             VALUES ($1, $2, NOW() + INTERVAL '5 minutes', 0, NULL)
             ON CONFLICT (user_id)
             DO UPDATE SET
                otp = EXCLUDED.otp,
                expires_at = EXCLUDED.expires_at,
                attempts = 0,
                verified_at = NULL,
                created_at = NOW()`,
            [user.id, otp]
        );
        try {
            await sendPasswordResetOTP({
                to: user.email,
                otp,
            })
        } catch (emailErr) {
            await pool.query(
                `DELETE FROM password_reset_otps WHERE user_id = $1`,
                [user.id]
            );
            throw emailErr;
        }

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully in your Email.",
        })
    } catch (error) {
        console.error("Forgot password error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send OTP",
        });
    }
}

export const logout = (req, res) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        path: "/api/auth",
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};

export const verifyPasswordOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required",
            });
        }

        const result = await pool.query(
            `SELECT
        pr.id,
        pr.otp,
        pr.attempts,
        (pr.expires_at > NOW()) AS is_valid
     FROM password_reset_otps pr
     JOIN users u ON u.id = pr.user_id
     WHERE LOWER(u.email) = $1`,
            [email.trim().toLowerCase()]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid or Expired OTP",
            });
        }

        const resetData = result.rows[0];

        if (!resetData.is_valid) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired. Please request a new OTP.",
            });
        }

        if (resetData.attempts >= 5) {
            return res.status(429).json({
                success: false,
                message: "Maximum OTP attempts exceeded. Request a new OTP.",
            });
        }

        if (resetData.otp !== String(otp).trim()) {
            await pool.query(
                `UPDATE password_reset_otps
                 SET attempts = attempts + 1
                 WHERE id = $1`,
                [resetData.id]
            );

            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        await pool.query(
            `UPDATE password_reset_otps
             SET verified_at = NOW()
             WHERE id = $1`,
            [resetData.id]
        );

        return res.status(200).json({
            success: true,
            message: "OTP verified successfully",
        });
    } catch (error) {
        console.error("OTP verification error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to verify OTP",
        });
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Email, OTP and new password are required",
            });
        }

        if (typeof newPassword !== "string" || newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters",
            });
        }

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const result = await client.query(
                `SELECT
                    pr.id,
                    pr.user_id,
                    pr.otp,
                    pr.verified_at,
                    (pr.expires_at > NOW()) AS is_valid
                    FROM password_reset_otps pr
                    JOIN users u ON u.id = pr.user_id
                    WHERE LOWER(u.email) = $1
                    FOR UPDATE OF pr`,
                [email.trim().toLowerCase()]
            );

            if (result.rows.length === 0) {
                await client.query("ROLLBACK");

                return res.status(400).json({
                    success: false,
                    message: "Invalid password reset request",
                });
            }

            const resetData = result.rows[0];

            if (!resetData.is_valid) {
                await client.query("ROLLBACK");

                return res.status(400).json({
                    success: false,
                    message: "OTP verification required or expired",
                });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 12);

            await client.query(
                `UPDATE users SET password = $1 WHERE id = $2`,
                [hashedPassword, resetData.user_id]
            );

            await client.query(
                `DELETE FROM password_reset_otps WHERE id = $1`,
                [resetData.id]
            );

            await client.query("COMMIT");

            return res.status(200).json({
                success: true,
                message: "Password reset successfully",
            });

        } catch (error) {
            await client.query("ROLLBACK");
            throw error;
        } finally {
            client.release();
        }

    } catch (error) {
        console.error("Reset password error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to reset password",
        });
    }
};
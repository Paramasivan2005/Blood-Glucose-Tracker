import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import pool from "../config/db.js"
import { registerValidator, loginValidator } from "../validators/authValidator.js"
import { generateAccessToken, generateRefreshToken, hashRefreshToken } from "../utils/tokenUtils.js"
import { success } from "zod"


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
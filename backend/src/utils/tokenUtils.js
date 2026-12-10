import jwt from "jsonwebtoken"
import { randomUUID, createHash } from "node:crypto"

export const generateAccessToken = (userId) => {
    return jwt.sign(
        { userId },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m" }
    );
};

export const generateRefreshToken = (userId) => {
    return jwt.sign(
        { userId, jti: randomUUID(), },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "7d" }
    );
};

export const hashRefreshToken = (token) => {
    return createHash("sha256")
        .update(token)
        .digest("hex");
}
import jwt from "jsonwebtoken"
import { success } from "zod";
import { id } from "zod/v4/locales";

export const veifyAccessToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access token is required",
            });
        };

        const token = authHeader.split(" ")[1];

        const decored = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );

        req.user = {
            id: decored.userId,
        }

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token",
        });
    }
}

import pool from "../config/db.js";

// GET Profile
export const getProfile = async (req, res) => {
    const userId = req.user.id;

    try {
        const result = await pool.query(
            `SELECT id, name, email, phone
       FROM users
       WHERE id = $1`,
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user: result.rows[0],
        });
    } catch (error) {
        console.error("Get Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch profile",
        });
    }
};

// UPDATE Profile
export const updateProfile = async (req, res) => {
    const userId = req.user.id;
    const { name, phone } = req.body;

    try {
        const result = await pool.query(
            `UPDATE users
            SET name = $1,
            phone = $2
            WHERE id = $3
            RETURNING id, name, email, phone`,
            [name.trim(), phone || null, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: result.rows[0],
        });
    } catch (error) {
        console.error("Update Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update profile",
        });
    }
};

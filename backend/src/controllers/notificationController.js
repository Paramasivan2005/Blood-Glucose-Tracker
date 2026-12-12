
import pool from "../config/db.js";

// Get notifications
export const getNotifications = async (req, res) => {
    try {
        const userId = req.user.id;

        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 10, 1),
            50
        );

        const offset = Math.max(
            parseInt(req.query.offset) || 0,
            0
        );

        const result = await pool.query(
            `SELECT
                id,
                title,
                message,
                notification_type,
                is_read,
                metadata,
                created_at,
                read_at
             FROM notifications
             WHERE user_id = $1
             ORDER BY created_at DESC
             LIMIT $2 OFFSET $3`,
            [userId, limit + 1, offset]
        );

        const hasMore = result.rows.length > limit;
        const notifications = result.rows.slice(0, limit);

        return res.status(200).json({
            success: true,
            total: notifications.length,
            notifications,
            hasMore,
            nextOffset: hasMore ? offset + limit : null,
        });

    } catch (error) {
        console.error("Get notifications error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch notifications",
        });
    }
};


// Get unread notification count
export const getUnreadCount = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT COUNT(*) AS unread_count
             FROM notifications
             WHERE user_id = $1
             AND is_read = FALSE`,
            [userId]
        );

        return res.status(200).json({
            success: true,
            unreadCount: Number(result.rows[0].unread_count),
        });

    } catch (error) {
        console.error("Unread count error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch unread count",
        });
    }
};


// Mark a single notification as read
export const markNotificationAsRead = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const result = await pool.query(
            `UPDATE notifications
             SET is_read = TRUE,
                 read_at = COALESCE(read_at, NOW())
             WHERE id = $1
               AND user_id = $2
             RETURNING id, is_read, read_at`,
            [id, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Notification not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification marked as read",
            notification: result.rows[0],
        });

    } catch (error) {
        console.error("Mark notification as read error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update notification",
        });
    }
};


// Mark all notifications as read
export const markAllNotificationsAsRead = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `UPDATE notifications
             SET is_read = TRUE,
                 read_at = NOW()
             WHERE user_id = $1
               AND is_read = FALSE
             RETURNING id`,
            [userId]
        );

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read",
            updatedCount: result.rowCount,
        });

    } catch (error) {
        console.error("Mark all notifications error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update notifications",
        });
    }
};


// Delete a notification
export const deleteNotification = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM notifications
             WHERE id = $1
               AND user_id = $2
             RETURNING id`,
            [id, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Notification not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification deleted successfully",
        });

    } catch (error) {
        console.error("Delete notification error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete notification",
        });
    }
};

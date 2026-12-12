import express from "express";
import {
    getNotifications,
    getUnreadCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
} from "../controllers/notificationController.js";
import { verifyAccessToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyAccessToken, getNotifications);
router.get("/unread-count", verifyAccessToken, getUnreadCount);
router.patch("/read-all", verifyAccessToken, markAllNotificationsAsRead);
router.patch("/:id/read", verifyAccessToken, markNotificationAsRead);
router.delete("/:id", verifyAccessToken, deleteNotification);

export default router;

import express from "express";
import { verifyAccessToken } from "../middleware/authMiddleware.js";
import { getDashboard } from "../controllers/dashboardController.js";

const router = express.Router();
router.get("/", verifyAccessToken, getDashboard)

export default router;
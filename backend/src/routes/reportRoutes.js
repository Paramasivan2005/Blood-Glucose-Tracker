import express from "express";
import { getReport } from "../controllers/reportController.js";
import { verifyAccessToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyAccessToken, getReport);

export default router;

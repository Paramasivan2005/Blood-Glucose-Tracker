
import express from "express";
import {
    getProfile,
    updateProfile,
} from "../controllers/profileController.js";

import { verifyAccessToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user's profile
router.get("/", verifyAccessToken, getProfile);

// Update logged-in user's profile
router.put("/", verifyAccessToken, updateProfile);

export default router;

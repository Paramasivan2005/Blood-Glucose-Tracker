import express from "express";
import {
    registerUser,
    refreshAccessToken,
    loginUser,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/refresh", refreshAccessToken);
router.post("/login", loginUser)

export default router;
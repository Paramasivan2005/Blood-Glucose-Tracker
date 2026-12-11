import express from "express";
import {
    registerUser,
    refreshAccessToken,
    loginUser,
    forgetPassword,
    verifyPasswordOTP,
    resetPassword,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/refresh", refreshAccessToken);
router.post("/login", loginUser)
router.post("/forgot-password", forgetPassword);
router.post("/verify-otp", verifyPasswordOTP);
router.post("/reset-password", resetPassword);

export default router;
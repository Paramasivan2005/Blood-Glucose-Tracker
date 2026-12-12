import express from "express";

import {
    addReading,
    getReadings,
    updateReading,
    deleteReading,
} from "../controllers/readingController.js";

import { verifyAccessToken } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";
import { addReadingSchema } from "../validators/readingValidator.js";

const router = express.Router();

// CREATE
router.post("/", verifyAccessToken, validate(addReadingSchema), addReading);

// READ
router.get("/", verifyAccessToken, getReadings);

// UPDATE
router.put("/:id", verifyAccessToken, validate(addReadingSchema), updateReading);

// DELETE
router.delete("/:id", verifyAccessToken, deleteReading);

export default router;

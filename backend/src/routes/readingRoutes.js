import express from "express";
import { addReading,getReadings } from "../controllers/readingController.js"
import { verifyAccessToken } from "../middleware/authMiddleware.js"
import { validate } from "../middleware/validateMiddleware.js"
import { addReadingSchema } from "../validators/readingValidator.js"

const router = express.Router();

router.post("/",verifyAccessToken, validate(addReadingSchema), addReading);
router.get("/", verifyAccessToken, getReadings);

export default router;
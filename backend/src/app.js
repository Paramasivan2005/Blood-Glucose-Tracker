import express from "express";
import cors from "cors";
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js"
import readingRoute from "./routes/readingRoutes.js"
import dashboardRoute from "./routes/dashboardRoutes.js"
import reportRoutes from "./routes/reportRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";


const app = express();

app.use(cookieParser());

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}))

app.use(express.json());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
});

app.use("/api", limiter);
app.use("/api/auth", authRoutes)
app.use("/api/readings", readingRoute)
app.use("/api/dashboard", dashboardRoute)
app.use("/api/reports", reportRoutes);
app.use("/api/auth/profile", profileRoutes);
app.use("/api/notifications", notificationRoutes);

export default app;
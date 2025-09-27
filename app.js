import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth/index.js";
import userRoutes from "./routes/users/index.js";
import healthRoutes from "./routes/health-check/index.js";
import connectDB from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/user", userRoutes);

export default app;

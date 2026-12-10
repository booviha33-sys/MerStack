
import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";
import dns from "node:dns";
import path from "node:path";
import { pathToFileURL } from "node:url";

// ------------------------------------
// IMPORT ROUTES
// ------------------------------------

import authRoutes from "./routes/authroute.js";
import userRoute from "./routes/userroute.js";
import taskRoute from "./routes/taskroute.js";

// ------------------------------------
// LOAD ENVIRONMENT VARIABLES
// ------------------------------------

dotenv.config();

// Configure DNS for MongoDB Atlas SRV lookup
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
const PORT = process.env.PORT || 5001;

// ------------------------------------
// MIDDLEWARE
// ------------------------------------

app.use(helmet());

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ------------------------------------
// HOME ROUTE
// ------------------------------------

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Demo5 Backend is running successfully!",
        database:
            mongoose.connection.readyState === 1
                ? "MongoDB Atlas Connected"
                : "MongoDB Disconnected"
    });
});

// ------------------------------------
// API ROUTES
// ------------------------------------

// Authentication routes
app.use("/api/auth", authRoutes);

// User routes
app.use("/api/users", userRoute);

// Task routes
app.use("/api/tasks", taskRoute);

// ------------------------------------
// 404 ROUTE
// ------------------------------------

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// ------------------------------------
// GLOBAL ERROR HANDLER
// ------------------------------------

app.use((err, req, res, next) => {
    console.error("Server Error:", err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// ------------------------------------
// MONGODB CONFIGURATION
// ------------------------------------

mongoose.set("sanitizeFilter", true);

// ------------------------------------
// EXPORT EXPRESS APP FOR JEST
// ------------------------------------

export default app;

// ------------------------------------
// START SERVER
// ------------------------------------

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas Connected");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log("Authentication routes: /api/auth");
            console.log("User routes: /api/users");
            console.log("Task routes: /api/tasks");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exitCode = 1;
    }
};

// ------------------------------------
// START ONLY WHEN EXECUTED DIRECTLY
// ------------------------------------

const isMainModule =
    process.argv[1] &&
    import.meta.url === pathToFileURL(
        path.resolve(process.argv[1])
    ).href;

if (isMainModule) {
    startServer();
}

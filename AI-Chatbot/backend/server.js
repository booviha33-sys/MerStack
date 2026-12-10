
import dotenv from "dotenv";

// Load environment variables before importing routes
dotenv.config();

const { default: express } = await import("express");
const { default: cors } = await import("cors");
const { default: connectDB } = await import("./config/db.js");
const { default: chatRoutes } = await import("./routes/chatRoutes.js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Chatbot Backend is Running!"
    });
});

// Chat routes
app.use("/api/chat", chatRoutes);

// 404 middleware
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});

// Error middleware
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log("AI CHATBOT BACKEND STARTED");
            console.log(`Server: http://localhost:${PORT}`);
            console.log(`Chat API: http://localhost:${PORT}/api/chat`);
            console.log(`History API: http://localhost:${PORT}/api/chat/history`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

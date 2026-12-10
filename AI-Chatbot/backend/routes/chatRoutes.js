
import express from "express";
import Chat from "../models/Chat.js";
import responseEngine from "../services/responseEngine.js";

const router = express.Router();

// POST: Send a message and receive a chatbot response
router.post("/", async (req, res) => {
    try {
        const { message, chatId } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message cannot be empty"
            });
        }

        let chat;

        // Find an existing chat or create a new one
        if (chatId) {
            chat = await Chat.findById(chatId);

            if (!chat) {
                return res.status(404).json({
                    success: false,
                    message: "Chat not found"
                });
            }
        } else {
            chat = new Chat({
                title: message.trim().substring(0, 30),
                messages: []
            });
        }

        // Generate response using our custom engine
        const botReply = responseEngine(message);

        // Save both messages
        chat.messages.push({
            role: "user",
            content: message.trim()
        });

        chat.messages.push({
            role: "assistant",
            content: botReply
        });

        await chat.save();

        res.status(200).json({
            success: true,
            chatId: chat._id,
            reply: botReply,
            chat
        });

    } catch (error) {
        console.error("Chat API Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to process chat message"
        });
    }
});

// GET: Retrieve all chat history
router.get("/history", async (req, res) => {
    try {
        const chats = await Chat.find()
            .sort({ updatedAt: -1 })
            .select("title messages createdAt updatedAt");

        res.status(200).json({
            success: true,
            chats
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve chat history"
        });
    }
});

// GET: Retrieve a single chat
router.get("/:chatId", async (req, res) => {
    try {
        const chat = await Chat.findById(req.params.chatId);

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        res.status(200).json({
            success: true,
            chat
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve chat"
        });
    }
});

// DELETE: Delete a chat
router.delete("/:chatId", async (req, res) => {
    try {
        const chat = await Chat.findByIdAndDelete(req.params.chatId);

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Chat deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete chat"
        });
    }
});

export default router;

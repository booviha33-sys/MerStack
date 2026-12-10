
import React, { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

import {
    sendMessage,
    getChatHistory,
    getChatById
} from "./services/chatService";

import "./App.css";

function App() {
    const [chats, setChats] = useState([]);
    const [activeChatId, setActiveChatId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [error, setError] = useState("");

    // Load chat history
    const loadHistory = async () => {
        try {
            const data = await getChatHistory();
            setChats(data.chats || []);
        } catch (err) {
            setError("Unable to load chat history. Check your backend.");
        }
    };

    useEffect(() => {
        loadHistory();
    }, []);

    // Start new chat
    const handleNewChat = () => {
        setActiveChatId(null);
        setMessages([]);
        setError("");
    };

    // Select previous conversation
    const handleSelectChat = async (chatId) => {
        try {
            setError("");
            const data = await getChatById(chatId);

            setActiveChatId(chatId);
            setMessages(data.chat.messages || []);
        } catch (err) {
            setError("Unable to open this conversation.");
        }
    };

    // Send message to AI
    const handleSendMessage = async (message) => {
        if (loading) return;

        setLoading(true);
        setError("");

        const previousMessages = [...messages];

        setMessages((current) => [
            ...current,
            {
                role: "user",
                content: message
            }
        ]);

        try {
            const data = await sendMessage(message, activeChatId);

            setActiveChatId(data.chatId);
            setMessages(data.messages || []);

            await loadHistory();
        } catch (err) {
            setMessages(previousMessages);

            const errorMessage =
                err.response?.data?.message ||
                "Unable to send your message. Please try again.";

            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // Delete chat
    const handleDeleteChat = async (chatId) => {
        if (!window.confirm("Are you sure you want to delete this chat?")) {
            return;
        }

        try {
            await fetch(`http://localhost:5001/api/chat/${chatId}`, {
                method: "DELETE"
            });

            setChats((current) =>
                current.filter((chat) => chat._id !== chatId)
            );

            if (activeChatId === chatId) {
                handleNewChat();
            }
        } catch (err) {
            setError("Unable to delete conversation.");
        }
    };

    return (
        <div className="app-container">
            <Sidebar
                chats={chats}
                activeChatId={activeChatId}
                onNewChat={handleNewChat}
                onSelectChat={handleSelectChat}
                onDeleteChat={handleDeleteChat}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="main-content">
                {error && (
                    <div className="error-banner">
                        {error}
                        <button onClick={() => setError("")}>×</button>
                    </div>
                )}

                <ChatWindow
                    messages={messages}
                    loading={loading}
                    onSend={handleSendMessage}
                    onOpenSidebar={() => setSidebarOpen(true)}
                />
            </div>
        </div>
    );
}

export default App;


import React from "react";
import { MessageSquare, Plus, Trash2, PanelLeftClose } from "lucide-react";

function Sidebar({
    chats,
    activeChatId,
    onNewChat,
    onSelectChat,
    onDeleteChat,
    isOpen,
    onClose
}) {
    return (
        <aside className={`sidebar ${isOpen ? "open" : ""}`}>
            <div className="sidebar-header">
                <div className="brand">
                    <div className="brand-icon">AI</div>
                    <h2>ChatBot</h2>
                </div>

                <button className="icon-btn mobile-close" onClick={onClose}>
                    <PanelLeftClose size={20} />
                </button>
            </div>

            <button className="new-chat-btn" onClick={onNewChat}>
                <Plus size={19} />
                <span>New Chat</span>
            </button>

            <div className="history-heading">YOUR HISTORY</div>

            <div className="chat-history">
                {chats.length === 0 ? (
                    <p className="empty-history">No conversations yet</p>
                ) : (
                    chats.map((chat) => (
                        <div
                            key={chat._id}
                            className={`history-item ${
                                activeChatId === chat._id ? "active" : ""
                            }`}
                        >
                            <button
                                className="history-select"
                                onClick={() => onSelectChat(chat._id)}
                            >
                                <MessageSquare size={17} />
                                <span>{chat.title || "New Chat"}</span>
                            </button>

                            <button
                                className="delete-chat"
                                title="Delete chat"
                                onClick={() => onDeleteChat(chat._id)}
                            >
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))
                )}
            </div>

            <div className="sidebar-footer">
                <div className="avatar">AI</div>
                <div>
                    <strong>AI Assistant</strong>
                    <small>Personal Chatbot</small>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;

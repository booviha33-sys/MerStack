
import React from "react";
import { Bot, User } from "lucide-react";

function Message({ message }) {
    const isUser = message.role === "user";

    return (
        <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>
            <div className={`message-avatar ${isUser ? "user-avatar" : "ai-avatar"}`}>
                {isUser ? <User size={18} /> : <Bot size={19} />}
            </div>

            <div className="message-content">
                <div className="message-name">
                    {isUser ? "You" : "AI Assistant"}
                </div>

                <div className="message-text">
                    {message.content}
                </div>
            </div>
        </div>
    );
}

export default Message;

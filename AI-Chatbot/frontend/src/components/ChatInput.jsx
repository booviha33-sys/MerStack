
import React, { useState } from "react";
import { Send } from "lucide-react";

function ChatInput({ onSend, loading }) {
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage || loading) return;

        onSend(trimmedMessage);
        setMessage("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="input-area">
            <form className="chat-input-form" onSubmit={handleSubmit}>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message your AI assistant..."
                    rows={1}
                    disabled={loading}
                />

                <button
                    type="submit"
                    className="send-btn"
                    disabled={!message.trim() || loading}
                >
                    <Send size={19} />
                </button>
            </form>

            <p className="input-disclaimer">
                AI can make mistakes. Verify important information.
            </p>
        </div>
    );
}

export default ChatInput;

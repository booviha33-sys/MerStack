
import React, { useEffect, useRef } from "react";
import { Bot, Menu, Sparkles } from "lucide-react";
import Message from "./Message";
import ChatInput from "./ChatInput";

function ChatWindow({
    messages,
    loading,
    onSend,
    onOpenSidebar
}) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    return (
        <main className="chat-window">
            <header className="topbar">
                <button className="icon-btn" onClick={onOpenSidebar}>
                    <Menu size={21} />
                </button>

                <div className="topbar-title">
                    <Bot size={20} />
                    <span>AI Assistant</span>
                    <span className="online-dot"></span>
                </div>

                <div className="model-label">
                    <Sparkles size={15} />
                    AI Chat
                </div>
            </header>

            <section className="messages-container">
                {messages.length === 0 ? (
                    <div className="welcome-screen">
                        <div className="welcome-icon">
                            <Sparkles size={34} />
                        </div>

                        <h1>How can I help you today?</h1>

                        <p>
                            Ask me anything. Let's start a conversation!
                        </p>

                        <div className="suggestion-list">
                            <button onClick={() => onSend("Explain MERN stack")}>
                                Explain MERN stack
                            </button>

                            <button onClick={() => onSend("Write a Python program")}>
                                Write a Python program
                            </button>

                            <button onClick={() => onSend("What is Artificial Intelligence?")}>
                                What is Artificial Intelligence?
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="messages-list">
                        {messages.map((message, index) => (
                            <Message
                                key={message._id || index}
                                message={message}
                            />
                        ))}

                        {loading && (
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                                <small>AI is thinking...</small>
                            </div>
                        )}
                    </div>
                )}

                <div ref={bottomRef}></div>
            </section>

            <ChatInput onSend={onSend} loading={loading} />
        </main>
    );
}

export default ChatWindow;

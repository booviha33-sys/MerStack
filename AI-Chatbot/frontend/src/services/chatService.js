
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5001/api/chat",
    headers: {
        "Content-Type": "application/json"
    }
});

// Send message to AI
export const sendMessage = async (message, chatId) => {
    const response = await API.post("/", {
        message,
        chatId
    });

    return response.data;
};

// Get all chat history
export const getChatHistory = async () => {
    const response = await API.get("/history");
    return response.data;
};

// Get a particular conversation
export const getChatById = async (chatId) => {
    const response = await API.get(`/${chatId}`);
    return response.data;
};

export default API;

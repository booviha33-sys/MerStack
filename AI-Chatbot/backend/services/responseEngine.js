
const responseEngine = (userMessage) => {
    const message = userMessage.toLowerCase().trim();

    // 1. Empty message
    if (!message) {
        return "Please type something so I can help you.";
    }

    // 2. Greetings
    if (/^(hi|hello|hey|hii|hai)\b/.test(message)) {
        return "Hello! 👋 Welcome! I'm your ChatFlow assistant. How can I help you today?";
    }

    // 3. How are you?
    if (message.includes("how are you")) {
        return "I'm doing great! 😊 Thanks for asking. What would you like to talk about?";
    }

    // 4. Bot introduction
    if (
        message.includes("who are you") ||
        message.includes("what are you")
    ) {
        return "I'm ChatFlow, a chatbot powered by a custom JavaScript response engine. I can help with programming basics, technology, and general questions.";
    }

    // 5. Name
    if (message.includes("your name")) {
        return "My name is ChatFlow! 😊";
    }

    // 6. Programming languages
    if (message.includes("javascript")) {
        return "JavaScript is a programming language used to build interactive websites and applications. It works in browsers and on servers through Node.js.";
    }

    if (message.includes("python")) {
        return "Python is a beginner-friendly programming language used in web development, automation, data science, and machine learning.";
    }

    if (message.includes("java")) {
        return "Java is an object-oriented programming language commonly used for enterprise applications, backend systems, and Android development.";
    }

    if (message.includes("c++") || message.includes("cpp")) {
        return "C++ is a powerful programming language that supports object-oriented and procedural programming. It is widely used in system software and competitive programming.";
    }

    // 7. Web development
    if (message.includes("html")) {
        return "HTML stands for HyperText Markup Language. It provides the structure of a web page using elements such as headings, paragraphs, images, and links.";
    }

    if (message.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It controls the appearance of websites, including colors, layouts, spacing, and animations.";
    }

    if (message.includes("react")) {
        return "React is a JavaScript library for building user interfaces using reusable components, props, and state.";
    }

    if (message.includes("node") || message.includes("express")) {
        return "Node.js allows JavaScript to run outside the browser. Express is a Node.js framework that helps build APIs and web servers.";
    }

    // 8. Database
    if (message.includes("mongodb")) {
        return "MongoDB is a NoSQL database that stores data in flexible, JSON-like documents. It works well with Node.js applications.";
    }

    if (message.includes("database")) {
        return "A database is an organized collection of data. It helps applications store, retrieve, update, and manage information.";
    }

    // 9. AI and machine learning
    if (
        message.includes("artificial intelligence") ||
        message === "what is ai"
    ) {
        return "Artificial Intelligence (AI) is the field of creating computer systems that perform tasks that normally require human intelligence, such as understanding language and recognizing patterns.";
    }

    if (message.includes("machine learning")) {
        return "Machine Learning is a branch of AI in which computers learn patterns from data and use them to make predictions or decisions.";
    }

    if (message.includes("deep learning")) {
        return "Deep Learning is a branch of Machine Learning that uses neural networks with multiple layers to learn complex patterns.";
    }

    // 10. Help
    if (
        message === "help" ||
        message.includes("what can you do")
    ) {
        return "I can answer questions about JavaScript, Python, Java, C++, HTML, CSS, React, Node.js, MongoDB, AI, and Machine Learning. Try asking me about one of these topics!";
    }

    // 11. Thanks
    if (
        message.includes("thank you") ||
        message === "thanks"
    ) {
        return "You're very welcome! 😊 Let me know if you need anything else.";
    }

    // 12. Goodbye
    if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {
        return "Goodbye! 👋 Have a wonderful day. Come back whenever you need help!";
    }

    // 13. Default response
    return "That's an interesting question! I'm still learning how to respond to different topics. Currently, I can help with programming, web development, databases, AI, and Machine Learning. Try asking me about one of these topics.";
};

export default responseEngine;

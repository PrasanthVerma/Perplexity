import {Server} from "socket.io"
import cookie from "cookie"
import jwt from "jsonwebtoken"
import chatModel from "../models/chat.model.js"
import messageModel from "../models/message.model.js"
import { streamResponse, generateChatTitle } from "../services/ai.services.js"

let io;

export function initSocket (httpServer){
    io = new Server(httpServer, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true
        }
    })

    // Auth Middleware
    io.use((socket, next) => {
        const cookies = cookie.parse(socket.request.headers.cookie || '');
        const token = cookies.token;
        if (!token) {
            return next(new Error("Authentication error"));
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            socket.user = decoded;
            next();
        } catch (err) {
            next(new Error("Authentication error"));
        }
    });

    io.on("connection", (socket) => {
        console.log("a user connected via socket:", socket.user.id);

        socket.on("sendMessage", async (data) => {
            const { message, chat: chatId, tempMessageId } = data;
            
            try {
                let actualChatId = chatId;
                let chatTitle = null;

                if (!actualChatId) {
                    chatTitle = await generateChatTitle(message);
                    const chat = await chatModel.create({
                        user: socket.user.id,
                        title: chatTitle
                    });
                    actualChatId = chat._id;
                }

                const userMessage = await messageModel.create({
                    chat: actualChatId,
                    content: message,
                    role: "user"
                });

                // Acknowledge user message creation
                socket.emit("message-acknowledged", { 
                    userMessage, 
                    chatTitle,
                    tempMessageId,
                    chatId: actualChatId
                });

                const messages = await messageModel.find({ chat: actualChatId }).sort({ createdAt: 1 });

                // Stream response
                const aiResponseText = await streamResponse(messages, (chunk) => {
                    socket.emit("chunk-received", {
                        chatId: actualChatId,
                        tempMessageId,
                        chunk
                    });
                });

                // Save final context
                const aiMessage = await messageModel.create({
                    chat: actualChatId,
                    content: aiResponseText,
                    role: "ai"
                });

                socket.emit("message-complete", {
                    aiMessage,
                    chatId: actualChatId,
                    tempMessageId
                });

            } catch (err) {
                console.error("Socket error processing message:", err);
                socket.emit("error", { message: "Error processing the message." });
            }
        });

        socket.on("disconnect", () => {
            console.log("user disconnected", socket.id);
        });
    })
}

export function getIO(){
    if(!io){
        throw new Error("Socket.io not initialized")
    }
    return io
}
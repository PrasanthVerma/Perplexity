import { generateResponse, generateChatTitle } from "../services/ai.services.js";
import chatModel from "../models/chat.model.js"
import messageModel from "../models/message.model.js"

async function messageController(req, res) {
    const { message, chat: chatId } = req.body


    // console.log(message)
    // console.log(chatTitle)

    let chatTitle = null, chat = null;
    if (!chatId) {
        chatTitle = await generateChatTitle(message);
        chat = await chatModel.create({
            user: req.user.id,
            title: chatTitle
        });
    }

    const messages = await messageModel.find({ chat: chatId });
    const aiResponse = await generateResponse(messages);
    const aiMessage = await messageModel.create({
        chat: chatId || chat._id,
        content: aiResponse,
        role: "ai"
    })
    const userMessage = await messageModel.create({
        chat: chatId || chat._id,
        content: message,
        role: "user"
    })

    return res.status(200).json({
        title: chatTitle,
        aiMessage: aiMessage,
        userMessage: userMessage
    })
}

async function getChats(req, res) {
    try {
        const chats = await chatModel.find({ user: req.user.id }).sort({ createdAt: -1 }); // Sort by newest first
        return res.status(200).json({
            success: true,
            chats
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching chats",
            error: error.message
        });
    }
}

async function getMessages(req, res) {
    const { chatId } = req.params;
    try {
        // Check if chat exists and belongs to the authenticated user
        const chat = await chatModel.findOne({ _id: chatId, user: req.user.id });
        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found or you do not have access to it"
            });
        }

        // Fetch all messages for the chat, sorted by creation time
        const messages = await messageModel.find({ chat: chatId }).sort({ createdAt: 1 });
        return res.status(200).json({
            success: true,
            messages
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching messages",
            error: error.message
        });
    }
}

export default {
    messageController,
    getChats,
    getMessages
}

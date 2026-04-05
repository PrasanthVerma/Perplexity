import { generateResponse, generateChatTitle } from "../services/ai.services.js";
import chatModel from "../models/chat.model.js"
import messageModel from "../models/message.model.js"

async function messageController(req, res) {
    const { message } = req.body

    const chatTitle = await generateChatTitle(message);

    console.log(message)
    console.log(chatTitle)

    const aiResponse = await generateResponse(message);

    const chat = await chatModel.create({
        user: req.user.id,
        title: chatTitle
    });
    const aiMessage = await messageModel.create({
        chat: chat._id,
        content: aiResponse,
        role: "ai"
    })
    const userMessage = await messageModel.create({
        chat: chat._id,
        content: message,
        role: "user"
    })

    return res.status(200).json({
        title: chatTitle,
        aiMessage: aiMessage,
        userMessage: userMessage
    })
}

export default {
    messageController
}

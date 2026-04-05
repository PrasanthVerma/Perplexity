import { generateResponse } from "../services/ai.services.js";

async function messageController(req, res) {
    const { message } = req.body


    console.log(message)

    const aiResponse = await generateResponse(message);

    return res.status(200).json({
        aiMessage: aiResponse,
        success: true
    })
}

export default {
    messageController
}
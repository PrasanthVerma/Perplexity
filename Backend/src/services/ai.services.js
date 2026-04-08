import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage, AIMessage } from "@langchain/core/messages";
import { ChatMistralAI } from "@langchain/mistralai"

const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});

const mistralModel = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API_KEY
})

export async function generateResponse(messages)
{
try {
  const response = messages.map((msg) => {
    if (msg.role === "user") {
      return new HumanMessage(msg.content);
    } else if (msg.role === "ai") {
      return new AIMessage(msg.content);
    }
  });
  const result = await geminiModel.invoke(response);
  console.log("AI Response:", result.text);
  return result.text;
} catch (err) {
  console.error("Error generating response:", err);
  return "Sorry, I couldn't generate a response at this time.";
}
}

export async function streamResponse(messages, onChunk) {
  try {
    const response = messages.map((msg) => {
      if (msg.role === "user") {
        return new HumanMessage(msg.content);
      } else if (msg.role === "ai" || msg.role === "assistant") {
        return new AIMessage(msg.content);
      }
    });
    
    // We filter out any undefined elements produced by mapping issues
    const validResponse = response.filter(r => r !== undefined);

    const stream = await geminiModel.stream(validResponse);
    let fullText = "";
    for await (const chunk of stream) {
      // Chunk content can be a string or structured object in some Langchain versions, but usually a string
      const textChunk = typeof chunk.content === 'string' ? chunk.content : (chunk.text || "");
      if (textChunk) {
        fullText += textChunk;
        onChunk(textChunk);
      }
    }
    return fullText;
  } catch (err) {
    console.error("Error streaming response:", err);
    onChunk("Sorry, I couldn't generate a response at this time.");
    return "Sorry, I couldn't generate a response at this time.";
  }
}


export async function generateChatTitle(message) {
  try {
    const response = await mistralModel.invoke([new SystemMessage(`You are a helpful assistant that generates concise and descriptive titles for chat conversations.
            
            User will provide you with the first message of a chat conversation, and you will generate a title that captures the essence of the conversation in 2-4 words. The title should be clear, relevant, and engaging, giving users a quick understanding of the chat's topic.  `),
    new HumanMessage(`Generate a title for a chat conversation based on the following first message:
            "${message}"
            `)]);
    console.log("Generated Chat Title:", response.text);
    return response.text;
  } catch (err) {
    console.error("Error generating chat title:", err);
    return "Sorry, I couldn't generate a chat title at this time.";
  }
}

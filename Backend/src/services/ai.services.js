import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage, AIMessage } from "@langchain/core/messages";
import { ChatMistralAI } from "@langchain/mistralai"
import { tavily } from "@tavily/core";

const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});

const mistralModel = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API_KEY
});

// Initialize Tavily client
const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

async function augmentWithContext(messagesArray) {
  // Extract the latest user query for web search
  const lastUserMessage = messagesArray.slice().reverse().find(msg => msg.role === 'user');
  let contextSnippet = "";

  if (lastUserMessage) {
    try {
      const searchResult = await tvly.search(lastUserMessage.content, { 
        searchDepth: "basic", 
        maxResults: 3 
      });
      
      if (searchResult.results && searchResult.results.length > 0) {
        contextSnippet = searchResult.results.map(r => `Source: ${r.url}\nContent: ${r.content}`).join("\n\n");
      }
    } catch (error) {
      console.error("Tavily search error:", error);
    }
  }

  // Convert generic message formats to LangChain primitives
  const langchainMessages = messagesArray.map((msg) => {
    if (msg.role === "user") {
      return new HumanMessage(msg.content);
    } else if (msg.role === "ai" || msg.role === "assistant") {
      return new AIMessage(msg.content);
    } else if (msg.role === "system") {
      return new SystemMessage(msg.content);
    }
  }).filter(r => r !== undefined);

  // Prepend context to the conversation
  if (contextSnippet) {
    langchainMessages.unshift(new SystemMessage(`You are a helpful AI assistant. You have access to the following real-time web search results to help answer the user's query:\n\n${contextSnippet}\n\nUse this information to provide an accurate, up-to-date, and comprehensive answer. Cite the sources using the provided URLs if you use the information.`));
  } else if (!langchainMessages.some(m => m instanceof SystemMessage)) {
    langchainMessages.unshift(new SystemMessage(`You are a helpful AI assistant.`));
  }

  return langchainMessages;
}

export async function generateResponse(messages) {
  try {
    const enhancedMessages = await augmentWithContext(messages);
    const result = await geminiModel.invoke(enhancedMessages);
    console.log("AI Response:", result.text);
    return result.text;
  } catch (err) {
    console.error("Error generating response:", err);
    return "Sorry, I couldn't generate a response at this time.";
  }
}

export async function streamResponse(messages, onChunk) {
  try {
    const enhancedMessages = await augmentWithContext(messages);

    const stream = await geminiModel.stream(enhancedMessages);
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

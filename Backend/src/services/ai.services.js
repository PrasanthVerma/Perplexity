import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});


export async function generateResponse(message) {
  try {
    const response = await model.invoke([new HumanMessage(message)]);
    console.log("AI Response:", response.text);
    return response.text;
  } catch (err) {
    console.error("Error generating response:", err);
    return "Sorry, I couldn't generate a response at this time.";
  }
}


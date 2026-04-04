import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});


async function testAI() {
  try {
    const response = await model.invoke(["Why do parrots talk?Explain under 100 words."]);
    console.log(response.content);
  } catch (error) {
    console.error("Error testing AI:", error);
  }
}

export default testAI
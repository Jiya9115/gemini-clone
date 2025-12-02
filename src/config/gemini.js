import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyBGLuafHqgjqW2-oBk_p9zYs2nf2ZQzCCA"; 
const MODEL_NAME = "gemini-2.0-flash";

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: MODEL_NAME });

export default async function runChat(prompt) {
  try {
    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to Gemini. Check your API Key.";
  }
}

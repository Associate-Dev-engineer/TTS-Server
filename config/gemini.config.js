import { GoogleGenAI } from "@google/genai";
import { configDotenv } from "dotenv";

configDotenv(); // env

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Chat : Generate content
async function generateChat(script) {
  try {
    const chat = ai.chats.create({ model: process.env.GEMINI_MODEL });
    const response = await chat.sendMessage({
      message: `Summarize this text : ${script}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating chat:", error.message);
  }
}

export { generateChat };

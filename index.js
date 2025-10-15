import { config } from "dotenv";
import express from "express";
import cors from "cors";

// file imports
import { generateChat } from "./config/gemini.config.js";
import { textToSpeech } from "./config/elevenlabs.config.js";

// App setup
const app = express();
config(); // env

// Middleware
app.use(express.json());
app.use(cors());

// Chat Route
app.post("/chat", async (req, res) => {
  const { text } = req.body;

  try {
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }
    console.log("Content:", text);

    // Generate chat text
    const response = await generateChat(text);
    console.log("summarize text:", response);

    // Generate audio buffer
    const audioBuffer = await textToSpeech(response);
    console.log("Audio Buffer:", audioBuffer);

    // Convert buffer → Base64 for JSON
    const audioBase64 = audioBuffer.toString("base64");
    console.log("ConvertedToBase64:", audioBase64);

    res.json({
      success: true,
      response: response,
      audio: audioBase64,
      audioMimeType: "audio/mpeg",
    });
  } catch (error) {
    console.log("Failed to get ai & elevenlabs not worked..");

    console.error("Chat error:", error.message);
    res.status(500).json({ error: "Failed to generate response" });
  }
});

// Server listen
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

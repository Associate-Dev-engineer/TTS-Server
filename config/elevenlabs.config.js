import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { configDotenv } from "dotenv";

configDotenv(); // Load .env variables

const client = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

const VOICE_ID = process.env.ELEVENLABS_VOICE_ID;
const MODEL_ID = "eleven_multilingual_v2";
const OUTPUT_FORMAT = "mp3_44100_128";

// ✅ TTS : From Elevenlabs
async function textToSpeech(text) {
  try {
    if (!text) throw new Error("Text is required");

    const response = await client.textToSpeech.convert(VOICE_ID, {
      text,
      model_id: MODEL_ID,
      output_format: OUTPUT_FORMAT,
    });

    // 🔥 Convert ReadableStream → Buffer
    const chunks = [];
    for await (const chunk of response) {
      chunks.push(chunk);
    }
    const audioBuffer = Buffer.concat(chunks);

    return audioBuffer;
  } catch (error) {
    console.error("Text-to-Speech error:", error.message);
    throw error;
  }
}

export { textToSpeech };

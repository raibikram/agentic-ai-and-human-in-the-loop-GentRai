import "dotenv/config"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
export class LLMS {
  // qroq
  static groq = new ChatGroq({
    model: process.env.GROQ_GPT_MODEL,
    temperature: 0,
    maxRetries: 2,
  });

  // gemini
  static gemini = new ChatGoogleGenerativeAI({
    model: process.env.GOOGLE_GEMINI_MODEL,
    maxOutputTokens: 2048,
  });
}

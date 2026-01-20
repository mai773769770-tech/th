import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Fallback for safety, though env is required

// Initialize the client
const ai = new GoogleGenAI({ apiKey });

export const streamChatResponse = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[],
  onChunk: (text: string) => void
) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are TellHow AI (also known as Taihao Power Assistant). You are a professional, helpful, and concise customer support agent specializing in power equipment, device manuals, troubleshooting, and maintenance services. Keep your responses structured and easy to read.",
      },
      history: history,
    });

    const result = await chat.sendMessageStream({ message });

    for await (const chunk of result) {
      // Direct access to text property as per guidance
      if (chunk.text) {
        onChunk(chunk.text);
      }
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    onChunk("\n[System Error: Unable to connect to AI service. Please check your network or API key.]");
  }
};
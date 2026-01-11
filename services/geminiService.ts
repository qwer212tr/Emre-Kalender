
import { GoogleGenAI } from "@google/genai";

/**
 * Generates a simple text response using the gemini-3-flash-preview model.
 * @param prompt The user's input string.
 * @returns The generated text response.
 */
export async function generateSimpleResponse(prompt: string): Promise<string | undefined> {
  // Fix: Directly use process.env.API_KEY for initialization as required by guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a minimalist philosopher. Your responses are poetic, brief, and focus on zen concepts.",
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
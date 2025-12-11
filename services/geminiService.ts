import { GoogleGenAI } from "@google/genai";
import { FALLBACK_POEMS } from "../constants";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

const getRandomFallbackPoem = () => {
  const index = Math.floor(Math.random() * FALLBACK_POEMS.length);
  return FALLBACK_POEMS[index];
};

export const generateLovePoemStream = async (
  topic: string, 
  onChunk: (text: string) => void
): Promise<void> => {
  // Check if API Key exists. If not, simulate a delay and return fallback.
  if (!apiKey) {
    console.warn("No API Key provided. Using fallback mode.");
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate thinking
    onChunk(getRandomFallbackPoem());
    return;
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      请为一位名叫“农秋敏”的女孩写一首浪漫的情诗。
      风格要温柔、深情，带一点古典韵味但通俗易懂。
      包含关键词：${topic || '永恒的爱'}。
      请直接输出诗歌内容，不要带解释。
      字数控制在100字以内。
    `;

    const responseStream = await ai.models.generateContentStream({
      model,
      contents: prompt,
      config: {
        temperature: 1.0, // High creativity
        candidateCount: 1,
      }
    });

    let hasContent = false;
    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        hasContent = true;
        onChunk(text);
      }
    }
    
    if (!hasContent) {
        throw new Error("Empty response");
    }

  } catch (error) {
    console.error("Gemini API Error (likely blocked or network issue):", error);
    // Graceful fallback for network errors (common in restricted regions)
    // We simulate a streaming effect for the fallback poem
    const fallback = getRandomFallbackPoem();
    // Simply return the whole text or simulate chunks if needed. 
    // For simplicity/reliability in error state, just return it.
    onChunk(fallback);
  }
};
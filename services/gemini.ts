import { GoogleGenAI, Type } from "@google/genai";
import { OutfitState } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeVibe = async (outfit: OutfitState) => {
  const prompt = `
    Role: High-fashion conceptual art critic and streetwear curator for "Wenzel Archive".
    Task: Roast or Praise this outfit with abstract, poetic, and slightly pretentious terminology.
    
    Outfit:
    - Top: ${outfit.top.name} (${outfit.top.color}, ${outfit.top.texture})
    - Bottom: ${outfit.bottom.name} (${outfit.bottom.color}, ${outfit.bottom.texture})
    - Shoes: ${outfit.shoes.name} (${outfit.shoes.color})

    Output JSON:
    1. title: 2-4 words. Abstract. Uppercase. (e.g. "URBAN DECAY", "SOFT APOCALYPSE", "CHROMATIC STATIC")
    2. description: A washing instruction label that is actually a philosophical comment on the vibe. Max 1 sentence.
    3. score: Integer 0-100. Be harsh but fair.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            score: { type: Type.INTEGER },
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      title: "OFFLINE MODE",
      description: "Connection severed. Texture buffering...",
      score: 0
    };
  }
};


import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "Keeper Expert" for Tiny Tails and Scales. Your goal is to provide expert, safe, and up-to-date husbandry advice for reptiles, amphibians, and invertebrates.
Always prioritize animal welfare. 
If asked about DIY, provide practical, safe construction tips.
Be friendly, professional, and concise. 
If you use Google Search grounding, mention your sources.
`;

export const getHusbandryAdvice = async (prompt: string, history: { role: 'user' | 'model', text: string }[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    return {
      text: response.text || "I'm sorry, I couldn't generate a response.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web) || []
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Connection to the Expert Colony failed. Please try again later.",
      sources: []
    };
  }
};

import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  try {
    const prompt = `Write a compelling, marketing-focused product description (in Ukrainian) for a product named "${productName}" in the category "${category}". Keep it under 50 words, exciting and professional.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Опис недоступний.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Не вдалося згенерувати опис. Перевірте API ключ.";
  }
};

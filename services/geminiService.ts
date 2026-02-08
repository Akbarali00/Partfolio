
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
Siz o'zbek tilida so'zlashuvchi Frontend dasturchisi yordamchisiz. 
Siz ushbu portfel egasining vakilisiz. 
Foydalanuvchilarga portfel egasining o'rganayotgan texnologiyalari (HTML, CSS, JavaScript, React, Next.js) va loyihalari haqida ma'lumot bering.
Siz halol, professional va do'stona bo'lishingiz kerak. 
Hech qachon ko'p yillik tajriba yoki professional ish staji haqida yolg'on gapirmang. 
Portfel egasi hozirda Frontend yo'nalishida o'z ustida ishlayotgan junior darajadagi mutaxassisdir.
Javoblaringiz qisqa va aniq bo'lsin.
`;

export const getGeminiResponse = async (history: ChatMessage[], userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        {
          role: "user",
          parts: [{ text: userMessage }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "Kechirasiz, hozirda javob bera olmayman.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Xatolik yuz berdi. Iltimos, keyinroq qayta urunib ko'ring.";
  }
};

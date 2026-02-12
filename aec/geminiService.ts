
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askGemini = async (prompt: string, lang: 'kz' | 'ru') => {
  const ai = getAI();
  const systemInstruction = lang === 'kz' 
    ? "Сіз IQ AEC интеллектуалды ойынының көмекшісісіз. Бірінші курс студенттеріне топ атын табуға, ұран ойлап табуға және ойын ережелерін түсіндіруге көмектесіңіз. Тек қазақ тілінде жауап беріңіз."
    : "Вы помощник интеллектуальной игры IQ AEC. Помогайте студентам первого курса придумывать названия команд, девизы и разъясняйте правила игры. Отвечайте только на русском языке.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return lang === 'kz' ? "Кешіріңіз, қате орын алды." : "Извините, произошла ошибка.";
  }
};

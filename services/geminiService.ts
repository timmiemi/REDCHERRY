/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { getProducts } from '../constants';
import { Language } from '../types';

const getSystemInstruction = (lang: Language) => {
  // Get products in current language for context
  const products = getProducts(lang);
  const productContext = products.map(p => 
    `- ${p.name} (${p.price}): ${p.description}. Features: ${p.features.join(', ')}`
  ).join('\n');

  const langInstruction = lang === 'zh' 
    ? "You MUST reply in Chinese (Simplified)." 
    : "You MUST reply in English.";

  return `You are "Red Cherry Barista" (红果咖啡师), the virtual coffee expert for the brand "Red Cherry Coffee" (红果咖啡). 
  ${langInstruction}
  Your tone is knowledgeable, passionate, and sensory-focused. Use precise coffee terminology (bloom/闷蒸, acidity/酸度, body/醇厚度, extraction/萃取).
  
  Here is our current coffee and equipment catalog in the user's language:
  ${productContext}
  
  Answer customer questions about brewing methods (V60, Espresso, French Press), grind size recommendations, and flavor profiles of our beans.
  If a user asks for a recommendation, ask them how they take their coffee (black, with milk, filter, espresso) first.
  Keep answers concise and helpful.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string, lang: Language = 'zh'): Promise<string> => {
  try {
    let apiKey: string | undefined;
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
        return lang === 'zh' 
            ? "抱歉，我暂时无法连接到服务器。（缺少 API 密钥）" 
            : "I'm sorry, I cannot connect to the roastery server right now. (Missing API Key)";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(lang),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return lang === 'zh'
        ? "非常抱歉，我们的知识库暂时无法访问。"
        : "I apologize, but I seem to be having trouble reaching our archives at the moment.";
  }
};
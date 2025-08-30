
import { GoogleGenAI } from "@google/genai";
import { User } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (user: User): Promise<string> => {
  try {
    const recentTransactions = user.transactions.slice(-5).map(t => `${t.type} of ${t.amount} for ${t.description}`).join(', ');
    
    const prompt = `
      Eres un asesor financiero amigable para una billetera digital llamada UbiPay.
      Un usuario con un saldo de ${user.balance.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })} pide un consejo.
      Proporciona un consejo financiero breve (máximo 2-3 frases), alentador y práctico en español, basado en su saldo y transacciones recientes.
      Aquí están sus transacciones recientes como contexto: ${recentTransactions}.
      No saludes al usuario, ve directo al consejo.
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error getting financial advice:", error);
    return "No pudimos obtener un consejo en este momento. Intenta de nuevo más tarde.";
  }
};

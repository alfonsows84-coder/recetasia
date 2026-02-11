
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const RECIPE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    time: { type: Type.STRING },
    difficulty: { type: Type.STRING, description: "Fácil, Medio o Difícil" },
    category: { type: Type.STRING },
    appliances: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Lista de electrodomésticos necesarios (ej: Airfryer, Horno, Thermomix, Sartén, Olla)"
    },
    mealTime: { 
      type: Type.STRING, 
      description: "Momento ideal para la comida: Desayuno, Comida o Cena" 
    },
    tags: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          amount: { type: Type.STRING }
        },
        required: ["name", "amount"]
      }
    },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    nutritionalInfo: {
      type: Type.OBJECT,
      properties: {
        kcal: { type: Type.NUMBER },
        protein: { type: Type.STRING },
        carbs: { type: Type.STRING },
        fats: { type: Type.STRING }
      }
    }
  },
  required: ["name", "description", "time", "difficulty", "ingredients", "steps"]
};

export const extractRecipeFromText = async (text: string): Promise<Partial<Recipe>> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Extrae la receta del siguiente texto y devuélvela en formato JSON estructurado. Clasifica también qué electrodomésticos se usan (Airfryer, Horno, Thermomix, Sartén, Olla) y si es mejor para Desayuno, Comida o Cena: ${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECIPE_SCHEMA
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error (Extract Text):", error);
    throw error;
  }
};

export const extractRecipeFromImage = async (base64Data: string, mimeType: string): Promise<Partial<Recipe>> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          inlineData: {
            data: base64Data,
            mimeType: mimeType,
          },
        },
        {
          text: "Analiza esta imagen de una receta. Extrae el nombre, descripción, ingredientes con cantidades, pasos detallados, tiempo, dificultad, electrodomésticos necesarios y momento del día ideal (Desayuno/Comida/Cena). Devuélvelo todo en el formato JSON especificado.",
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: RECIPE_SCHEMA
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error (Extract Image):", error);
    throw error;
  }
};

export const generateRecipeFromPrompt = async (prompt: string): Promise<Partial<Recipe>> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Eres un chef experto. Crea una receta única basada en esta petición: "${prompt}". La receta debe ser creativa, precisa y deliciosa. Incluye la clasificación de electrodomésticos y el momento ideal (Desayuno, Comida o Cena).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECIPE_SCHEMA
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error (Generate):", error);
    throw error;
  }
};

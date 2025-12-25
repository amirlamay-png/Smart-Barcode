
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getProductDetails = async (barcode: string): Promise<Product | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for and provide detailed information for product with barcode ${barcode}. If it's an Egyptian product, specify so. Provide the response in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            barcode: { type: Type.STRING },
            name: { type: Type.STRING },
            brand: { type: Type.STRING },
            description: { type: Type.STRING },
            origin: { type: Type.STRING, description: "Egyptian or Imported" },
            manufacturer: { type: Type.STRING },
            imageUrl: { type: Type.STRING },
            ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
            allergens: { type: Type.ARRAY, items: { type: Type.STRING } },
            nutrition: {
              type: Type.OBJECT,
              properties: {
                calories: { type: Type.NUMBER },
                protein: { type: Type.NUMBER },
                fat: { type: Type.NUMBER },
                carbs: { type: Type.NUMBER },
                sugars: { type: Type.NUMBER },
                fiber: { type: Type.NUMBER },
                sodium: { type: Type.NUMBER }
              },
              required: ["calories", "protein", "fat", "carbs", "sugars", "fiber", "sodium"]
            },
            averagePrice: { type: Type.STRING },
            comparisons: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  storeName: { type: Type.STRING },
                  price: { type: Type.STRING },
                  link: { type: Type.STRING }
                }
              }
            },
            healthAnalysis: { type: Type.STRING },
            alternatives: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  benefit: { type: Type.STRING }
                }
              }
            }
          },
          required: ["name", "brand", "description", "origin", "nutrition"]
        }
      }
    });

    const data = JSON.parse(response.text);
    return {
      ...data,
      barcode,
      imageUrl: data.imageUrl || `https://picsum.photos/seed/${barcode}/400/400`
    };
  } catch (error) {
    console.error("Error fetching product details:", error);
    return null;
  }
};

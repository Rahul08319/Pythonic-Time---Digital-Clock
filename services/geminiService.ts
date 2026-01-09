
import { GoogleGenAI, Type } from "@google/genai";
import { PythonTip } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchPythonTip(): Promise<PythonTip> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a short, useful Python coding tip or fact. Include a title, a code snippet (no more than 5 lines), and a one-sentence explanation.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            code: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
          required: ["title", "code", "explanation"],
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching Python tip:", error);
    return {
      title: "Zen of Python",
      code: "import this",
      explanation: "Beautiful is better than ugly. Explicit is better than implicit."
    };
  }
}

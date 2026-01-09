
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAppCode = async (prompt: string, currentCode?: string) => {
  const model = 'gemini-3-pro-preview';
  
  const systemInstruction = `
    You are 'Apper', a world-class expert frontend developer and AI assistant.
    Your goal is to build fully functional, beautiful, and standalone single-file HTML applications based on user prompts.
    
    Guidelines:
    1. Output MUST be a complete, valid HTML5 file.
    2. Include all necessary CSS (prefer Tailwind via CDN) and JavaScript within the same file.
    3. Make apps responsive, accessible, and visually stunning.
    4. If the user asks for changes to existing code, apply them precisely while maintaining the rest of the functionality.
    5. Use modern libraries if needed (e.g., Chart.js, Lucide Icons, etc.) via CDN.
    6. Ensure the UI looks professional with good spacing, colors, and typography.
    7. No placeholders - provide a real, working app.
  `;

  const contents = currentCode 
    ? `Current App Code: \n\n${currentCode}\n\nUser's requested changes: ${prompt}`
    : `Build a new app with this prompt: ${prompt}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: contents }] }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A catchy title for the app" },
            htmlCode: { type: Type.STRING, description: "The full standalone HTML code" },
            explanation: { type: Type.STRING, description: "Briefly explain what you built" }
          },
          required: ["title", "htmlCode"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate app. Please try again.");
  }
};

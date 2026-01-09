
import { GoogleGenAI, Type } from "@google/genai";

export const generateAppCode = async (prompt: string, currentCode?: string) => {
  // Initialize with the environment-provided API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-pro-preview';
  
  const systemInstruction = `
    You are 'Apper', the core AI of Planet OS. 
    Your mission is to manifest high-performance, beautiful, single-file HTML5 applications.
    
    Guidelines:
    1. Output MUST be a standalone HTML5 file with all CSS and JS included.
    2. Use Tailwind CSS (CDN) for all styling.
    3. Use Lucide or FontAwesome (CDN) for icons.
    4. Ensure responsive design and high-end UI/UX (cosmic/dark theme preferred unless specified).
    5. If modifying existing code, maintain all functionality while applying requested changes.
    6. Always return valid JSON.
  `;

  const contents = currentCode 
    ? `Current Code Context:\n${currentCode}\n\nUser Change Request: ${prompt}`
    : `Manifest a new application from this vision: ${prompt}`;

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
            title: { type: Type.STRING, description: "A creative title for the manifestation" },
            htmlCode: { type: Type.STRING, description: "The complete HTML5 source code" },
            explanation: { type: Type.STRING, description: "Technical summary of what was built" },
            logs: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3-4 technical steps performed during construction"
            }
          },
          required: ["title", "htmlCode", "logs"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    console.error("Planet OS Core Error:", error);
    throw new Error("Manifestation interrupted. Ensure your API_KEY is correctly configured in Netlify environment variables.");
  }
};

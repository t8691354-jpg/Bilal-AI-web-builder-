import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateWebsiteStructure(prompt: string) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `You are a professional web designer and copywriter. 
  Generate a complete website structure in JSON format based on the user's prompt.
  The response must be a valid JSON object with a 'sections' array.
  Each section must have: 'id', 'type' (one of: hero, about, services, features, testimonials, pricing, blog, contact, footer), and 'content' (specific to the type).
  Make the content professional, SEO optimized, and highly relevant to the prompt.`;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      sections: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            type: { type: Type.STRING },
            content: { type: Type.OBJECT }
          },
          required: ["id", "type", "content"]
        }
      }
    },
    required: ["sections"]
  };

  try {
    const result = await ai.models.generateContent({
      model,
      contents: `Generate a website for: ${prompt}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema
      }
    });

    return JSON.parse(result.text);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}

export async function regenerateSectionContent(type: string, currentContent: any, prompt?: string) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `Regenerate the content for a ${type} section of a website. 
  Keep the same structure but improve the copy or change it based on the prompt if provided.
  Return only the JSON content object.`;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: `Current content: ${JSON.stringify(currentContent)}. ${prompt ? `Instructions: ${prompt}` : ""}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(result.text);
  } catch (error) {
    console.error("AI Regeneration Error:", error);
    throw error;
  }
}


import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Slide } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePresentationContent = async (
  prompt: string, 
  numSlides: number = 7,
  isUrl: boolean = false
): Promise<Partial<Slide>[]> => {
  const systemPrompt = `Create a professional presentation structure for the following ${isUrl ? 'URL or topic' : 'content'}: "${prompt}". 
    The presentation MUST have exactly ${numSlides} slides. 
    Each slide must have a title, 3-5 concise bullet points, a speaker note, a descriptive visual prompt for an image generator, and a layout recommendation.
    Ensure the content is insightful, professional, and engaging.
    If the input is a URL, use your internal tools or knowledge to summarize its key points accurately.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: systemPrompt,
    config: {
      tools: isUrl ? [{ googleSearch: {} }] : undefined,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            imagePrompt: { type: Type.STRING, description: "A detailed visual description of a professional image for this slide topic." },
            speakerNotes: { type: Type.STRING },
            layout: { 
              type: Type.STRING, 
              enum: ['title', 'content-left', 'content-right', 'full-image']
            }
          },
          required: ["title", "content", "imagePrompt", "speakerNotes", "layout"]
        }
      }
    }
  });

  const text = response.text || '[]';
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse presentation JSON", e);
    return [];
  }
};

export const generateSlideImage = async (imagePrompt: string): Promise<string | undefined> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A professional, high-quality, cinematic presentation stock image of: ${imagePrompt}. Style: Clean, modern, corporate aesthetic.` }]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating image:", error);
  }
  return undefined;
};

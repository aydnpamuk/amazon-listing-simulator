import { GoogleGenAI, Type } from '@google/genai';
import { ImageEditRequest, TranslateResponse } from '../types';
import { getApiKey } from './apiKeyStore';

export const editImageWithGemini = async (request: ImageEditRequest): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API anahtarı yapılandırılmamış. Lütfen Gemini API anahtarınızı girin.");
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: request.base64Image,
              mimeType: request.mimeType,
            },
          },
          {
            text: request.prompt,
          },
        ],
      },
    });

    // Find the image part in the response
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      throw new Error("No content parts found in the response.");
    }

    let newBase64Image = '';
    for (const part of parts) {
      if (part.inlineData) {
        newBase64Image = part.inlineData.data;
        break;
      }
    }

    if (!newBase64Image) {
      throw new Error("No image data returned from the model.");
    }

    return newBase64Image;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to edit image.");
  }
};

export const translateListingWithGemini = async (
  title: string,
  description: string,
  bullets: string[],
  targetLang: string
): Promise<TranslateResponse> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API anahtarı yapılandırılmamış. Lütfen Gemini API anahtarınızı girin.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Translate the following Amazon product listing content into ${targetLang}. Ensure the translation is natural, persuasive, and strictly suitable for e-commerce.

Original Title: ${title}

Original Description: ${description}

Original Bullets:
${bullets.map(b => `- ${b}`).join('\n')}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
           type: Type.OBJECT,
           properties: {
             title: { type: Type.STRING },
             description: { type: Type.STRING },
             bullets: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
             }
           },
           required: ["title", "description", "bullets"]
        }
      }
    });

    if (!response.text) {
       throw new Error("Empty response from Gemini.");
    }

    const result = JSON.parse(response.text.trim()) as TranslateResponse;
    return result;
  } catch (error: any) {
    console.error("Translation Error:", error);
    throw new Error(error.message || "Failed to translate listing.");
  }
};

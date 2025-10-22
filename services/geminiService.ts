
import { GoogleGenAI, Modality } from "@google/genai";

export async function generateMockup(
  logoBase64: string,
  logoMimeType: string,
  prompt: string
): Promise<string> {
  // Assume process.env.API_KEY is available in the environment
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const model = 'gemini-2.5-flash-image';

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: logoBase64,
              mimeType: logoMimeType,
            },
          },
          {
            text: `Place this logo onto a realistic product shot of: ${prompt}. The logo should be clearly visible and naturally integrated onto the product.`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // Find the image part in the response
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    throw new Error('No image was generated. The model may have refused the prompt.');

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        // More user-friendly error messages
        if (error.message.includes('429')) {
             throw new Error('API rate limit exceeded. Please try again later.');
        }
        if (error.message.includes('500')) {
            throw new Error('The AI service is currently unavailable. Please try again later.');
        }
        throw new Error(`Failed to generate mockup: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the mockup.");
  }
}

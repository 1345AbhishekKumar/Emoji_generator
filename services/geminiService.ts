import { GoogleGenAI, GenerateImagesResponse, GenerateImagesConfig } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getStrengthDescription = (strength: string): string => {
    switch (strength) {
        case 'Subtle':
            return 'with subtle details and a more minimalist feel.';
        case 'Balanced':
            return 'with a balanced level of detail and character.';
        case 'Strong':
            return 'with exaggerated features, vibrant colors, and a very expressive character.';
        default:
            return '';
    }
}

export const generateEmoji = async (userPrompt: string, style: string, strength: string): Promise<string> => {
  const detailedPrompt = `
Generate a single, modern, high-quality emoji with a **perfectly transparent background**.
The emoji should be based on the following concept: "${userPrompt}".

**Style requirements:**
- **Primary Style:** The emoji must have a clean, professional **${style} style**.
- **Strength:** The interpretation should be ${getStrengthDescription(strength)}
- **Clarity:** The design must be sharp, iconic, and easily recognizable at small sizes.
- **Composition:** Focus solely on the emoji subject. Do not add any text, watermarks, or extraneous elements.
- **Background:** The background MUST be 100% transparent (alpha transparency). No colors, gradients, or shadows behind the main subject.

**Output format:**
- High-resolution 1024x1024 PNG image.
- 1:1 aspect ratio.

**User's core concept:** "${userPrompt}"
`;

  try {
    const config: GenerateImagesConfig = {
      numberOfImages: 1,
      outputMimeType: 'image/png',
      aspectRatio: "1:1",
    };
    
    const response: GenerateImagesResponse = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: detailedPrompt,
      config,
    });

    if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image?.imageBytes) {
      return response.generatedImages[0].image.imageBytes; // This is a base64 encoded string
    } else {
      throw new Error('No image generated or image data is missing.');
    }
  } catch (error) {
    console.error("Error calling Gemini API for image generation:", error);
    if (error instanceof Error) {
        if (error.message.includes("API key not valid")) {
            throw new Error("Invalid API Key. Please check your Gemini API Key.");
        }
        if (error.message.includes("quota")) {
            throw new Error("API quota exceeded. Please check your Gemini plan and usage.");
        }
        throw new Error(`Gemini API error: ${error.message}`);
    }
    throw new Error('An unknown error occurred while communicating with the Gemini API.');
  }
};
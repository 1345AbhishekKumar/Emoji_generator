
import { GoogleGenAI, GenerateImagesResponse, GenerateImagesConfig } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateEmoji = async (userPrompt: string): Promise<string> => {
  const detailedPrompt = `
Generate a single, iconic, modern 3D-style emoji with a **perfectly transparent background**.
The emoji should be based on the following concept: "${userPrompt}".

The output MUST be a high-resolution 1024x1024 PNG image where the background is fully transparent.

Key requirements for the emoji:
1.  **Style:** 3D rendered, with smooth, soft shading and clearly defined rounded edges. It should look like a contemporary digital emoji, similar to those found on modern operating systems.
2.  **Expression:** Capture a neutral, friendly, or an explicitly requested expression (e.g., 'winking', 'surprised'). If not specified, default to a generally positive or neutral expression suitable for an emoji.
3.  **Clarity:** The emoji must be clean, sharp, and easily recognizable.
4.  **Background Integrity:** ABSOLUTELY NO background color, gradients, or any opaque elements behind the main emoji subject. The background must be pure alpha transparency.
5.  **Format & Resolution:** High-resolution 1024x1024 PNG.
6.  **Composition:** Focus solely on the emoji subject. Do not add any text, letters, numbers, watermarks, or extraneous decorative elements unless they are part of the requested emoji design (e.g., a hat on a cat emoji).
7.  **Aspect Ratio:** Maintain a 1:1 aspect ratio.
8.  **Simplicity:** While detailed, the emoji should retain the iconic simplicity expected of emojis.

User's core concept: "${userPrompt}"

Example styles (always with transparent backgrounds): "a glossy happy poo emoji on a transparent background", "a metallic robot face emoji with glowing blue eyes, transparent background", "a soft, fluffy smiling cloud emoji, transparent background".

Ensure the final image has the emoji isolated on a transparent background.
`;

  try {
    const config: GenerateImagesConfig = {
      numberOfImages: 1,
      outputMimeType: 'image/png', // Request PNG format for transparency
      aspectRatio: "1:1", // Enforce square aspect ratio
      // Resolution is primarily guided by the prompt for Imagen 4, aiming for 1024x1024.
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
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        // Check for specific Gemini error messages if available
        if (error.message.includes("API key not valid")) {
            throw new Error("Invalid API Key. Please check your Gemini API Key.");
        }
        if (error.message.includes("quota")) {
            throw new Error("API quota exceeded. Please check your Gemini plan and usage.");
        }
        // Rethrow a more generic message or the original one.
        throw new Error(`Gemini API error: ${error.message}`);
    }
    throw new Error('An unknown error occurred while communicating with the Gemini API.');
  }
};

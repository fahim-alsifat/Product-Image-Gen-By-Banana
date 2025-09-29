import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      }
    };
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

export const generateStyledImage = async (productImage: File, referenceImage: File): Promise<{ imageUrl: string, prompt: string }> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const productPart = await fileToGenerativePart(productImage);
  const referencePart = await fileToGenerativePart(referenceImage);
  const prompt = "Using the second image as a style reference for background, lighting, and composition, create a new product shot of the item in the first image. The product from the first image should be the sole focus.";

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          parts: [
            productPart,
            referencePart,
            { text: prompt },
          ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
      const base64ImageBytes: string = imagePart.inlineData.data;
      const mimeType = imagePart.inlineData.mimeType;
      const imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;
      return { imageUrl, prompt };
    } else {
      const textResponse = response.text;
      console.error("API did not return an image. Response:", textResponse);
      throw new Error(textResponse || 'Image generation failed: No image data received from API.');
    }
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    throw new Error(error.message || "Failed to communicate with the AI model.");
  }
};

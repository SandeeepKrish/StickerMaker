import fetch from "node-fetch";

// Hardcoded Hugging Face API Key (better to use .env for production)
const HF_API_KEY = process.env.HF_API_KEY;

//  Available Models
const MODELS = {
  ghibli: "nitrosocke/Ghibli-Diffusion",   // Studio Ghibli style
  openjourney: "prompthero/openjourney",   // MidJourney-like style
};

/**
 * Generate an image from text using Hugging Face models.
 * @param {string} prompt - The text prompt
 * @param {string} style - "ghibli" or "openjourney"
 * @returns {Buffer} - The generated image as a buffer
 */
export const generateGhibliImage = async (prompt, style = "ghibli") => {
  try {
    const model = MODELS[style] || MODELS.ghibli;
    console.log(` Generating image with model: ${model}`);

    const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt || "A cute Studio Ghibli style animated sticker",
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Hugging Face API error: ${response.status} ${errorText}`);
    }

    // Hugging Face returns raw image binary for image models
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    console.error(" Error in generateGhibliImage:", error.message);
    throw error;
  }
};

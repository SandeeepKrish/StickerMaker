import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { generateGhibliImage } from "../services/huggingFaceService.js";
import Sticker from "../models/Sticker.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

//  Create sticker from text prompt
export const createSticker = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const fileName = `text_${Date.now()}.png`;
    const fakePath = `/uploads/${fileName}`;

    const newSticker = await Sticker.create({
      prompt,
      filePath: fakePath,
    });

    res.status(201).json({
      message: "Sticker created from text",
      url: `${BASE_URL}${fakePath}`,
      sticker: newSticker,
    });
  } catch (error) {
    console.error(" Error creating sticker:", error);
    res.status(500).json({ message: "Failed to create sticker" });
  }
};

//  Get all stickers
export const getStickers = async (req, res) => {
  try {
    const stickers = await Sticker.findAll();
    res.json(stickers);
  } catch (error) {
    console.error(" Error fetching stickers:", error);
    res.status(500).json({ message: "Failed to fetch stickers" });
  }
};

//  Upload photo + Convert to Ghibli-style Sticker
export const uploadSticker = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No photo uploaded" });
    }

    const { model } = req.body; // optional: "ghibli" or "openjourney"
    const selectedModel = model || "ghibli";

    // Read uploaded photo buffer
    const photoBuffer = fs.readFileSync(req.file.path);

    // Generate Ghibli-style sticker
    const ghibliBuffer = await generateGhibliImage(
      "Turn this into a Studio Ghibli style sticker",
      selectedModel === "openjourney" ? "openjourney" : photoBuffer // fallback logic
    );

    // Save AI generated sticker
    const fileName = `ghibli_${Date.now()}.png`;
    const filePath = path.join(__dirname, "../uploads", fileName);
    fs.writeFileSync(filePath, ghibliBuffer);

    // Save metadata in DB
    const sticker = await Sticker.create({
      prompt: `Uploaded photo → ${selectedModel} style`,
      filePath: `/uploads/${fileName}`,
    });

    res.status(201).json({
      message: "Sticker generated successfully!",
      url: `${BASE_URL}/uploads/${fileName}`,
      sticker,
    });
  } catch (error) {
    console.error("Error generating sticker:", error);
    res.status(500).json({
      message: "Failed to generate Ghibli sticker",
      error: error.message,
    });
  }
};

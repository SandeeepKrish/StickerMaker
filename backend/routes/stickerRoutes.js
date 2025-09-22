import express from "express";
import multer from "multer";
import { createSticker, getStickers, uploadSticker } from "../controllers/stickerController.js";

const router = express.Router();

// Setup multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_")),
});

const upload = multer({ storage });

// 🎨 Generate sticker from text prompt
router.post("/", createSticker);

// 📂 Get all stickers
router.get("/", getStickers);

// 📸 Upload photo → Save as sticker
router.post(
  "/upload",
  upload.single("photo"), // 👈 field name must match frontend
  (req, res, next) => {
    console.log("📥 /api/stickers/upload hit!");
    next();
  },
  uploadSticker
);

export default router;

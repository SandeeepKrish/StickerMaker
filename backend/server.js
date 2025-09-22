import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

import stickerRoutes from "./routes/stickerRoutes.js";
import sequelize from "./config/db.js";
import "./models/Sticker.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 5000;

// ES module fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

//  Ensure uploads folder exists
import fs from "fs";
const uploadsPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath);
}

//  Serve uploads folder
app.use("/uploads", express.static(uploadsPath));

//  API Routes
app.use("/api/stickers", stickerRoutes);

//  Database connection & server start
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("MySQL Database synced");

    app.listen(PORT, () => {
      console.log(` Server running at ${PORT}`);
      console.log(` Stickers available at ${PORT}/uploads`);
    });
  })
  .catch((err) => {
    console.error(" Database connection failed:", err);
  });

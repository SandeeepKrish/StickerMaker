// backend/models/Sticker.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Sticker = sequelize.define("Sticker", {
  prompt: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  filePath: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

export default Sticker;

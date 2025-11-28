import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";
import { User } from "../userModels.js";
// import { sequelize } from ".../postgres.js";

export const Notification = sequelize.define("Notification", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: DataTypes.STRING,
  message: DataTypes.TEXT,
  type: DataTypes.STRING,
  read_status: { type: DataTypes.BOOLEAN, defaultValue: false }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

Notification.belongsTo(User, { foreignKey: "user_id" });

import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";
import { User } from "../userModels.js";
// import { sequelize } from ".../postgres.js";

export const UserExperience = sequelize.define("UserExperience", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: DataTypes.STRING,
  company: DataTypes.STRING,
  start_date: DataTypes.DATEONLY,
  end_date: DataTypes.DATEONLY,
  description: DataTypes.TEXT
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

UserExperience.belongsTo(User, { foreignKey: "user_id" });

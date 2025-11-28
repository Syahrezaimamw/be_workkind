import { DataTypes } from "sequelize";
import { sequelize } from "../../postgres.js";
// import { sequelize } from ".../postgres.js";

// import { sequelize } from "./index.js";
import Sequelize from "sequelize";
export const Skill = sequelize.define("Skill", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  skill_name: DataTypes.STRING
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import Sequelize from "sequelize";
import { User } from "../userModels.js";
import { sequelize } from "../../postgres.js";
// import { sequelize } from ".../postgres.js";

export const UserEducation = sequelize.define("UserEducation", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  school_name: DataTypes.STRING,
  degree: DataTypes.STRING,
  start_year: DataTypes.INTEGER,
  end_year: DataTypes.INTEGER,
  major: DataTypes.STRING,
  achievements: DataTypes.TEXT
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

UserEducation.belongsTo(User, { foreignKey: "user_id" });

import { DataTypes } from "sequelize";
import { sequelize } from "../../postgres.js";
import { User } from "../userModels.js";
// import { sequelize } from ".../postgres.js";

export const Portfolio = sequelize.define("Portfolio", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  cv_file: DataTypes.TEXT,
  portfolio_url: DataTypes.STRING,
  github_url: DataTypes.STRING,
  linkedin_url: DataTypes.STRING
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

Portfolio.belongsTo(User, { foreignKey: "user_id" });

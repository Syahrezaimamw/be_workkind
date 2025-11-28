import { DataTypes } from "sequelize";
// import { Sequelize } from "./index.js";
import Sequelize from "sequelize";
import { sequelize } from "../postgres.js";

export const Company = sequelize.define("Company", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  company_name: DataTypes.STRING,
  industry: DataTypes.STRING,
  description: DataTypes.TEXT,
  company_logo: DataTypes.TEXT,
  address: DataTypes.STRING,
  city: DataTypes.STRING,
  province: DataTypes.STRING,
  website: DataTypes.STRING,
  email: DataTypes.STRING,
  phone_number: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: "unverified" }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

import { DataTypes } from "sequelize";
import { Company } from "../companyModels.js";
import { sequelize } from "../../postgres.js";

export const CompanyAdmin = sequelize.define("CompanyAdmin", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  full_name: DataTypes.STRING,
  email: DataTypes.STRING,
  password_hash: DataTypes.STRING,
  phone_number: DataTypes.STRING,
  role: { type: DataTypes.STRING, defaultValue: "company_admin" }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

CompanyAdmin.belongsTo(Company, { foreignKey: "company_id" });

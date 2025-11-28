import { DataTypes } from "sequelize";
import { sequelize } from "../../postgres.js";
import { User } from "../userModels.js";
import { JobApplication } from "./jobAplication.js";
import { Company } from "../companyModels.js";

export const SKSConversion = sequelize.define("SKSConversion", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  internship_start: DataTypes.DATEONLY,
  internship_end: DataTypes.DATEONLY,
  total_hours: DataTypes.INTEGER,
  recommended_sks: DataTypes.INTEGER,
  lecturer_name: DataTypes.STRING,
  approval_status: { type: DataTypes.STRING, defaultValue: "pending" }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

SKSConversion.belongsTo(User, { foreignKey: "user_id" });
SKSConversion.belongsTo(Company, { foreignKey: "company_id" });
SKSConversion.belongsTo(JobApplication, { foreignKey: "job_application_id" });

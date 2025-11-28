import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";
import { Company } from "../companyModels.js";
import { CompanyAdmin } from "./companyAdmin.js";
// import { sequelize } from ".../postgres.js";

export const Job = sequelize.define("Job", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  job_title: DataTypes.STRING,
  job_type: DataTypes.STRING,
  job_mode: DataTypes.STRING,
  job_description: DataTypes.TEXT,
  job_requirements: DataTypes.TEXT,
  minimum_semester: DataTypes.INTEGER,
  minimum_education: DataTypes.STRING,
  salary_min: DataTypes.INTEGER,
  salary_max: DataTypes.INTEGER,
  work_hours: DataTypes.STRING,
  location: DataTypes.STRING,
  deadline: DataTypes.DATE,
  status: { type: DataTypes.STRING, defaultValue: "open" }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

Job.belongsTo(Company, { foreignKey: "company_id" });
Job.belongsTo(CompanyAdmin, { foreignKey: "admin_id" });

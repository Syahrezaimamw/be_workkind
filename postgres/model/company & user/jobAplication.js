import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";
import { User } from "../userModels.js";
import { Job } from "../company/jobModels.js";
import { Company } from "../companyModels.js";

export const JobApplication = sequelize.define("JobApplication", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  resume_file: DataTypes.TEXT,
  portfolio_link: DataTypes.STRING,
  cover_letter: DataTypes.TEXT,
  application_status: {
    type: DataTypes.STRING,
    defaultValue: "pending"
  }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

JobApplication.belongsTo(User, { foreignKey: "user_id" });
JobApplication.belongsTo(Job, { foreignKey: "job_id" });
JobApplication.belongsTo(Company, { foreignKey: "company_id" });

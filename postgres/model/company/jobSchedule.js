import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";
import { Job } from "./jobModels.js";
// import { sequelize } from ".../postgres.js";

export const JobSchedule = sequelize.define("JobSchedule", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  day: DataTypes.STRING,      // Senin, Selasa, dst
  time_range: DataTypes.STRING // Pagi, Siang, Malam
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

JobSchedule.belongsTo(Job, { foreignKey: "job_id" });

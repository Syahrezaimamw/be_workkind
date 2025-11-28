import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";// import { User } from "../userModels.js";
import { User } from "../userModels.js";
// import { sequelize } from ".../postgres.js";


export const UserSchedule = sequelize.define("UserSchedule", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  day: DataTypes.STRING,      // senin, selasa, dll
  time_range: DataTypes.STRING  // pagi, siang, sore
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

UserSchedule.belongsTo(User, { foreignKey: "user_id" });

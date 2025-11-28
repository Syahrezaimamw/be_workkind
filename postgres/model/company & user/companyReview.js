import { DataTypes } from "sequelize";
// import { sequelize } from "./index.js";
import { sequelize } from "../../postgres.js";
import { User } from "../userModels.js";
import { Company } from "../companyModels.js";
// import { sequelize } from ".../postgres.js";

export const CompanyReview = sequelize.define("CompanyReview", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  rating: DataTypes.INTEGER,
  review_text: DataTypes.TEXT
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});

CompanyReview.belongsTo(User, { foreignKey: "user_id" });
CompanyReview.belongsTo(Company, { foreignKey: "company_id" });

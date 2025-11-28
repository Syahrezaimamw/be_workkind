import { DataTypes } from "sequelize";
import Sequelize from "sequelize";
import { sequelize } from "../postgres.js";


export const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  full_name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  password_hash: DataTypes.STRING,
  phone_number: DataTypes.STRING,
  birth_date: DataTypes.DATEONLY,
  gender: DataTypes.STRING,
  address: DataTypes.STRING,
  city: DataTypes.STRING,
  province: DataTypes.STRING,
  university_name: DataTypes.STRING,
  major: DataTypes.STRING,
  current_status: DataTypes.STRING,
  semester: DataTypes.INTEGER,
  skills_summary: DataTypes.TEXT,
  profile_photo: DataTypes.TEXT,
  role: { type: DataTypes.STRING, defaultValue: "user" }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini     // opsional, biar nama tabel lowercase
  timestamps: false        // opsional
}
);

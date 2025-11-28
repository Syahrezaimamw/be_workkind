// import { sequelize } from "./index.js";
import { Skill } from "./skills.js";
import { sequelize } from "../../postgres.js";
import { DataTypes } from "sequelize";

import { User } from "../userModels.js";
// import { sequelize } from ".../pos";


export const UserSkill = sequelize.define("UserSkill", {
  level: {
    type: DataTypes.STRING,
  },
  acquired_at: {
    type: DataTypes.DATE,
  },
  proof_link: {
    type: DataTypes.STRING,
  }
}, {
  schema: "jobHunter",     // ⬅️ Tambahkan ini
  timestamps: false        // opsional
});


User.belongsToMany(Skill, { through: UserSkill });
Skill.belongsToMany(User, { through: UserSkill });

UserSkill.belongsTo(User);
UserSkill.belongsTo(Skill);
User.hasMany(UserSkill);
Skill.hasMany(UserSkill);
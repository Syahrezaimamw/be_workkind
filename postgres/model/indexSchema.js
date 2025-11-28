// import { createUserModel } from "./userModels.js";
import { sequelize } from "../postgres.js";
const schemaName = "jobHunter";
// import { Sequelize } from "sequelize";
import { User } from "./userModels.js";
import { UserEducation } from "./user/userEducation.js";
import { UserExperience } from "./user/userExperience.js";
import { Skill } from "./user/skills.js";
import { Portfolio } from "./user/portofolio.js";
import { UserSchedule } from "./user/userSchedule.js";
import { UserSkill } from "./user/userSkills.js";
import { Notification } from "./user/notification.js";

import { Company } from "./companyModels.js";
import { CompanyAdmin } from "./company/companyAdmin.js";
import { Job } from "./company/jobModels.js";
import { JobSchedule } from "./company/jobSchedule.js";
import { JobApplication } from "./company & user/jobAplication.js";
import { CompanyReview } from "./company & user/companyReview.js";
import { SKSConversion } from "./company & user/sksConversion.js";

const runUserTable = async () => {
  try {
    // 1. Tes koneksi
    await sequelize.authenticate();
    console.log("✅ Koneksi ke database berhasil.");

    // 2. Buat schema kalau belum ada
    await sequelize.createSchema(schemaName, { ifNotExists: true });
    console.log(`✅ Schema "${schemaName}" siap digunakan.`);

    // 3. Panggil model dan buat tabel
    await User.sync({ alter: true });
    await UserExperience.sync({ alter: true });
    await UserSchedule.sync({ alter: true });
    await Skill.sync({ alter: true });
    await UserSkill.sync({ alter: true });
    await UserEducation.sync({ alter: true });
    await Portfolio.sync({ alter: true });
    await Notification.sync({ alter: true });
 

    await Company.sync({ alter: true });
    await CompanyAdmin.sync({ alter: true });
    await JobSchedule.sync({ alter: true });
    await Job.sync({ alter: true });
    
    await JobApplication.sync({ alter: true });
    await CompanyReview.sync({ alter: true });
    await SKSConversion.sync({ alter: true });

    console.log("✅ Tabel 'User' berhasil dibuat atau diperbarui.");

    // 4. Tutup koneksi
    await sequelize.close();
    console.log("🔒 Koneksi database ditutup.");
  } catch (error) {
    console.error("❌ Gagal membuat tabel:", error);
  }
};

runUserTable();

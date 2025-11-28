import express from "express";
import {
  addUserSkill,
  getAllUserSkills,
  getUserSkills,
  updateUserSkill,
  deleteUserSkill
} from "../../controller/users/userSklillsController.js";

const userSkill = express.Router();

userSkill.post("/", addUserSkill);
userSkill.get("/", getAllUserSkills);
userSkill.get("/:id", getUserSkills);
userSkill.put("/:user_id/:skill_id", updateUserSkill);
userSkill.delete("/:user_id/:skill_id", deleteUserSkill);

export default userSkill;

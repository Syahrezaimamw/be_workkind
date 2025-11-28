import express from "express";
import {
  createSkill,
  getAllSkills,
  getSkillById,
  updateSkill,
  deleteSkill
} from "../../controller/users/skilllsController.js";

const skill = express.Router();

skill.post("/", createSkill);
skill.get("/", getAllSkills);
skill.get("/:id", getSkillById);
skill.put("/:id", updateSkill);
skill.delete("/:id", deleteSkill);

export default skill;

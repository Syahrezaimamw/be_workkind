import { response } from "../message/response.js";
// import { Skill } from "../../postgres/model/skillModel.js";
import { Skill } from "../../postgres/model/user/skills.js";

// =============================
//   CREATE SKILL
// =============================
export const createSkill = async (req, res) => {
  try {
    const { skill_name } = req.body;

    if (!skill_name) return response(400, res, "skill_name is required");

    const skill = await Skill.create({ skill_name });

    response(200, res, "Skill created successfully", skill);
  } catch (err) {
    response(500, res, err.message);
  }
};

// =============================
//   GET ALL SKILLS
// =============================
export const getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.findAll();

    response(200, res, "All skills retrieved successfully", skills);
  } catch (err) {
    response(500, res, err.message);
  }
};

// =============================
//   GET SKILL BY ID
// =============================
export const getSkillById = async (req, res) => {
  try {
    const { id } = req.params;

    const skill = await Skill.findByPk(id);
    if (!skill) return response(404, res, "Skill not found");

    response(200, res, "Skill retrieved successfully", skill);
  } catch (err) {
    response(500, res, err.message);
  }
};

// =============================
//   UPDATE SKILL
// =============================
export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const { skill_name } = req.body;

    const result = await Skill.update({ skill_name }, { where: { id } });
    if (!result[0]) return response(404, res, "Skill not found");

    response(200, res, "Skill updated successfully");
  } catch (err) {
    response(500, res, err.message);
  }
};

// =============================
//   DELETE SKILL
// =============================
export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Skill.destroy({ where: { id } });
    if (!result) return response(404, res, "Skill not found");

    response(200, res, "Skill deleted successfully");
  } catch (err) {
    response(500, res, err.message);
  }
};

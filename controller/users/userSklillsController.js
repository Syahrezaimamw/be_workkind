import { response } from "../message/response.js";
import { User } from "../../postgres/model/userModels.js";
import { Skill } from "../../postgres/model/user/skills.js";
import { UserSkill } from "../../postgres/model/user/userSkills.js";
// ===============================
//   ADD SKILL TO USER
// ===============================
export const addUserSkill = async (req, res) => {
  try {
    const { user_id, skill_id, level, acquired_at, proof_link } = req.body;

    // Cek user
    const user = await User.findByPk(user_id);
    if (!user) return response(404, res, "User not found");

    // Cek skill
    const skill = await Skill.findByPk(skill_id);
    if (!skill) return response(404, res, "Skill not found");

    // Insert ke table pivot
    const result = await UserSkill.create({
      UserId: user_id,
      SkillId: skill_id,
      level,
      acquired_at,
      proof_link,
    });

    response(200, res, "Skill berhasil ditambahkan ke user", result);
  } catch (err) {
    response(500, res, err.message);
  }
};

// ===============================
//   GET ALL USER SKILLS
// ===============================
export const getAllUserSkills = async (req, res) => {
  try {
    const result = await UserSkill.findAll({
      include: [
        { model: User, attributes: ["id", "full_name", "email"] },
        { model: Skill, attributes: ["id", "skill_name"] }
      ]
    });

    response(200, res, "Mengambil seluruh data user skills", result);
  } catch (err) {
    response(500, res, err.message);
  }
};

// ===============================
//   GET SKILLS OF A USER
// ===============================
export const getUserSkills = async (req, res) => {
  try {
    const user_id = req.params.id;

    const user = await User.findByPk(user_id, {
      include: {
        model: Skill,
        through: { attributes: ["level", "acquired_at", "proof_link"] }
      }
    });

    if (!user) return response(404, res, "User not found");

    response(200, res, "All skills of user", user);
  } catch (err) {
    response(500, res, err.message);
  }
};

// ===============================
//   UPDATE USER SKILL
// ===============================
export const updateUserSkill = async (req, res) => {
  try {
    const { user_id, skill_id } = req.params;

    const result = await UserSkill.update(req.body, {
      where: {
        UserId: user_id,
        SkillId: skill_id
      }
    });

    if (!result[0]) return response(404, res, "User skill not found");

    response(200, res, "User skill updated successfully");
  } catch (err) {
    response(500, res, err.message);
  }
};

// ===============================
//   DELETE USER SKILL
// ===============================
export const deleteUserSkill = async (req, res) => {
  try {
    const { user_id, skill_id } = req.params;

    const result = await UserSkill.destroy({
      where: {
        UserId: user_id,
        SkillId: skill_id
      }
    });

    if (!result) return response(404, res, "User skill not found");

    response(200, res, "User skill deleted successfully");
  } catch (err) {
    response(500, res, err.message);
  }
};

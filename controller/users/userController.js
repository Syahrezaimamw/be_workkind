import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { response } from "../message/response.js";
import { User } from "../../postgres/model/userModels.js";
// import { User } from "../../postgres/model/userModels"; // Sesuaikan path model

// ============================= REGISTER =============================
export const register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone_number,
      birth_date,
      gender,
      address,
      city,
      province,
      university_name,
      major,
      current_status,
      semester,
      skills_summary
    } = req.body;

    // cek email sudah terdaftar?
    const exist = await User.findOne({ where: { email } });
    if (exist) return response(400, res, "Email already registered");

    // hash password
    const password_hash = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      full_name,
      email,
      password_hash,
      phone_number,
      birth_date,
      gender,
      address,
      city,
      province,
      university_name,
      major,
      current_status,
      semester,
      skills_summary
    });

   response(200, res, "RegisterSuccesfull", user);
  } catch (err) {
    response(500, res, err.message);
  }
};

// ============================= LOGIN =============================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // cari user
    const user = await User.findOne({ where: { email } });
    if (!user) return response(400, res, "user not found");

    // cek password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return response(400, res, "Wrong Password");;

    // generate token
    const token = jwt.sign(
      { id: user.id, role: user.role, full_name:user.full_name,email:user.email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1d" }
    );

    // simpan token ke cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,  // ubah true jika https
      maxAge: 24 * 60 * 60 * 1000,
    });

     response(200, res, "RegisterSuccesfull", token);
  } catch (err) {
    response(500, res, err.message);
  }
};

// ============================= LOGOUT =============================
export const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logout successful" });
};

// ============================= GET ALL USERS =============================
export const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    response(200, res, 'Mengambil Seluruh Data Users', users);
  } catch (err) {
    response(500, res, err.message)
  }
};

// ============================= GET USER BY ID =============================
export const getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return response(404, res, `data tidak ada`, null);

     response(200, res, 'Mengambil Seluruh Data User', user);
  } catch (err) {
    response(500, res, err.message);
  }
};

// ============================= UPDATE USER =============================
export const updateUser = async (req, res) => {
  try {
    const result = await User.update(req.body, {
      where: { id: req.params.id }
    });

    if (!result[0]) return res.status(404).json({ message: "User not found" });

   response(200, res, 'data berhasil diupdate');
  } catch (err) {
     response(500, res, err.message);
  }
};

// ============================= DELETE USER =============================
export const deleteUser = async (req, res) => {
  try {
    const result = await User.destroy({
      where: { id: req.params.id }
    });

    if (!result) return res.status(404).json({ message: "User not found" });

    res.status(400).json({ message: 'data dihapus' });
  } catch (err) {
    response(500, res, err.message);
  }
};

import express from "express";
import {
  register,
  login,
  logout,
  getUsers,
  getUser,
  updateUser,
  deleteUser
} from "../../controller/users/userController.js";
import { verifyToken } from "../../middleware/verifytoken.js";

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post("/logout", logout);

userRouter.get("/",verifyToken, getUsers);
userRouter.get("/:id",verifyToken, getUser);
userRouter.put("/update/:id",verifyToken, updateUser);
userRouter.delete("/delete/:id",verifyToken, deleteUser);

export default userRouter;

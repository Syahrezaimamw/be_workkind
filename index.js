import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRouter from "./route/users/userRoutes.js";
import skill from "./route/users/skillsRoutes.js";
import userSkill from "./route/users/userSkillRouter.js";
dotenv.config();
import { dbb } from "./postgres/postgres.js";

    
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

app.use("/user", userRouter);
app.use("/user-skill", skill);
app.use("/user-userSkill", userSkill);

dbb();
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
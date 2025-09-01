import express from "express";
import { loginUser, registerUser } from "../controllers/authController.js";

const authRouter = express.Router();

// getting user
authRouter.get("/users", (req, res) => {});

// registering user
authRouter.post("/register", registerUser);

// login user
authRouter.post("/login", loginUser);

// logout user
authRouter.post("/logout", (req, res) => {});

export default authRouter;

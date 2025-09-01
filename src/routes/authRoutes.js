import express from "express";
import { registerUser } from "../controllers/authController.js";

const authRouter = express.Router();

// getting user
authRouter.get("/users", (req, res) => {});

// registering user
authRouter.post("/register", registerUser);

// login user
authRouter.post("/login", (req, res) => {});

// logout user
authRouter.post("/logout", (req, res) => {});

export default authRouter;

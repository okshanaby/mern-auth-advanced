import express from "express";
import {
  loginUser,
  registerUser,
  verifyAccount,
} from "../controllers/authController.js";

const authRouter = express.Router();

// getting user
authRouter.get("/users", (req, res) => {});

// registering user
authRouter.post("/register", registerUser);

// login user
authRouter.post("/login", loginUser);

// logout user
authRouter.post("/logout", (req, res) => {});

// verify account
authRouter.post("/verify-account", verifyAccount);

export default authRouter;

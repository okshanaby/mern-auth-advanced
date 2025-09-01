import express from "express";

const authRouter = express.Router();

// getting user
authRouter.get("/users", (req, res) => {});

// registering user
authRouter.post("/register", (req, res) => {});

// login user
authRouter.post("/login", (req, res) => {});

// logout user
authRouter.post("/logout", (req, res) => {});

export default authRouter;

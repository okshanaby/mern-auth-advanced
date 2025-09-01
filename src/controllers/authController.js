import userModel from "../models/userModel.js";
import { comparePassword, createToken, hashPassword } from "../modules/auth.js";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  // validate user inputs

  try {
    // check user if exist
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(401).json({
        success: false,
        message: "User already exist",
      });
    }

    // hash password
    const hashedPassword = await hashPassword(password);

    // create new user and save to db
    const user = new userModel({ username, email, password: hashedPassword });
    await user.save();

    res.status(201).json({
      success: true,
      message: "User registered",
    });
  } catch (error) {
    console.log("🚀 ~ registerUser ~ error:", error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  // validate user input

  const { email, password } = req.body;

  try {
    // check user if exist
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found! Please register",
      });
    }

    // compare password
    const matchedPassword = await comparePassword(password, user.password);

    if (!matchedPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // create tokens
    const accessToken = createToken(user);
    const refreshToken = createToken(user, "7d");

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("accessToken_" + process.env.APP_NAME, accessToken, {
      httpOnly: true,
      secure: true,
    });

    res.cookie("refreshToken_" + process.env.APP_NAME, refreshToken, {
      httpOnly: true,
      secure: true,
    });

    res.json({
      success: true,
      message: "Welcome back",
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.log("🚀 ~ loginUser ~ error:", error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};

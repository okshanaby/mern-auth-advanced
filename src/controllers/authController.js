import userModel from "../models/userModel.js";
import {
  comparePassword,
  createToken,
  hashPassword,
  sendVerifyOTPEmail,
} from "../modules/auth.js";
import ErrorHandler from "../utils/errorHandler.js";

export const registerUser = async (req, res, next) => {
  const { username, email, password } = req.body;

  // validate user inputs

  try {
    // check user if exist
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      throw new ErrorHandler("User already exist", 401, "registerUser");
    }

    // hash password
    const hashedPassword = await hashPassword(password);

    // create new user and save to db
    const user = new userModel({ username, email, password: hashedPassword });
    await user.save();

    // send email verification OTP
    await sendVerifyOTPEmail(user);

    res.status(201).json({
      success: true,
      message: "User registered",
    });
  } catch (error) {
    console.log("🚀 ~ registerUser ~ error:", error);

    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  // validate user input

  const { email, password } = req.body;

  try {
    // check user if exist
    const user = await userModel.findOne({ email });

    if (!user) {
      throw new ErrorHandler(
        "User not found! Please register",
        401,
        "loginUser"
      );
    }

    // compare password
    const matchedPassword = await comparePassword(password, user.password);

    if (!matchedPassword) {
      throw new ErrorHandler("Invalid credentials", 401, "loginUser");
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
    next(error);
  }
};

export const verifyAccount = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Account verified successfully",
    });
  } catch (error) {
    next(error);
  }
};

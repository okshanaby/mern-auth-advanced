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

    if (!user.isAccountVerified) {
      // send email verification OTP
      await sendVerifyOTPEmail(user);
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
  const { otp, userId } = req.body;

  try {
    // check if user exist
    const user = await userModel.findById(userId);

    if (!user) {
      throw new ErrorHandler(
        "User not found! Please register an account",
        401,
        "verifyAccount"
      );
    }

    // check if otp is expired
    if (user.verifyOTPExpireAt < Date.now()) {
      throw new ErrorHandler(
        "OTP Expired! Please login to request again",
        401,
        "verifyAccount"
      );
    }

    // check and verifyOTP
    if (user.verifyOTP === "" || user.verifyOTP !== otp) {
      throw new ErrorHandler(
        "Invalid OTP! Please login to request again",
        401,
        "verifyAccount"
      );
    }

    // update user data and save
    user.isAccountVerified = true;
    user.verifyOTP = "";
    user.verifyOTPExpireAt = 0;

    await user.save();

    res.json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    next(error);
  }
};

import userModel from "../models/userModel.js";
import { hashPassword } from "../modules/auth.js";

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
    const user = new userModel({ username, email, password: hashedPassword } );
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

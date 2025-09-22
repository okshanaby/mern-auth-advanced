import bcryt from "bcrypt";
import jwt from "jsonwebtoken";
import transporter from "../lib/nodemailer.js";
import { generateOTP } from "../utils/authUtils.js";

export const hashPassword = password => {
  const salt = bcryt.genSaltSync(10);
  return bcryt.hash(password, salt);
};

export const comparePassword = (password, hashedPassword) => {
  return bcryt.compare(password, hashedPassword);
};

export const createToken = (user, expiresIn = "1h") => {
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    {
      expiresIn: expiresIn,
    }
  );

  return token;
};

export const sendVerifyOTPEmail = async user => {
  // create OTP expiration and save to DB
  const OTP = generateOTP();
  user.verifyOTP = OTP;
  user.verifyOTPExpireAt = Date.now() + 15 * 60 * 1000; // 15 minutes

  // save user data
  await user.save();

  // send otp email
  const mailOptions = {
    from: '"UZNEI" <info@okshanaby.me>',
    to: user.email,
    subject: "Account Verification",
    html: `
      <p>Here is your OTP:</p>
      <h2 style="color: #000;"><strong>${OTP}</strong></h2>
      <p>Please use this code to verify your account. <br />
      <strong>Note:</strong> This OTP will expire in <strong>15 minutes</strong>.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

import bcryt from "bcrypt";
import jwt from "jsonwebtoken";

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

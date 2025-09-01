import bcryt from "bcrypt";

export const hashPassword = password => {
  const salt = bcryt.genSaltSync(10);
  return bcryt.hash(password, salt);
};

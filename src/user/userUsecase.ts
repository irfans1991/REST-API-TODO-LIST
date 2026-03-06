import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as repo from "./userRepo";
import locales = require("zod/locales");

export const registerUser = async (data: any) => {
  const hashed = await bcrypt.hash(data.password, 10);

  return repo.createUser({
    username: data.username,
    password: hashed
  });
};

export const loginUser = async (data: any) => {
  const user = await repo.findUser(data.username);

  if (!user) {
    throw new Error("User not found");
  }

  const match = await bcrypt.compare(data.password, user.password);

  if (!match) {
    throw new Error("Invalid password");
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" }
  );

  return { token };
};

export const searchUser = async (username: string) => {

  if(!username){
    throw new Error("username query required");
  }
  return repo.searchUser(username);
};
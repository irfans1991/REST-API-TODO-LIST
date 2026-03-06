import { User } from "../models/userModel";

export const createUser = (data: any) => {
  return User.create(data);
};

export const findUser = (username: string) => {
  return User.findOne({ username });
};

export const searchUser = (username: string) => {
  return User.find({ username: { $regex: username, $options: "i" } });
};
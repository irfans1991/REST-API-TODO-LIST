import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import locales = require("zod/locales");

import type {UserUsecase, UserRepositories} from "../domain/user.interfaces";
import type {Users} from "../models/userModel";
// import userRepo from "./userRepo";

// export const registerUser = async (data: any) => {
//   const hashed = await bcrypt.hash(data.password, 10);

//   return repo.createUser({
//     username: data.username,
//     password: hashed
//   });
// };

// export const loginUser = async (data: any) => {
//   const user = await repo.findUser(data.username);

//   if (!user) {
//     throw new Error("User not found");
//   }

//   const match = await bcrypt.compare(data.password,user.password || "");

//   if (!match) {
//     throw new Error("Invalid password");
//   }

//   const token = jwt.sign(
//     { id: user._id },
//     process.env.JWT_SECRET as string,
//     { expiresIn: "1d" }
//   );

//   return { token };
// };

// export const searchUser = async (username: string) => {

//   if(!username){
//     throw new Error("username query required");
//   }
//   return repo.searchUser(username);
// };


export class UserUsecaseImpl implements UserUsecase {

  constructor(private repo: UserRepositories) {}
  async registerUser<T extends Users>(data: T): Promise<Users> {
     
    if (!data.username || !data.password) {
      throw new Error("username and password required");
    }

    if (await this.repo.findUser(data.username)) {
      throw new Error("User already exists");
    }

    const hashed = await bcrypt.hash(data.password, 10);

    return this.repo.createUser({
      username: data.username,
      password: hashed
    });

  }

 async loginUser(data: { username: string; password: string }): Promise<{ token: string }> {

  if (!data.username || !data.password) {
    throw new Error("username and password required");
  }

  const user = await this.repo.findUser(data.username);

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

}

  async searchUser(username: string): Promise<Users[]> {
    if (!username) {
      throw new Error("username required");
    }
    return this.repo.searchUser(username);
  }
}
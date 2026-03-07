// import { User } from "../models/userModel";

import type userInterfaces  from "../domain/user.interfaces";
import {UserModel, Users} from "../models/userModel";

// export const createUser = (data: any) => {
//   return User.create(data);
// };

// export const findUser = (username: string) => {
//   return User.findOne({ username });
// };

// export const searchUser = (username: string) => {
//   return User.find({ username: { $regex: username, $options: "i" } });
// };

export class UserRepo implements userInterfaces.UserRepositories {
  async createUser<T extends Users>(data: T): Promise<Users> {
    return await UserModel.create(data);
  }

  async findUser(username: string): Promise<Users | null> {
    return await UserModel.findOne({ username });
  }

  async searchUser(username: string): Promise<Users[]> {
    return await UserModel.find({ username: { $regex: username, $options: "i" } });
  }
}
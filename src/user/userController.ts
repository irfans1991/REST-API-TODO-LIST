// import type { Request, Response } from "express";
// import { success, fail } from "../lib/httpResponse";
// import * as usecase from "./userUsecase";

// export const register = async (req: Request, res: Response) => {
//   try {
//     const user = await usecase.registerUser(req.body);

//     return success(res, user);
//   } catch (err: any) {
//     return fail(res, err.message);
//   }
// };

// export const login = async (req: Request, res: Response) => {
//   try {
//     const token = await usecase.loginUser(req.body);

//     return success(res, token);
//   } catch (err: any) {
//     return fail(res, err.message);
//   }
// };

// export const searchUser = async (req: Request, res: Response) => {
//   try {
//     const {username} = req.query;
//     const users = await usecase.searchUser(username as string);

//     return success(res, users);
//   } catch (err: any) {
//     return fail(res, err.message);
//   }
// };

import { UserRepo } from "./userRepo";
import { UserUsecaseImpl  } from "./userUsecase";
import type { Request, Response } from "express";
import { success, fail } from "../lib/httpResponse";

const RepoUsers = new UserRepo();
const usecaseUse = new UserUsecaseImpl(RepoUsers);


export const register = async (req: Request, res: Response) => {
  try {
    const user = await usecaseUse.registerUser(req.body);

    return success(res, user);
  } catch (err: any) {
    return fail(res, err.message);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const token = await usecaseUse.loginUser(req.body);

    return success(res, token);
  } catch (err: any) {
    return fail(res, err.message);
  }
};

export const searchUser = async (req: Request, res: Response) => {
  try {
    const {username} = req.query;
    const users = await usecaseUse.searchUser(username as string);

    return success(res, users);
  } catch (err: any) {
    return fail(res, err.message);
  }
};


import { Request, Response } from "express";
import { success, fail } from "../lib/httpResponse";
import * as repo from "./todoRepo";

export const createTodo = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    if (!user) {
      return fail(res, "user not found");
    }else{
      console.log(user);
    }

    const todo = await repo.createTodo({
      title: req.body.title,
      userId: user.id
    });

    return success(res, todo);
  } catch (err) {
    return fail(res, "error");
  }
};

export const getTodos = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    const todos = await repo.getTodos(user.id);

    return success(res, todos);
  } catch {
    return fail(res, "error");
  }
};
import { Request, Response } from "express";
import * as repo from "./todoRepo";
import { success, error } from "../lib/httpResponse2";

export const createTodo = async (req: Request, res: Response) => {
  try {
    const todo = await repo.createTodo(req.body);
    return success(res, todo);
  } catch (err) {
    return error(res);
  }
};

export const getTodos = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return error(res, "userId required", 400);
    }

    const todos = await repo.getTodos(userId);

    return success(res, todos);

  } catch (err) {
    return error(res);
  }
};
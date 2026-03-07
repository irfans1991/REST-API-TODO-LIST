import { Request, Response } from "express";
import { success, fail } from "../lib/httpResponse";

import { TodoRepo } from "./todoRepo";
import { TodoUsecaseImpl } from "./todoUsecase";

const repo = new TodoRepo();
const usecase = new TodoUsecaseImpl(repo);

export const createTodo = async (req: Request, res: Response) => {

  try {

    const user = (req as any).user;

    const todo = await usecase.createTodo({
      ...req.body,
      userId: user.id
    });

    return success(res, todo);

  } catch (err: any) {

    return fail(res, err.message);

  }

};


export const getTodos = async (req: Request, res: Response) => {

  try {

    const user = (req as any).user;

    const todos = await usecase.getTodos(user.id);

    return success(res, todos);

  } catch (err: any) {

    return fail(res, err.message);

  }

};


export const searchTittleTodo = async (req: Request, res: Response) => {

  try {

    const { title } = req.query;

    const todos = await usecase.searchTodo(title as string);

    return success(res, todos);

  } catch (err: any) {

    return fail(res, err.message);

  }

};
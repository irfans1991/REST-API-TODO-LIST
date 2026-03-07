import { ITodo } from "../models/todoModel";

export interface TodoRepositories {
  createTodo(payload: Partial<ITodo>): Promise<ITodo>;
  getTodos(userId: string): Promise<ITodo[]>;
  searchTittleTodo(title: string): Promise<ITodo[]>;
}

export interface TodoUsecase {
  createTodo(payload: Partial<ITodo>): Promise<ITodo>;
  getTodos(userId: string): Promise<ITodo[]>;
  searchTodo(title: string): Promise<ITodo[]>;
}
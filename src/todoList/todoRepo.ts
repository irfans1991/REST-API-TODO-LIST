import { Todo } from "../models/todoModel";

export const createTodo = (data: any) => {
  return Todo.create(data);
};

export const getTodos = (userId: string) => {
  return Todo.find({ userId });
};
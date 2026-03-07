import { TodoUsecase, TodoRepositories } from "../domain/todo.interfaces";
import { ITodo } from "../models/todoModel";

export class TodoUsecaseImpl implements TodoUsecase {

  constructor(private repo: TodoRepositories) {}

  async createTodo(payload: Partial<ITodo>): Promise<ITodo> {

    if (!payload.title) {
      throw new Error("title required");
    }

    return this.repo.createTodo(payload);
  }

  async getTodos(userId: string): Promise<ITodo[]> {

    if (!userId) {
      throw new Error("userId required");
    }

    return this.repo.getTodos(userId);
  }

  async searchTodo(title: string): Promise<ITodo[]> {

    if (!title) {
      throw new Error("title required");
    }

    return this.repo.searchTittleTodo(title);
  }

}
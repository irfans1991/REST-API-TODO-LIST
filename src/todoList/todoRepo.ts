import { TodoModel, ITodo } from "../models/todoModel";
import { TodoRepositories } from "../domain/todo.interfaces";

export class TodoRepo implements TodoRepositories {

  async createTodo(payload: Partial<ITodo>): Promise<ITodo> {
    return await TodoModel.create(payload);
  }

  async getTodos(userId: string): Promise<ITodo[]> {
    return await TodoModel.find({ userId });
  }

  async searchTittleTodo(title: string): Promise<ITodo[]> {
    return await TodoModel.find({
      title: { $regex: title, $options: "i" }
    });
  }

}
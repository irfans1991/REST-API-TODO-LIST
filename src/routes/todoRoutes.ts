import { Router } from "express";
import {
  createTodo,
  getTodos,
  searchTittleTodo
} from "../todoList/todoController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createTodo);

router.get("/", authMiddleware, getTodos);

router.get("/search", authMiddleware, searchTittleTodo);

export default router;
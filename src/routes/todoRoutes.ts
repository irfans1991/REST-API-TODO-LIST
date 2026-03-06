import { Router } from "express";
import { createTodo, getTodos } from "../todoList/todoController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createTodo);
router.get("/", authMiddleware, getTodos);

export default router;
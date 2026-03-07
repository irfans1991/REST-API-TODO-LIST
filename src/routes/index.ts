import { Router } from "express";
import userRoutes from "../routes/userRoutes";
import todoRoutes from "../routes/todoRoutes";

const router = Router();

router.use("/user", userRoutes);
router.use("/todos", todoRoutes);

export default router;
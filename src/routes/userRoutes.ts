import { Router } from "express";
import { register, login, searchUser } from "../user/userController";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/search", searchUser);
export default router;
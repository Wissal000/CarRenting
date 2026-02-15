import express from "express";
import { register, login, getUsersCount } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/count", getUsersCount);

export default router;
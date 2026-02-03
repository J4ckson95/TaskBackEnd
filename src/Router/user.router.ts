import { Router } from "express";
import { createUser } from "../Controller/user.controller.js";

const router = Router();
router.get("/", createUser);

export default router;

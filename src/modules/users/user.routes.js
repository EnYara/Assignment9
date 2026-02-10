import { Router } from "express";
import * as UC from "./user.controller.js";
import { auth } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/signup", UC.signup);
router.post("/login", UC.login);
router.patch("/", auth, UC.updateUser);
router.delete("/", auth, UC.deleteUser);
router.get("/", auth, UC.getUser);

export default router;

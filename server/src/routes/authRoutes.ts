import { Router } from "express";
import { signup, login, me } from "../controllers/authController";
import { validateRequest } from "../middleware/validateRequest";
import { requireAuth } from "../middleware/auth";
import { signupSchema, loginSchema } from "../validators/authValidator";

const router = Router();

router.post("/signup", validateRequest(signupSchema), signup);
router.post("/login", validateRequest(loginSchema), login);
router.get("/me", requireAuth, me);

export default router;

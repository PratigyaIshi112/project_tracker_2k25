import { Router } from "express";
import {
  createProject,
  listProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController";
import { requireAuth } from "../middleware/auth";
import { validateRequest } from "../middleware/validateRequest";
import { createProjectSchema, updateProjectSchema } from "../validators/projectValidator";

const router = Router();

router.use(requireAuth);

router.get("/", listProjects);
router.post("/", validateRequest(createProjectSchema), createProject);
router.get("/:id", getProject);
router.patch("/:id", validateRequest(updateProjectSchema), updateProject);
router.delete("/:id", deleteProject);

export default router;

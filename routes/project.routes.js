import express from "express";
import {
  getProjects,
  getProject,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import {
  createProjectValidator,
  updateProjectValidator,
} from "../validators/project.validator.js";

const router = express.Router();

router.get("/", getProjects);
router.get("/id/:id", protect, validateMongoId("id"), validate, getProjectById);
router.get("/:slug", getProject);
router.post("/", protect, createProjectValidator, validate, createProject);
router.put(
  "/:id",
  protect,
  validateMongoId("id"),
  updateProjectValidator,
  validate,
  updateProject
);
router.delete("/:id", protect, validateMongoId("id"), validate, deleteProject);

export default router;

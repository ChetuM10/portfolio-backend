import express from "express";
import {
  getExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experience.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import {
  createExperienceValidator,
  updateExperienceValidator,
} from "../validators/experience.validator.js";

const router = express.Router();

router.get("/", getExperiences);
router.get("/:id", validateMongoId("id"), validate, getExperience);
router.post(
  "/",
  protect,
  createExperienceValidator,
  validate,
  createExperience
);
router.put(
  "/:id",
  protect,
  validateMongoId("id"),
  updateExperienceValidator,
  validate,
  updateExperience
);
router.delete(
  "/:id",
  protect,
  validateMongoId("id"),
  validate,
  deleteExperience
);

export default router;

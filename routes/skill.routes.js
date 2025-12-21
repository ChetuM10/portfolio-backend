import express from "express";
import {
  getSkills,
  getSkill,
  createSkill,
  updateSkill,
  deleteSkill,
} from "../controllers/skill.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import {
  createSkillValidator,
  updateSkillValidator,
} from "../validators/skill.validator.js";

const router = express.Router();

router.get("/", getSkills);
router.get("/:id", validateMongoId("id"), validate, getSkill);
router.post("/", protect, createSkillValidator, validate, createSkill);
router.put(
  "/:id",
  protect,
  validateMongoId("id"),
  updateSkillValidator,
  validate,
  updateSkill
);
router.delete("/:id", protect, validateMongoId("id"), validate, deleteSkill);

export default router;

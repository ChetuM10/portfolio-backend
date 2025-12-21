import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Skill endpoint validators
 */

const SKILL_CATEGORIES = [
  "frontend",
  "backend",
  "database",
  "devops",
  "tools",
  "other",
];

export const createSkillValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Skill name is required")
    .isLength({ min: STRING_LIMITS.name.min, max: STRING_LIMITS.name.max })
    .withMessage(
      `Name must be between ${STRING_LIMITS.name.min} and ${STRING_LIMITS.name.max} characters`
    ),
  body("category")
    .optional()
    .trim()
    .isIn(SKILL_CATEGORIES)
    .withMessage(`Category must be one of: ${SKILL_CATEGORIES.join(", ")}`),
  body("proficiency")
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage("Proficiency must be between 0 and 100"),
  body("icon")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Icon must be under 200 characters"),
  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),
  body("isVisible")
    .optional()
    .isBoolean()
    .withMessage("isVisible must be a boolean"),
];

export const updateSkillValidator = [...createSkillValidator];

import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Experience endpoint validators
 */

const EXPERIENCE_TYPES = ["work", "education", "certification"];

export const createExperienceValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: STRING_LIMITS.title.min, max: STRING_LIMITS.title.max })
    .withMessage(
      `Title must be between ${STRING_LIMITS.title.min} and ${STRING_LIMITS.title.max} characters`
    ),
  body("company")
    .trim()
    .notEmpty()
    .withMessage("Company is required")
    .isLength({ min: 1, max: 200 })
    .withMessage("Company must be under 200 characters"),
  body("location")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Location must be under 200 characters"),
  body("type")
    .optional()
    .isIn(EXPERIENCE_TYPES)
    .withMessage(`Type must be one of: ${EXPERIENCE_TYPES.join(", ")}`),
  body("startDate")
    .notEmpty()
    .withMessage("Start date is required")
    .isISO8601()
    .withMessage("Start date must be a valid date"),
  body("endDate")
    .optional()
    .isISO8601()
    .withMessage("End date must be a valid date"),
  body("isCurrent")
    .optional()
    .isBoolean()
    .withMessage("isCurrent must be a boolean"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: STRING_LIMITS.description.max })
    .withMessage(
      `Description must be under ${STRING_LIMITS.description.max} characters`
    ),
  body("achievements")
    .optional()
    .isArray()
    .withMessage("Achievements must be an array"),
  body("achievements.*")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Each achievement must be under 500 characters"),
  body("technologies")
    .optional()
    .isArray()
    .withMessage("Technologies must be an array"),
  body("logo")
    .optional()
    .trim()
    .isURL()
    .withMessage("Logo must be a valid URL"),
  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),
  body("isVisible")
    .optional()
    .isBoolean()
    .withMessage("isVisible must be a boolean"),
];

export const updateExperienceValidator = [...createExperienceValidator];

import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Service endpoint validators
 */

export const createServiceValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: STRING_LIMITS.title.min, max: STRING_LIMITS.title.max })
    .withMessage(
      `Title must be between ${STRING_LIMITS.title.min} and ${STRING_LIMITS.title.max} characters`
    ),
  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 1, max: STRING_LIMITS.description.max })
    .withMessage(
      `Description must be under ${STRING_LIMITS.description.max} characters`
    ),
  body("icon")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Icon must be under 100 characters"),
  body("features")
    .optional()
    .isArray()
    .withMessage("Features must be an array"),
  body("features.*")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Each feature must be under 200 characters"),
  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),
  body("isVisible")
    .optional()
    .isBoolean()
    .withMessage("isVisible must be a boolean"),
];

export const updateServiceValidator = [...createServiceValidator];

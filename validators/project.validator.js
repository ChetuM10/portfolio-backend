import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Project endpoint validators
 */

export const createProjectValidator = [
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
  body("shortDescription")
    .optional()
    .trim()
    .isLength({ max: STRING_LIMITS.shortText.max })
    .withMessage(
      `Short description must be under ${STRING_LIMITS.shortText.max} characters`
    ),
  body("thumbnail")
    .optional()
    .trim()
    .isURL()
    .withMessage("Thumbnail must be a valid URL"),
  body("images").optional().isArray().withMessage("Images must be an array"),
  body("images.*")
    .optional()
    .isURL()
    .withMessage("Each image must be a valid URL"),
  body("technologies")
    .optional()
    .isArray()
    .withMessage("Technologies must be an array"),
  body("technologies.*")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Technology name must be under 50 characters"),
  body("category")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Category must be under 50 characters"),
  body("liveUrl")
    .optional()
    .trim()
    .isURL()
    .withMessage("Live URL must be a valid URL"),
  body("githubUrl")
    .optional()
    .trim()
    .isURL()
    .withMessage("GitHub URL must be a valid URL"),
  body("featured")
    .optional()
    .isBoolean()
    .withMessage("Featured must be a boolean"),
  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),
  body("isVisible")
    .optional()
    .isBoolean()
    .withMessage("isVisible must be a boolean"),
];

export const updateProjectValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: STRING_LIMITS.title.min, max: STRING_LIMITS.title.max })
    .withMessage(
      `Title must be between ${STRING_LIMITS.title.min} and ${STRING_LIMITS.title.max} characters`
    ),
  body("description")
    .optional()
    .trim()
    .isLength({ min: 1, max: STRING_LIMITS.description.max })
    .withMessage(
      `Description must be under ${STRING_LIMITS.description.max} characters`
    ),
  body("shortDescription")
    .optional()
    .trim()
    .isLength({ max: STRING_LIMITS.shortText.max })
    .withMessage(
      `Short description must be under ${STRING_LIMITS.shortText.max} characters`
    ),
  body("thumbnail")
    .optional()
    .trim()
    .isURL()
    .withMessage("Thumbnail must be a valid URL"),
  body("images").optional().isArray().withMessage("Images must be an array"),
  body("images.*")
    .optional()
    .isURL()
    .withMessage("Each image must be a valid URL"),
  body("technologies")
    .optional()
    .isArray()
    .withMessage("Technologies must be an array"),
  body("technologies.*")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Technology name must be under 50 characters"),
  body("category")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Category must be under 50 characters"),
  body("liveUrl")
    .optional()
    .trim()
    .isURL()
    .withMessage("Live URL must be a valid URL"),
  body("githubUrl")
    .optional()
    .trim()
    .isURL()
    .withMessage("GitHub URL must be a valid URL"),
  body("featured")
    .optional()
    .isBoolean()
    .withMessage("Featured must be a boolean"),
  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),
  body("isVisible")
    .optional()
    .isBoolean()
    .withMessage("isVisible must be a boolean"),
];

import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Blog endpoint validators
 */

export const createBlogValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: STRING_LIMITS.title.min, max: STRING_LIMITS.title.max })
    .withMessage(
      `Title must be between ${STRING_LIMITS.title.min} and ${STRING_LIMITS.title.max} characters`
    ),
  body("content")
    .trim()
    .notEmpty()
    .withMessage("Content is required")
    .isLength({ min: 1, max: 50000 })
    .withMessage("Content must be under 50000 characters"),
  body("excerpt")
    .optional()
    .trim()
    .isLength({ max: STRING_LIMITS.shortText.max })
    .withMessage(
      `Excerpt must be under ${STRING_LIMITS.shortText.max} characters`
    ),
  body("thumbnail")
    .optional()
    .trim()
    .isURL()
    .withMessage("Thumbnail must be a valid URL"),
  body("tags").optional().isArray().withMessage("Tags must be an array"),
  body("tags.*")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Tag must be under 50 characters"),
  body("category")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Category must be under 50 characters"),
  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
  body("publishedAt")
    .optional()
    .isISO8601()
    .withMessage("publishedAt must be a valid date"),
];

export const updateBlogValidator = [...createBlogValidator];

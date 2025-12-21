import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * About page validators
 */

export const updateAboutValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: STRING_LIMITS.title.min, max: STRING_LIMITS.title.max })
    .withMessage(
      `Title must be between ${STRING_LIMITS.title.min} and ${STRING_LIMITS.title.max} characters`
    ),
  body("subtitle")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Subtitle must be under 200 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ min: 1, max: STRING_LIMITS.description.max })
    .withMessage(
      `Description must be under ${STRING_LIMITS.description.max} characters`
    ),
  body("image")
    .optional()
    .trim()
    .isURL()
    .withMessage("Image must be a valid URL"),
  body("resume")
    .optional()
    .trim()
    .isURL()
    .withMessage("Resume must be a valid URL"),
  body("stats").optional().isArray().withMessage("Stats must be an array"),
  body("stats.*.label")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Stat label must be under 50 characters"),
  body("stats.*.value")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Stat value must be under 50 characters"),
  body("socialLinks")
    .optional()
    .isObject()
    .withMessage("Social links must be an object"),
  body("socialLinks.github")
    .optional()
    .trim()
    .isURL()
    .withMessage("GitHub URL must be valid"),
  body("socialLinks.linkedin")
    .optional()
    .trim()
    .isURL()
    .withMessage("LinkedIn URL must be valid"),
  body("socialLinks.twitter")
    .optional()
    .trim()
    .isURL()
    .withMessage("Twitter URL must be valid"),
  body("socialLinks.instagram")
    .optional()
    .trim()
    .isURL()
    .withMessage("Instagram URL must be valid"),
  body("socialLinks.email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Email must be valid"),
];

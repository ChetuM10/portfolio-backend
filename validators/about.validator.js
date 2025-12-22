import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * About page validators
 */

// Custom URL validator that allows empty strings
const optionalUrl = (fieldName, label) =>
  body(fieldName)
    .optional()
    .trim()
    .custom((value) => {
      if (!value || value === "") return true;
      // Basic URL check
      try {
        new URL(value);
        return true;
      } catch {
        throw new Error(`${label} must be a valid URL`);
      }
    });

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
  optionalUrl("image", "Image"),
  optionalUrl("resume", "Resume"),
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
  optionalUrl("socialLinks.github", "GitHub URL"),
  optionalUrl("socialLinks.linkedin", "LinkedIn URL"),
  optionalUrl("socialLinks.twitter", "Twitter URL"),
  optionalUrl("socialLinks.instagram", "Instagram URL"),
  body("socialLinks.email")
    .optional()
    .trim()
    .custom((value) => {
      if (!value || value === "") return true;
      // Basic email check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        throw new Error("Email must be valid");
      }
      return true;
    }),
];

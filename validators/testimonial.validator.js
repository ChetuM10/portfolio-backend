import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Testimonial endpoint validators
 */

export const createTestimonialValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: STRING_LIMITS.name.min, max: STRING_LIMITS.name.max })
    .withMessage(
      `Name must be between ${STRING_LIMITS.name.min} and ${STRING_LIMITS.name.max} characters`
    ),
  body("role")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Role must be under 100 characters"),
  body("company")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Company must be under 100 characters"),
  body("content")
    .trim()
    .notEmpty()
    .withMessage("Testimonial content is required")
    .isLength({ min: 10, max: 2000 })
    .withMessage("Content must be between 10 and 2000 characters"),
  body("rating")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  body("image")
    .optional()
    .trim()
    .isURL()
    .withMessage("Image must be a valid URL"),
  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),
  body("isVisible")
    .optional()
    .isBoolean()
    .withMessage("isVisible must be a boolean"),
];

export const updateTestimonialValidator = [...createTestimonialValidator];

import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Contact form validators
 */

export const createContactValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: STRING_LIMITS.name.min, max: STRING_LIMITS.name.max })
    .withMessage(
      `Name must be between ${STRING_LIMITS.name.min} and ${STRING_LIMITS.name.max} characters`
    )
    .escape(),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail()
    .isLength({ max: STRING_LIMITS.email.max })
    .withMessage(`Email must be under ${STRING_LIMITS.email.max} characters`),
  body("phone")
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage("Phone must be under 20 characters")
    .matches(/^[\d\s\-+()]*$/)
    .withMessage("Invalid phone format"),
  body("subject")
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage("Subject must be under 200 characters")
    .escape(),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ min: 10, max: 5000 })
    .withMessage("Message must be between 10 and 5000 characters"),
];

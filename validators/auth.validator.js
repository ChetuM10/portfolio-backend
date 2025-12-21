import { body } from "express-validator";
import { STRING_LIMITS } from "./common.js";

/**
 * Auth endpoint validators
 */

export const registerValidator = [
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
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

export const loginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

export const updateProfileValidator = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: STRING_LIMITS.name.min, max: STRING_LIMITS.name.max })
    .withMessage(
      `Name must be between ${STRING_LIMITS.name.min} and ${STRING_LIMITS.name.max} characters`
    )
    .escape(),
  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail()
    .isLength({ max: STRING_LIMITS.email.max }),
  body("avatar")
    .optional()
    .trim()
    .isURL()
    .withMessage("Avatar must be a valid URL"),
];

export const changePasswordValidator = [
  body("currentPassword")
    .notEmpty()
    .withMessage("Current password is required"),
  body("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .isLength({ min: 6 })
    .withMessage("New password must be at least 6 characters"),
];

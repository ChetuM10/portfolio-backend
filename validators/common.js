import { param } from "express-validator";

/**
 * Common validation helpers used across validators
 */

// Validate MongoDB ObjectId in route params
export const validateMongoId = (field = "id") => [
  param(field).isMongoId().withMessage(`Invalid ${field} format`),
];

// Common string length limits
export const STRING_LIMITS = {
  title: { min: 1, max: 200 },
  shortText: { min: 1, max: 500 },
  description: { min: 1, max: 10000 },
  url: { max: 2000 },
  email: { max: 254 },
  name: { min: 1, max: 100 },
};

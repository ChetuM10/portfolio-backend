import { validationResult } from "express-validator";
import { ValidationError } from "../utils/errors.js";

/**
 * Middleware to run express-validator checks and return formatted errors
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
      value: err.value,
    }));

    throw new ValidationError("Validation failed", formattedErrors);
  }

  next();
};

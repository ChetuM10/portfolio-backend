import express from "express";
import {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
} from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { authLimiter } from "../config/rateLimiter.js";
import {
  registerValidator,
  loginValidator,
  updateProfileValidator,
  changePasswordValidator,
} from "../validators/auth.validator.js";

const router = express.Router();

router.post("/register", authLimiter, registerValidator, validate, register);
router.post("/login", authLimiter, loginValidator, validate, login);
router.get("/me", protect, getMe);
router.put(
  "/profile",
  protect,
  updateProfileValidator,
  validate,
  updateProfile
);
router.put(
  "/password",
  protect,
  changePasswordValidator,
  validate,
  changePassword
);

export default router;

import express from "express";
import {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../controllers/testimonial.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import {
  createTestimonialValidator,
  updateTestimonialValidator,
} from "../validators/testimonial.validator.js";

const router = express.Router();

router.get("/", getTestimonials);
router.get("/:id", validateMongoId("id"), validate, getTestimonial);
router.post(
  "/",
  protect,
  createTestimonialValidator,
  validate,
  createTestimonial
);
router.put(
  "/:id",
  protect,
  validateMongoId("id"),
  updateTestimonialValidator,
  validate,
  updateTestimonial
);
router.delete(
  "/:id",
  protect,
  validateMongoId("id"),
  validate,
  deleteTestimonial
);

export default router;

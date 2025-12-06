import express from "express"
import {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../controllers/testimonial.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", getTestimonials)
router.get("/:id", getTestimonial)
router.post("/", protect, createTestimonial)
router.put("/:id", protect, updateTestimonial)
router.delete("/:id", protect, deleteTestimonial)

export default router

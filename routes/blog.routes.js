import express from "express";
import {
  getBlogs,
  getBlog,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import {
  createBlogValidator,
  updateBlogValidator,
} from "../validators/blog.validator.js";

const router = express.Router();

router.get("/", getBlogs);
router.get("/id/:id", protect, validateMongoId("id"), validate, getBlogById);
router.get("/:slug", getBlog);
router.post("/", protect, createBlogValidator, validate, createBlog);
router.put(
  "/:id",
  protect,
  validateMongoId("id"),
  updateBlogValidator,
  validate,
  updateBlog
);
router.delete("/:id", protect, validateMongoId("id"), validate, deleteBlog);

export default router;

import express from "express"
import { getBlogs, getBlog, getBlogById, createBlog, updateBlog, deleteBlog } from "../controllers/blog.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", getBlogs)
router.get("/id/:id", protect, getBlogById)
router.get("/:slug", getBlog)
router.post("/", protect, createBlog)
router.put("/:id", protect, updateBlog)
router.delete("/:id", protect, deleteBlog)

export default router

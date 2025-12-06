import express from "express"
import { upload } from "../config/cloudinary.js"
import { uploadImage, uploadMultipleImages, getAllMedia, deleteImage } from "../controllers/upload.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.post("/image", protect, upload.single("image"), uploadImage)
router.post("/images", protect, upload.array("images", 10), uploadMultipleImages)
router.get("/media", protect, getAllMedia)
router.delete("/:id", protect, deleteImage)

export default router

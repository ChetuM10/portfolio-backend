import express from "express";
import { upload } from "../config/cloudinary.js";
import {
  uploadImage,
  uploadMultipleImages,
  getAllMedia,
  deleteImage,
} from "../controllers/upload.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import { writeLimiter } from "../config/rateLimiter.js";

const router = express.Router();

router.post(
  "/image",
  protect,
  writeLimiter,
  upload.single("image"),
  uploadImage
);
router.post(
  "/images",
  protect,
  writeLimiter,
  upload.array("images", 10),
  uploadMultipleImages
);
router.get("/media", protect, getAllMedia);
router.delete("/:id", protect, validateMongoId("id"), validate, deleteImage);

export default router;

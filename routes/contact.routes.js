import express from "express";
import {
  getMessages,
  getMessage,
  createMessage,
  markAsRead,
  archiveMessage,
  deleteMessage,
} from "../controllers/contact.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import { contactLimiter } from "../config/rateLimiter.js";
import { createContactValidator } from "../validators/contact.validator.js";

const router = express.Router();

router.get("/", protect, getMessages);
router.get("/:id", protect, validateMongoId("id"), validate, getMessage);
router.post(
  "/",
  contactLimiter,
  createContactValidator,
  validate,
  createMessage
);
router.put("/:id/read", protect, validateMongoId("id"), validate, markAsRead);
router.put(
  "/:id/archive",
  protect,
  validateMongoId("id"),
  validate,
  archiveMessage
);
router.delete("/:id", protect, validateMongoId("id"), validate, deleteMessage);

export default router;

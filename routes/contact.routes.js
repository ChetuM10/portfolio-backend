import express from "express"
import {
  getMessages,
  getMessage,
  createMessage,
  markAsRead,
  archiveMessage,
  deleteMessage,
} from "../controllers/contact.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", protect, getMessages)
router.get("/:id", protect, getMessage)
router.post("/", createMessage) // Public endpoint
router.put("/:id/read", protect, markAsRead)
router.put("/:id/archive", protect, archiveMessage)
router.delete("/:id", protect, deleteMessage)

export default router

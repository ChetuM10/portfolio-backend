import express from "express"
import {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", getServices)
router.get("/:id", getService)
router.post("/", protect, createService)
router.put("/:id", protect, updateService)
router.delete("/:id", protect, deleteService)

export default router

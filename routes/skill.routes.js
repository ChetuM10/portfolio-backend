import express from "express"
import { getSkills, getSkill, createSkill, updateSkill, deleteSkill } from "../controllers/skill.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", getSkills)
router.get("/:id", getSkill)
router.post("/", protect, createSkill)
router.put("/:id", protect, updateSkill)
router.delete("/:id", protect, deleteSkill)

export default router

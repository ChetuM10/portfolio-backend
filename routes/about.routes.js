import express from "express";
import { getAbout, updateAbout } from "../controllers/about.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { updateAboutValidator } from "../validators/about.validator.js";

const router = express.Router();

router.get("/", getAbout);
router.put("/", protect, updateAboutValidator, validate, updateAbout);

export default router;

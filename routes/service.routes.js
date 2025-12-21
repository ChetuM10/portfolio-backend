import express from "express";
import {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { validateMongoId } from "../validators/common.js";
import {
  createServiceValidator,
  updateServiceValidator,
} from "../validators/service.validator.js";

const router = express.Router();

router.get("/", getServices);
router.get("/:id", validateMongoId("id"), validate, getService);
router.post("/", protect, createServiceValidator, validate, createService);
router.put(
  "/:id",
  protect,
  validateMongoId("id"),
  updateServiceValidator,
  validate,
  updateService
);
router.delete("/:id", protect, validateMongoId("id"), validate, deleteService);

export default router;

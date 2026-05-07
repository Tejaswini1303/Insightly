import express from "express";
import { body } from "express-validator";
import { getProfile, updateProfile, getUserStats } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

const updateProfileValidator = [
  body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
  body("email").optional().isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("phone").optional().trim().isLength({ max: 30 }).withMessage("Phone is too long"),
  body("location").optional().trim().isLength({ max: 120 }).withMessage("Location is too long"),
];

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfileValidator, validate, updateProfile);
router.get("/stats", protect, getUserStats);

export default router;

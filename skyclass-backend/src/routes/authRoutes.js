import express from "express";
import { body } from "express-validator";
import { registerUser, loginUser, forgotPassword, resetPassword } from "../controllers/authController.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

const registerValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

const loginValidator = [
  body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

const forgotPasswordValidator = [
  body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
];

const resetPasswordValidator = [
  body("token").notEmpty().withMessage("Token is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

router.post("/register", ...registerValidator, validate, registerUser);
router.post("/login", ...loginValidator, validate, loginUser);
router.post("/forgot-password", ...forgotPasswordValidator, validate, forgotPassword);
router.post("/reset-password", ...resetPasswordValidator, validate, resetPassword);

export default router;

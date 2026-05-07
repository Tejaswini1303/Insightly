import express from "express";
import { body, param } from "express-validator";
import { getTasks, getTaskById, submitTask, createTask } from "../controllers/taskController.js";
import { protect, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

const taskIdValidator = [
  param("id").isMongoId().withMessage("Invalid task id"),
];

const createTaskValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("reward").isFloat({ min: 5 }).withMessage("Reward must be at least 5"),
  body("duration").trim().notEmpty().withMessage("Duration is required"),
  body("difficulty").optional().isIn(["Easy", "Medium", "Hard"]).withMessage("Invalid difficulty"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("questions").optional().isArray().withMessage("Questions must be an array"),
  body("totalSlots").optional().isInt({ min: 1 }).withMessage("Total slots must be at least 1"),
];

const submitTaskValidator = [
  ...taskIdValidator,
  body("answers").isArray({ min: 1 }).withMessage("Answers are required"),
  body("answers.*.questionId").optional().isInt({ min: 0 }).withMessage("Question id must be a number"),
  body("answers.*.answer").trim().notEmpty().withMessage("Answer is required"),
];

router.route("/")
  .get(protect, getTasks)
  .post(protect, authorize("admin"), createTaskValidator, validate, createTask);
router.get("/:id", protect, taskIdValidator, validate, getTaskById);
router.post("/:id/submit", protect, submitTaskValidator, validate, submitTask);

export default router;

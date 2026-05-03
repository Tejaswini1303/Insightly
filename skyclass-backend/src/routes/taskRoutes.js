import express from "express";
import { getTasks, getTaskById, submitTask, createTask } from "../controllers/taskController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
router.route("/").get(protect, getTasks).post(protect, createTask);
router.get("/:id", protect, getTaskById);
router.post("/:id/submit", protect, submitTask);
export default router;
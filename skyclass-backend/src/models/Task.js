
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  reward: { type: Number, required: true, min: 5 },
  duration: { type: String, required: true },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
  category: { type: String, required: true },
  questions: [{
    text: String,
    options: [String],
    type: { type: String, default: "multiple_choice" },
  }],
  totalSlots: { type: Number, default: 100 },
  completedSlots: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
export default Task;

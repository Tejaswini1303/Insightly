
import mongoose from "mongoose";

const userTaskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  task: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true },
  answers: [{ questionId: Number, answer: String }],
  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
  reward: { type: Number, required: true },
}, { timestamps: true });

userTaskSchema.index({ user: 1, task: 1 }, { unique: true });

const UserTask = mongoose.model("UserTask", userTaskSchema);
export default UserTask;

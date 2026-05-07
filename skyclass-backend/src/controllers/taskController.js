
import Task from "../models/Task.js";
import UserTask from "../models/UserTask.js";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ isActive: true }).limit(10);
    const completedTasks = await UserTask.find({ user: req.user._id, status: "completed" }).distinct("task");
    const completedTaskIds = new Set(completedTasks.map((taskId) => taskId.toString()));
    const availableTasks = tasks.filter((task) => !completedTaskIds.has(task._id.toString()));
    res.json(availableTasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    const userTask = await UserTask.findOne({ user: req.user._id, task: task._id, status: "completed" });
    if (userTask) return res.status(400).json({ message: "Task already completed" });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    const { answers } = req.body;
    const existingSubmission = await UserTask.findOne({ user: req.user._id, task: task._id });
    if (existingSubmission) {
      return res.status(400).json({ message: "Task already completed" });
    }

    await UserTask.create({
      user: req.user._id,
      task: task._id,
      answers,
      reward: task.reward,
      status: "completed",
    });
    const user = await User.findById(req.user._id);
    user.balance += task.reward;
    user.totalEarned += task.reward;
    user.tasksCompleted += 1;
    await user.save();
    await Transaction.create({
      user: req.user._id,
      type: "Task Reward",
      amount: task.reward,
      description: task.title,
      taskId: task._id,
      status: "completed",
    });
    task.completedSlots += 1;
    await task.save();
    res.json({ message: "Task completed successfully", reward: task.reward, newBalance: user.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

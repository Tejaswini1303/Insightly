
import User from "../models/User.js";

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, phone, location } = req.body;
    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (location) user.location = location;
    const updatedUser = await user.save();
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserStats = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      tasksCompleted: user.tasksCompleted,
      totalEarned: user.totalEarned,
      currentBalance: user.balance,
      rating: user.rating,
      joinDate: user.joinDate,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

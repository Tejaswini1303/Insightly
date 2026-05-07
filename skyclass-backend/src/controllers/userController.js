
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
    const { name, email, phone, location, avatarUrl } = req.body;
    const user = await User.findById(req.user._id);
    if (email && email !== user.email) {
      const emailTaken = await User.findOne({ email, _id: { $ne: req.user._id } });
      if (emailTaken) {
        return res.status(400).json({ message: "Email already in use" });
      }

      user.email = email;
    }
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (location) user.location = location;
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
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

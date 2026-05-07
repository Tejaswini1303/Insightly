import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import crypto from "crypto";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = await User.create({ name, email, password, joinDate: new Date() });
    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
        balance: user.balance,
        avatarUrl: user.avatarUrl,
        tasksCompleted: user.tasksCompleted,
        totalEarned: user.totalEarned,
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password, provider, token } = req.body;

    if (provider === "google") {
      // Verify Google token
      const googleRes = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${token}`);
      const googleData = await googleRes.json();

      if (!googleData.email) {
        return res.status(401).json({ message: "Invalid Google token" });
      }

      let user = await User.findOne({ email: googleData.email });

      if (!user) {
        // Create user if doesn't exist
        user = await User.create({
          name: googleData.name,
          email: googleData.email,
          avatarUrl: googleData.picture,
          password: crypto.randomBytes(16).toString("hex"), // Random password for OAuth users
          joinDate: new Date(),
        });
      }

      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
        balance: user.balance,
        avatarUrl: user.avatarUrl,
        tasksCompleted: user.tasksCompleted,
        totalEarned: user.totalEarned,
      });
    }

    const user = await User.findOne({ email }).select("+password");
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
        balance: user.balance,
        avatarUrl: user.avatarUrl,
        tasksCompleted: user.tasksCompleted,
        totalEarned: user.totalEarned,
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    res.json({ 
      message: "Reset token generated",
      resetToken 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    const resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset token" });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

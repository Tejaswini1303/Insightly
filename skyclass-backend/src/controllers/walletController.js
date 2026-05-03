
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

export const getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const transactions = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
    const pendingAmount = transactions.filter((t) => t.status === "pending").reduce((sum, t) => sum + t.amount, 0);
    res.json({ balance: user.balance, totalEarned: user.totalEarned, pendingAmount, transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const requestWithdrawal = async (req, res) => {
  try {
    const { amount } = req.body;
    const user = await User.findById(req.user._id);
    if (amount < 500) return res.status(400).json({ message: "Minimum withdrawal amount is ₹500" });
    if (user.balance < amount) return res.status(400).json({ message: "Insufficient balance" });
    await Transaction.create({
      user: req.user._id,
      type: "Withdrawal",
      amount,
      description: "Withdrawal request",
      status: "pending",
    });
    user.balance -= amount;
    await user.save();
    res.json({ message: "Withdrawal request submitted successfully", newBalance: user.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100);
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

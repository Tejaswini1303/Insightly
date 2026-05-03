import express from "express";
import { getWallet, requestWithdrawal, getTransactions } from "../controllers/walletController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
router.get("/", protect, getWallet);
router.post("/withdraw", protect, requestWithdrawal);
router.get("/transactions", protect, getTransactions);
export default router;
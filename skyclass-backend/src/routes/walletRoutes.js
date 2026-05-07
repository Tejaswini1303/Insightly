import express from "express";
import { body } from "express-validator";
import { getWallet, requestWithdrawal, getTransactions } from "../controllers/walletController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

router.get("/", protect, getWallet);
router.post(
  "/withdraw",
  protect,
  body("amount").isFloat({ min: 500 }).withMessage("Minimum withdrawal amount is 500"),
  validate,
  requestWithdrawal,
);
router.get("/transactions", protect, getTransactions);

export default router;

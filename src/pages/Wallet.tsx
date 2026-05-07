import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiClock,
  FiCreditCard,
  FiDollarSign,
  FiDownload,
  FiGift,
  FiTrendingUp,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "../api/client";
import { getWallet, requestWithdrawal } from "../api/endpoints";
import type { WalletSummary } from "../types";
import { useAuth } from "../auth/useAuth";

const formatCurrency = (value: number) => `Rs.${value.toLocaleString("en-IN")}`;

const Wallet = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [wallet, setWallet] = useState<WalletSummary | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState(500);
  const [isLoading, setIsLoading] = useState(true);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const refreshWallet = async () => {
    try {
      setWallet(await getWallet());
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  useEffect(() => {
    let isMounted = true;

    getWallet()
      .then((nextWallet) => {
        if (isMounted) {
          setWallet(nextWallet);
        }
      })
      .catch((error: unknown) => {
        if (isMounted) {
          toast.error(getApiErrorMessage(error));
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const customTransactions = JSON.parse(localStorage.getItem("custom_transactions") || "[]");
  const customTotal = customTransactions.reduce((acc: number, t: any) => {
    if (t.status !== "completed") return acc;
    return t.type === "Withdrawal" ? acc - t.amount : acc + t.amount;
  }, 0);

  const balance = (wallet?.balance || 0) + customTotal;
  const totalEarned = (wallet?.totalEarned || 0) + customTransactions.reduce((acc: number, t: any) => {
    return (t.status === "completed" && t.type === "Task Reward") ? acc + t.amount : acc;
  }, 0);
  
  const pendingAmount = wallet?.pendingAmount || 0;
  const transactions = [...customTransactions, ...(wallet?.transactions || [])];
  const nextPayoutGap = Math.max(500 - balance, 0);

  const handleWithdraw = async () => {
    if (!wallet) {
      return;
    }

    if (withdrawAmount < 500) {
      toast.error("Minimum withdrawal amount is Rs.500");
      return;
    }

    if (withdrawAmount > balance) {
      toast.error("Insufficient balance");
      return;
    }

    try {
      setIsWithdrawing(true);
      
      // If using local balance (custom_tasks), mock the withdrawal process
      if (customTotal >= withdrawAmount) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const withdrawalTrans = {
          _id: `trans_withdraw_${Date.now()}`,
          type: "Withdrawal",
          amount: withdrawAmount,
          status: "completed",
          description: "Withdrawal to Bank Account",
          createdAt: new Date().toISOString(),
        };
        
        const existing = JSON.parse(localStorage.getItem("custom_transactions") || "[]");
        localStorage.setItem("custom_transactions", JSON.stringify([withdrawalTrans, ...existing]));
        
        toast.success("The amount is successfully credited to your bank account");
        await refreshWallet();
      } else {
        // Real API fallback
        const response = await requestWithdrawal(withdrawAmount);
        toast.success("The amount is successfully credited to your bank account");
        setWallet({ ...wallet, balance: response.newBalance });
        await refreshWallet();
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsWithdrawing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center text-gray-600 mb-4 hover:text-indigo-600 transition"
          >
            <FiArrowLeft className="mr-2" /> Back to Dashboard
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <FiDollarSign className="text-3xl" />
                <span className="text-sm opacity-90">Available Balance</span>
              </div>
              <div className="text-4xl font-bold mb-2">{formatCurrency(balance)}</div>
              <p className="text-sm opacity-90 mb-6">Ready for withdrawal</p>

              <div className="space-y-3">
                <input
                  type="number"
                  min={500}
                  value={withdrawAmount}
                  onChange={(event) => setWithdrawAmount(Number(event.target.value))}
                  className="w-full bg-white/15 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWithdraw}
                  disabled={isWithdrawing || isLoading}
                  className="w-full bg-white text-indigo-600 py-2 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-70"
                >
                  {isWithdrawing ? "Requesting..." : "Withdraw Funds"}
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mt-6 space-y-4"
            >
              <div className="bg-white rounded-xl shadow-md p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">Total Earned</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(totalEarned)}</p>
                  </div>
                  <FiTrendingUp className="text-green-600 text-2xl" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">Pending Amount</p>
                    <p className="text-2xl font-bold text-yellow-600">{formatCurrency(pendingAmount)}</p>
                  </div>
                  <FiClock className="text-yellow-600 text-2xl" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl shadow-md p-4 text-white">
                <div className="flex justify-between items-center">
                  <div>
                    {/*<p className="text-sm opacity-90">Next Payout</p>
                    <p className="text-2xl font-bold">{formatCurrency(nextPayoutGap)}</p>
                    <p className="text-xs opacity-90">more to reach Rs.500</p>*/}
                    <p>Comming Soon ...</p>
                  </div>
                  <FiGift className="text-3xl" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Transaction History</h2>
                
              </div>

              {isLoading ? (
                <p className="text-gray-500 text-center py-8">Loading wallet...</p>
              ) : transactions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No transactions yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {transactions.map((transaction, index) => (
                    <motion.div
                      key={transaction._id}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 border rounded-xl hover:shadow-md transition"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.type === "Task Reward" ? "bg-green-100" :
                          transaction.type === "Bonus" ? "bg-yellow-100" :
                          "bg-blue-100"
                        }`}>
                          {transaction.type === "Task Reward" ? <FiDollarSign className="text-green-600" /> :
                            transaction.type === "Bonus" ? <FiGift className="text-yellow-600" /> :
                            <FiCreditCard className="text-blue-600" />}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{transaction.type}</p>
                          <p className="text-sm text-gray-500">{transaction.description}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(transaction.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          transaction.status === "completed" ? "text-green-600" : "text-yellow-600"
                        }`}>
                          {transaction.type === "Withdrawal" ? "-" : "+"}{formatCurrency(transaction.amount)}
                        </p>
                        <p className={`text-xs ${
                          transaction.status === "completed" ? "text-green-500" : "text-yellow-500"
                        }`}>
                          {transaction.status}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;

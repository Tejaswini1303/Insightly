import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiDollarSign, FiTrendingUp, FiDownload, FiCreditCard, FiClock, FiGift } from "react-icons/fi";
import toast from 'react-hot-toast';

const Wallet = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState(2450);
  
  const transactions = [
    { id: 1, type: "Task Reward", amount: 50, date: "2024-01-15", status: "completed", description: "Product Review Task" },
    { id: 2, type: "Survey Reward", amount: 25, date: "2024-01-14", status: "completed", description: "Shopping Habits Survey" },
    { id: 3, type: "Bonus", amount: 100, date: "2024-01-13", status: "completed", description: "Weekly Bonus" },
    { id: 4, type: "Referral", amount: 200, date: "2024-01-12", status: "pending", description: "Friend Sign-up Bonus" },
    { id: 5, type: "Task Reward", amount: 35, date: "2024-01-11", status: "completed", description: "Market Research" },
  ];

  const handleWithdraw = () => {
    if (balance < 500) {
      toast.error("Minimum withdrawal amount is ₹500");
      return;
    }
    toast.success(`Withdrawal request initiated for ₹${balance}!`);
  };

  const totalEarned = transactions.reduce((sum, t) => sum + (t.status === "completed" ? t.amount : 0), 0);
  const pendingAmount = transactions.reduce((sum, t) => sum + (t.status === "pending" ? t.amount : 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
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
          {/* Balance Card */}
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
              <div className="text-4xl font-bold mb-2">₹{balance}</div>
              <p className="text-sm opacity-90 mb-6">Ready for withdrawal</p>
              
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWithdraw}
                  className="w-full bg-white text-indigo-600 py-2 rounded-lg font-semibold hover:shadow-lg transition"
                >
                  Withdraw Funds
                </motion.button>
                <button className="w-full bg-white/20 backdrop-blur-lg py-2 rounded-lg font-semibold hover:bg-white/30 transition">
                  Add Money
                </button>
              </div>
            </motion.div>

            {/* Stats Cards */}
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
                    <p className="text-2xl font-bold text-green-600">₹{totalEarned}</p>
                  </div>
                  <FiTrendingUp className="text-green-600 text-2xl" />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">Pending Amount</p>
                    <p className="text-2xl font-bold text-yellow-600">₹{pendingAmount}</p>
                  </div>
                  <FiClock className="text-yellow-600 text-2xl" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl shadow-md p-4 text-white">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm opacity-90">Next Payout</p>
                    <p className="text-2xl font-bold">₹{500 - balance}</p>
                    <p className="text-xs opacity-90">more to reach ₹500</p>
                  </div>
                  <FiGift className="text-3xl" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Transactions History */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Transaction History</h2>
                <button className="text-indigo-600 hover:text-indigo-700 transition">
                  <FiDownload />
                </button>
              </div>

              <div className="space-y-4">
                {transactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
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
                        <p className="text-xs text-gray-400">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${
                        transaction.status === "completed" ? "text-green-600" : "text-yellow-600"
                      }`}>
                        +₹{transaction.amount}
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

              {transactions.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">No transactions yet</p>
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
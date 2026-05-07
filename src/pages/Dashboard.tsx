import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiAward,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiHome,
  FiLogOut,
  FiPieChart,
  FiTrendingUp,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "../api/client";
import { getTasks, getUserStats, getWallet } from "../api/endpoints";
import { useAuth } from "../auth/useAuth";
import type { Task, Transaction, UserStats } from "../types";

const formatCurrency = (value: number) => `Rs.${value.toLocaleString("en-IN")}`;

const buildWeeklyEarnings = (transactions: Transaction[]) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const earningsByDay = new Map(days.map((day) => [day, 0]));

  transactions
    .filter((transaction) => transaction.status === "completed" && transaction.amount > 0)
    .forEach((transaction) => {
      const day = days[new Date(transaction.createdAt).getDay()];
      earningsByDay.set(day, (earningsByDay.get(day) || 0) + transaction.amount);
    });

  return days.map((date) => ({ date, amount: earningsByDay.get(date) || 0 }));
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
      const loadDashboard = async () => {
        // Load and filter custom tasks immediately
        const customTasks = JSON.parse(localStorage.getItem("custom_tasks") || "[]");
        let initialTasks = customTasks;
        
        if (user?._id) {
          const storedInterests = localStorage.getItem(`interests_${user._id}`);
          if (storedInterests) {
            const interests = JSON.parse(storedInterests) as string[];
            if (interests.length > 0) {
              initialTasks = customTasks.filter((task: any) => 
                interests.some(interest => 
                  task.category.toLowerCase().includes(interest.toLowerCase()) ||
                  interest.toLowerCase().includes(task.category.toLowerCase())
                )
              );
            }
          }
        }
        setTasks(initialTasks);

        try {
          setIsLoading(true);
          const [nextStats, nextTasks, wallet] = await Promise.all([
            getUserStats(),
            getTasks(),
            getWallet(),
          ]);

          const allTasks = [...customTasks, ...nextTasks];

          // Filter tasks based on user interests
          let filteredTasks = allTasks;
          if (user?._id) {
            const storedInterests = localStorage.getItem(`interests_${user._id}`);
            if (storedInterests) {
              const interests = JSON.parse(storedInterests) as string[];
              if (interests.length > 0) {
                filteredTasks = allTasks.filter(task => 
                  interests.some(interest => 
                    task.category.toLowerCase().includes(interest.toLowerCase()) ||
                    interest.toLowerCase().includes(task.category.toLowerCase())
                  )
                );
              }
            }
          }

          setStats(nextStats);
          setTasks(filteredTasks);
          setTransactions(wallet.transactions);
        } catch (error) {
          console.error("Dashboard API Error:", error);
          toast.error("Failed to fetch some dashboard data, but local tasks are available.");
        } finally {
          setIsLoading(false);
        }
      };

    void loadDashboard();
  }, []);

  const customTransactions = JSON.parse(localStorage.getItem("custom_transactions") || "[]");
  const allTransactions = [...customTransactions, ...transactions];

  const recentEarnings = useMemo(() => buildWeeklyEarnings(allTransactions), [allTransactions]);

  const customTasksCompleted = customTransactions.filter((t: any) => t.type === "Task Reward" && t.status === "completed").length;
  const tasksCompleted = (stats?.tasksCompleted || 0) + customTasksCompleted;

  const customBalanceChange = customTransactions.reduce((acc: number, t: any) => {
    if (t.status !== "completed") return acc;
    return t.type === "Withdrawal" ? acc - t.amount : acc + t.amount;
  }, 0);
  const balance = (stats?.currentBalance || 0) + customBalanceChange;

  const customTotalEarned = customTransactions.reduce((acc: number, t: any) => {
    return (t.status === "completed" && t.type === "Task Reward") ? acc + t.amount : acc;
  }, 0);
  const totalEarned = (stats?.totalEarned || 0) + customTotalEarned;

  const averageReward = tasksCompleted > 0 ? totalEarned / tasksCompleted : 0;

  const achievements = [
    { icon: FiAward, title: "Getting Started", description: "Complete 5 tasks", progress: Math.min((tasksCompleted / 5) * 100, 100) },
    { icon: FiTrendingUp, title: "Consistent Earner", description: "Earn Rs.1000", progress: Math.min((totalEarned / 1000) * 100, 100) },
    { icon: FiCheckCircle, title: "Task Master", description: "Complete 20 tasks", progress: Math.min((tasksCompleted / 20) * 100, 100) },
  ];

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate("/", { replace: true });
  };

  const handleStartTask = (task: Task) => {
    navigate(`/task/${task._id}`, { state: { task } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 relative">
      {/* Mobile Header */}
      <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between sticky top-0 z-[60]">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
            <FiPieChart className="text-white" />
          </div>
          <span className="font-bold text-xl">Insightly</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg transition">
          {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={{ x: windowWidth >= 1024 ? 0 : (isSidebarOpen ? 0 : -300) }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={`fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 shadow-2xl z-50 border-r border-white/10 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      ><div className="p-6 flex flex-col h-full">
    {/* Logo Section */}
    <div className="flex items-center space-x-3 mb-10">
      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
        <FiPieChart className="text-white text-xl" />
      </div>
      <h1 className="text-2xl font-extrabold text-white tracking-tight">
        Insightly
      </h1>
    </div>

    {/* Navigation Section */}
    <nav className="flex-1 space-y-2">
      {[
        { icon: FiHome, label: "Dashboard", action: () => navigate("/dashboard") },
        { icon: FiUser, label: "Profile", action: () => navigate("/profile") },
        { icon: FiDollarSign, label: "Wallet", action: () => navigate("/wallet") },
      ].map((item) => (
        <motion.button
          key={item.label}
          whileHover={{ x: 8, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            item.action();
            setIsSidebarOpen(false);
          }}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-indigo-100/70 transition-all duration-200 hover:text-white"
        >
          <item.icon className="text-lg" />
          <span className="font-medium">{item.label}</span>
        </motion.button>
      ))}
    </nav>

    {/* User Profile Section */}
    <div className="mb-6 px-4 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center space-x-3">
      <div className="w-10 h-10 rounded-full border-2 border-indigo-500 overflow-hidden bg-indigo-900 flex items-center justify-center">
        {user?.avatarUrl ? (
          <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
        ) : (
          <FiUser className="text-white text-xl" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-white truncate">{user?.name || "User"}</p>
        <p className="text-xs text-indigo-300/60 truncate">{user?.email}</p>
      </div>
    </div>

    {/* Logout Button */}
    <div className="mt-auto pt-6 border-t border-white/10">
      <motion.button
        whileHover={{ x: 8, backgroundColor: "rgba(239, 68, 68, 0.1)" }}
        onClick={handleLogout}
        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 transition-all duration-200"
      >
        <FiLogOut className="text-lg" />
        <span className="font-medium">Logout</span>
      </motion.button>
    </div>
  </div>
</motion.div>
      <div className="lg:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-bold text-gray-800"
          >
            Welcome back, {user?.name || "User"}
          </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 mt-2"
          >
            Track available tasks, rewards, and account progress.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Total Balance", value: formatCurrency(balance), icon: FiDollarSign, color: "bg-gradient-to-br from-green-400 to-green-600" },
            { title: "Tasks Completed", value: tasksCompleted, icon: FiCheckCircle, color: "bg-gradient-to-br from-blue-400 to-blue-600" },
            { title: "Average Reward", value: formatCurrency(Math.round(averageReward)), icon: FiTrendingUp, color: "bg-gradient-to-br from-purple-400 to-purple-600" },
            { title: "Rating", value: `${stats?.rating || 0}/5`, icon: FiAward, color: "bg-gradient-to-br from-orange-400 to-orange-600" },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-xl text-white`}>
                  <stat.icon className="text-xl" />
                </div>
                <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
              </div>
              <h3 className="text-gray-600 font-medium">{stat.title}</h3>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Available Tasks</h2>
                <span className="text-sm text-gray-500">{tasks.length} open</span>
              </div>

              {isLoading ? (
                <p className="text-gray-500 py-8 text-center">Loading tasks...</p>
              ) : tasks.length === 0 ? (
                <p className="text-gray-500 py-8 text-center">No tasks available right now.</p>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {tasks.map((task, index) => (
                      <motion.div
                        key={task._id}
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02 }}
                        className="border rounded-xl p-4 hover:shadow-md transition cursor-pointer"
                        onClick={() => handleStartTask(task)}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{task.title}</h3>
                            <div className="flex items-center space-x-4 mt-2">
                              <span className="text-sm text-gray-500 flex items-center">
                                <FiClock className="mr-1" /> {task.duration}
                              </span>
                              <span className={`text-sm px-2 py-1 rounded-lg ${
                                task.difficulty === "Easy" ? "bg-green-100 text-green-600" :
                                task.difficulty === "Medium" ? "bg-yellow-100 text-yellow-600" :
                                "bg-red-100 text-red-600"
                              }`}>
                                {task.difficulty}
                              </span>
                              <span className="text-sm text-gray-500">{task.category}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">+{formatCurrency(task.reward)}</div>
                            <button className="mt-2 bg-indigo-600 text-white px-4 py-1 rounded-lg text-sm hover:bg-indigo-700 transition">
                              Start
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-800 mb-4">Weekly Earnings</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={recentEarnings}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-800 mb-4">Your Progress</h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={achievement.title}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <achievement.icon className="text-indigo-600" />
                        <span className="text-sm font-medium">{achievement.title}</span>
                      </div>
                      <span className="text-sm text-gray-600">{Math.round(achievement.progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${achievement.progress}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiHome, FiUser, FiDollarSign, FiLogOut, FiCheckCircle, FiClock, FiTrendingUp, FiAward, FiPieChart } from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const [balance, setBalance] = useState(2450);
  const [completedTasks, setCompletedTasks] = useState(12);
  const [activeTab, setActiveTab] = useState("tasks");
  
  const [tasks, setTasks] = useState([
    { id: 1, title: "Quick Survey: Shopping Habits", reward: 15, duration: "3 mins", difficulty: "Easy", category: "Survey" },
    { id: 2, title: "App Usage Survey", reward: 25, duration: "5 mins", difficulty: "Medium", category: "Survey" },
    { id: 3, title: "Product Review: New Smartphone", reward: 50, duration: "10 mins", difficulty: "Hard", category: "Review" },
    { id: 4, title: "Market Research: Gaming", reward: 35, duration: "7 mins", difficulty: "Medium", category: "Research" },
    { id: 5, title: "Feedback: Food Delivery App", reward: 20, duration: "4 mins", difficulty: "Easy", category: "Feedback" },
  ]);

  const recentEarnings = [
    { date: "Mon", amount: 45 },
    { date: "Tue", amount: 30 },
    { date: "Wed", amount: 60 },
    { date: "Thu", amount: 25 },
    { date: "Fri", amount: 85 },
    { date: "Sat", amount: 120 },
    { date: "Sun", amount: 95 },
  ];

  const achievements = [
    { icon: FiAward, title: "Fast Learner", description: "Complete 5 tasks", progress: 80 },
    { icon: FiTrendingUp, title: "Earning Streak", description: "Earn for 7 days", progress: 60 },
    { icon: FiCheckCircle, title: "Task Master", description: "Complete 20 tasks", progress: 40 },
  ];

  const handleLogout = () => {
    toast.success('Logged out successfully!');
    navigate("/");
  };

  const handleStartTask = (task: any) => {
    toast.success(`Starting ${task.title}...`);
    navigate("/task", { state: { task } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <motion.div 
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50"
      >
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <FiPieChart className="text-white" />
            </div>
            <h1 className="text-xl font-bold gradient-text">Insightly</h1>
          </div>
          
          <nav className="space-y-2">
            {[
              { icon: FiHome, label: "Dashboard", value: "tasks" },
              { icon: FiUser, label: "Profile", value: "profile" },
              { icon: FiDollarSign, label: "Wallet", value: "wallet" },
            ].map((item) => (
              <motion.button
                key={item.label}
                whileHover={{ x: 10 }}
                onClick={() => item.value === "profile" ? navigate("/profile") : 
                          item.value === "wallet" ? navigate("/wallet") : setActiveTab("tasks")}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeTab === item.value ? "bg-indigo-50 text-indigo-600" : "hover:bg-gray-50"
                }`}
              >
                <item.icon />
                <span>{item.label}</span>
              </motion.button>
            ))}
            
            <motion.button
              whileHover={{ x: 10 }}
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition mt-8"
            >
              <FiLogOut />
              <span>Logout</span>
            </motion.button>
          </nav>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-bold text-gray-800"
          >
            Welcome back, User! 👋
          </motion.h1>
          <motion.p 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 mt-2"
          >
            Here's what's happening with your account today.
          </motion.p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Total Balance", value: `₹${balance}`, icon: FiDollarSign, color: "bg-gradient-to-br from-green-400 to-green-600" },
            { title: "Tasks Completed", value: completedTasks, icon: FiCheckCircle, color: "bg-gradient-to-br from-blue-400 to-blue-600" },
            { title: "Earning Rate", value: "₹8.5/task", icon: FiTrendingUp, color: "bg-gradient-to-br from-purple-400 to-purple-600" },
            { title: "Success Rate", value: "94%", icon: FiAward, color: "bg-gradient-to-br from-orange-400 to-orange-600" },
          ].map((stat, index) => (
            <motion.div
              key={index}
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

        {/* Chart and Tasks Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tasks List */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Available Tasks</h2>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-lg text-sm">All</button>
                  <button className="px-3 py-1 hover:bg-gray-100 rounded-lg text-sm">Surveys</button>
                  <button className="px-3 py-1 hover:bg-gray-100 rounded-lg text-sm">Reviews</button>
                </div>
              </div>
              
              <div className="space-y-4">
                <AnimatePresence>
                  {tasks.map((task, index) => (
                    <motion.div
                      key={task.id}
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
                          <div className="text-2xl font-bold text-green-600">+₹{task.reward}</div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-2 bg-indigo-600 text-white px-4 py-1 rounded-lg text-sm hover:bg-indigo-700 transition"
                          >
                            Start
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Earnings Chart */}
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

            {/* Achievements */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-800 mb-4">Your Progress</h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <achievement.icon className="text-indigo-600" />
                        <span className="text-sm font-medium">{achievement.title}</span>
                      </div>
                      <span className="text-sm text-gray-600">{achievement.progress}%</span>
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

            {/* Quick Stats */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <h3 className="font-bold mb-2">Next Milestone</h3>
              <p className="text-sm opacity-90 mb-3">Complete 8 more tasks to reach Level 2!</p>
              <div className="w-full bg-white/30 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: "60%" }} />
              </div>
              <p className="text-xs mt-3 opacity-80">60% to next level</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
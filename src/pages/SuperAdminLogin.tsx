import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiLock, FiEye, FiEyeOff, FiShield } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../auth/useAuth";

const SuperAdminLogin = () => {
  const navigate = useNavigate();
  const { saveSession } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.username === "Supersadmin" && formData.password === "Superadmin123") {
      setIsSubmitting(true);
      
      // Mocking a superadmin user object
      const superadminUser = {
        _id: "superadmin_1",
        name: "System Superadmin",
        email: "superadmin@insightly.com",
        role: "superadmin" as const,
        token: "mock_superadmin_token",
        balance: 0,
        tasksCompleted: 0,
        totalEarned: 0,
      };

      setTimeout(() => {
        saveSession(superadminUser);
        toast.success("Welcome, Super Admin!");
        navigate("/superadmin-dashboard", { replace: true });
        setIsSubmitting(false);
      }, 800);
    } else {
      toast.error("Invalid Super Admin credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10 top-20 left-10"></div>
        <div className="absolute w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-10 bottom-20 right-10"></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-indigo-500/20">
              <FiShield className="text-white text-3xl" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Super Admin Access</h2>
            <p className="text-gray-400">Restricted Area - Authorization Required</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2 text-sm font-medium">Username</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 mb-2 text-sm font-medium">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-300 transition"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Authenticating..." : "Authorized Login"}
            </motion.button>
          </form>

          <div className="mt-8 text-center border-t border-white/5 pt-6">
            <button
              onClick={() => navigate("/login")}
              className="text-gray-500 hover:text-white transition text-sm flex items-center justify-center gap-2 mx-auto"
            >
              Back to User Login
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SuperAdminLogin;

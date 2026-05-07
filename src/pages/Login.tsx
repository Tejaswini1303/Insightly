import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiPieChart, FiShield } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "../api/client";
import { login } from "../api/endpoints";
import { useAuth } from "../auth/useAuth";
import { useGoogleLogin } from '@react-oauth/google';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { saveSession } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setIsSubmitting(true);
      const user = await login(formData);
      saveSession(user);
      toast.success("Login successful. Welcome back!");
      
      // Prevent normal users from being redirected to the superadmin dashboard
      let targetPath = from;
      if (user.role !== "superadmin" && targetPath.includes("superadmin")) {
        targetPath = "/dashboard";
      }
      
      navigate(targetPath, { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };
const handleGoogleLogin = useGoogleLogin({
  onSuccess: async (tokenResponse) => {
    try {
      setIsSubmitting(true);
      // Send the access token to your backend
      const user = await login({ 
        provider: 'google', 
        token: tokenResponse.access_token 
      });
      saveSession(user);

      // Prevent normal users from being redirected to the superadmin dashboard
      let targetPath = from;
      if (user.role !== "superadmin" && targetPath.includes("superadmin")) {
        targetPath = "/dashboard";
      }

      navigate(targetPath, { replace: true });
    } catch (error) {
      toast.error("Google login failed");
    } finally {
      setIsSubmitting(false);
    }
  },
});
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 animate-float top-20 left-10"></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-float bottom-20 right-10"></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
				<div className="flex flex-col items-center justify-center space-y-4">
				<div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
				<FiPieChart className="text-white text-3xl" />
				</div>
			    <div>
				<h2 className="text-3xl font-bold text-white mb-2">Welcome To Insightly</h2>
				<p className="text-gray-300">Sign in to continue earning</p>
				</div>
			 </div>
		  </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-white mb-2 text-sm">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-white mb-2 text-sm">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-white text-sm">
                <input type="checkbox" className="mr-2 rounded" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-yellow-400 text-sm hover:underline">Forgot Password?</Link>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </motion.button>
          </form>

          <div className="mt-6 text-center space-y-3">
            <p className="text-gray-300">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-yellow-400 hover:underline font-semibold"
              >
                Create Account
              </button>
            </p>
            <button
              onClick={() => navigate("/superadmin-login")}
              className="text-gray-400 text-sm hover:text-white transition flex items-center justify-center gap-2 mx-auto"
            >
              <FiShield className="text-indigo-400" /> Login as Super Admin
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-transparent text-gray-400">Or continue with</span>
            </div>
          </div>

         {/* Single Google Button */}
          <button
            type="button"
            onClick={() => handleGoogleLogin()}
            disabled={isSubmitting}
            className="w-full flex items-center justify-center space-x-3 bg-white/5 border border-white/20 rounded-xl py-3 text-white hover:bg-white/10 transition group"
          >
            <FcGoogle className="text-2xl group-hover:scale-110 transition" />
            <span>Sign in with Google</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;

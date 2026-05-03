import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiTrendingUp, FiShield, FiAward, FiArrowRight, FiStar, FiUsers, FiClock } from "react-icons/fi";

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: FiTrendingUp, title: "Smart Targeting", desc: "AI-powered task matching based on your interests" },
    { icon: FiShield, title: "Secure Payments", desc: "Instant UPI withdrawals with bank-level security" },
    { icon: FiAward, title: "Reward Points", desc: "Earn bonus points and unlock exclusive perks" },
  ];

  const stats = [
    { number: "50K+", label: "Active Users", icon: FiUsers },
    { number: "₹2Cr+", label: "Total Payout", icon: FiAward },
    { number: "24/7", label: "Support", icon: FiClock },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 animate-float top-20 left-10"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 animate-float bottom-20 right-10" style={{ animationDelay: '2s' }}></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-float top-1/2 left-1/2 transform -translate-x-1/2" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto"
      >
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-xl flex items-center justify-center">
            <FiStar className="text-white text-xl" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Insightly
          </h1>
        </div>
        
        <div className="hidden md:flex space-x-8">
          <a href="#features" className="hover:text-yellow-300 transition">Features</a>
          <a href="#stats" className="hover:text-yellow-300 transition">Stats</a>
        </div>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/login")}
          className="bg-white/10 backdrop-blur-lg px-6 py-2 rounded-full font-semibold hover:bg-white/20 transition border border-white/20"
        >
          Sign In
        </motion.button>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Now accepting new users</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Turn Your Opinions Into{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
                Real Earnings
              </span>
            </h1>
            
            <p className="text-lg text-gray-300 mb-8 max-w-lg">
              Join 50,000+ users earning money by sharing their thoughts. Complete tasks, participate in surveys, and get paid instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/register")}
                className="bg-gradient-to-r from-yellow-400 to-pink-500 px-8 py-3 rounded-full font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition"
              >
                <span>Start Earning</span>
                <FiArrowRight />
              </motion.button>
              
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glassmorphism rounded-2xl p-6 neon-shadow">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                  <span>Quick Survey</span>
                  <span className="text-green-400">+₹10</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                  <span>Product Review</span>
                  <span className="text-green-400">+₹25</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                  <span>Market Research</span>
                  <span className="text-green-400">+₹50</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div id="stats" className="relative z-10 bg-black/20 backdrop-blur-lg py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="text-4xl text-yellow-400 mx-auto mb-4" />
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Insightly?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We've built the most rewarding platform for sharing your opinions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glassmorphism rounded-2xl p-8 text-center hover:shadow-2xl transition-all"
              >
                <feature.icon className="text-4xl text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="glassmorphism rounded-3xl p-12 neon-shadow"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-gray-300 mb-8">
              Join thousands of users who are already making money with Insightly
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/register")}
              className="bg-gradient-to-r from-yellow-400 to-pink-500 px-8 py-3 rounded-full font-semibold inline-flex items-center space-x-2"
            >
              <span>Create Free Account</span>
              <FiArrowRight />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p>© 2024 Insightly. All rights reserved. Made with ❤️ for earners like you.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheck, FiArrowLeft, FiStar, FiClock, FiDollarSign } from "react-icons/fi";
import toast from 'react-hot-toast';

const TaskPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const task = location.state?.task || {
    title: "Quick Survey: Shopping Habits",
    reward: 15,
    duration: "3 mins",
    difficulty: "Easy"
  };
  
  const [selected, setSelected] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    { id: 1, text: "How often do you shop online?", options: ["Daily", "Weekly", "Monthly", "Rarely"] },
    { id: 2, text: "What's your favorite shopping category?", options: ["Electronics", "Fashion", "Groceries", "Home & Living"] },
    { id: 3, text: "How much do you typically spend per month?", options: ["< ₹1000", "₹1000-₹5000", "₹5000-₹20000", "> ₹20000"] },
  ];

  const handleNext = () => {
    if (!selected) {
      toast.error("Please select an option");
      return;
    }
    
    setAnswers([...answers, selected]);
    setSelected("");
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    toast.success(`Task completed! You earned ₹${task.reward}! 🎉`);
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center text-white mb-4 hover:text-yellow-400 transition"
          >
            <FiArrowLeft className="mr-2" /> Back to Dashboard
          </button>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-white mb-2">{task.title}</h1>
                <div className="flex items-center space-x-4">
                  <span className="flex items-center text-gray-300">
                    <FiClock className="mr-1" /> {task.duration}
                  </span>
                  <span className="flex items-center text-gray-300">
                    <FiDollarSign className="mr-1" /> Reward: ₹{task.reward}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-yellow-400">+₹{task.reward}</div>
                <div className="text-sm text-gray-300">upon completion</div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-300 mb-2">
                <span>Progress</span>
                <span>{currentStep + 1}/{questions.length}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep) / questions.length) * 100}%` }}
                  className="bg-gradient-to-r from-yellow-400 to-pink-500 h-2 rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Question Card */}
        <motion.div
          key={currentStep}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <div className="mb-6">
            <div className="flex items-center mb-4">
              <FiStar className="text-yellow-400 mr-2" />
              <span className="text-sm text-gray-500">Question {currentStep + 1} of {questions.length}</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{questions[currentStep].text}</h2>
          </div>

          <div className="space-y-3 mb-8">
            {questions[currentStep].options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelected(option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition ${
                  selected === option
                    ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                    : "border-gray-200 hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {selected === option && <FiCheck className="text-indigo-600" />}
                </div>
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition"
          >
            {currentStep === questions.length - 1 ? "Submit & Earn 💰" : "Next Question →"}
          </motion.button>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4"
        >
          <p className="text-sm text-yellow-800">
            💡 Tip: Answer honestly to get better matched tasks and higher rewards in the future!
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default TaskPage;
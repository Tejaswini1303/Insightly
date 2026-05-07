import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiCheck, FiClock, FiDollarSign, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "../api/client";
import { getTaskById, submitTask } from "../api/endpoints";
import type { Task, TaskAnswer, TaskQuestion } from "../types";
import { useAuth } from "../auth/useAuth";

const formatCurrency = (value: number) => `Rs.${value.toLocaleString("en-IN")}`;

const fallbackQuestion = (task: Task): TaskQuestion => ({
  text: task.description,
  options: ["Very Satisfied", "Satisfied", "Neutral", "Unsatisfied"],
  type: "survey",
});

const TaskPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const { user, updateSessionUser } = useAuth();
  
  const [task, setTask] = useState<Task | null>((location.state as { task?: Task } | null)?.task || null);
  const [selected, setSelected] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<TaskAnswer[]>([]);
  const [isLoading, setIsLoading] = useState(!task);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      if (!id || task?._id === id) {
        return;
      }

      try {
        setIsLoading(true);
        setTask(await getTaskById(id));
      } catch (error) {
        // If API fails, check if it's a custom task in localStorage
        const customTasks = JSON.parse(localStorage.getItem("custom_tasks") || "[]");
        const found = customTasks.find((t: any) => t._id === id);
        if (found) {
          setTask(found);
        } else {
          toast.error(getApiErrorMessage(error));
          navigate("/dashboard", { replace: true });
        }
      } finally {
        setIsLoading(false);
      }
    };

    void loadTask();
  }, [id, navigate, task?._id]);

  const questions = useMemo(() => {
    if (!task) {
      return [];
    }

    const usableQuestions = task.questions?.filter((question) => question.text && question.options?.length);
    return usableQuestions?.length ? usableQuestions : [fallbackQuestion(task)];
  }, [task]);

  const handleSubmit = async (nextAnswers: TaskAnswer[]) => {
    if (!task) {
      return;
    }

    try {
      setIsSubmitting(true);

      // Handle Custom Tasks (Mocked Persistence)
      if (task._id.startsWith("custom_task")) {
        setTimeout(() => {
          // Update user stats
          if (user) {
            updateSessionUser({
              balance: (user.balance || 0) + task.reward,
              totalEarned: (user.totalEarned || 0) + task.reward,
              tasksCompleted: (user.tasksCompleted || 0) + 1,
            });
          }
          
          // Add a mock transaction
          const mockTransaction = {
            _id: `trans_${Date.now()}`,
            type: "Task Reward",
            amount: task.reward,
            status: "completed",
            description: `Reward for: ${task.title}`,
            createdAt: new Date().toISOString(),
          };
          const existingTransactions = JSON.parse(localStorage.getItem("custom_transactions") || "[]");
          localStorage.setItem("custom_transactions", JSON.stringify([mockTransaction, ...existingTransactions]));

          // Remove from available custom_tasks
          const customTasks = JSON.parse(localStorage.getItem("custom_tasks") || "[]");
          const updatedTasks = customTasks.filter((t: any) => t._id !== task._id);
          localStorage.setItem("custom_tasks", JSON.stringify(updatedTasks));

          toast.success(`Task submitted! You earned ${formatCurrency(task.reward)}.`);
          navigate("/dashboard");
          setIsSubmitting(false);
        }, 1000);
        return;
      }

      // Handle Regular API Tasks
      const response = await submitTask(task._id, nextAnswers);
      toast.success(`${response.message}. You earned ${formatCurrency(response.reward)}.`);
      navigate("/dashboard");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      if (!task._id.startsWith("custom_task")) {
        setIsSubmitting(false);
      }
    }
  };

  const handleNext = () => {
    if (!selected) {
      toast.error("Please select an option");
      return;
    }

    const nextAnswers = [...answers, { questionId: currentStep, answer: selected }];
    setAnswers(nextAnswers);
    setSelected("");

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
      return;
    }

    void handleSubmit(nextAnswers);
  };

  if (isLoading || !task || !questions[currentStep]) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 py-12 px-4 text-white">
        <div className="max-w-3xl mx-auto">Loading task...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 py-12 px-4">
      <div className="max-w-3xl mx-auto">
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
                <p className="text-gray-300 mb-3">{task.description}</p>
                <div className="flex items-center space-x-4">
                  <span className="flex items-center text-gray-300">
                    <FiClock className="mr-1" /> {task.duration}
                  </span>
                  <span className="flex items-center text-gray-300">
                    <FiDollarSign className="mr-1" /> Reward: {formatCurrency(task.reward)}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-yellow-400">+{formatCurrency(task.reward)}</div>
                <div className="text-sm text-gray-300">upon completion</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-300 mb-2">
                <span>Progress</span>
                <span>{currentStep + 1}/{questions.length}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                  className="bg-gradient-to-r from-yellow-400 to-pink-500 h-2 rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.div>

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
            <h2 className="text-2xl font-bold text-gray-800">{currentQuestion.text}</h2>
          </div>

          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option) => (
              <motion.button
                key={option}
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

          <div className="flex gap-4">
            {currentStep > 0 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const prevStep = currentStep - 1;
                  const prevAnswer = answers[prevStep]?.answer || "";
                  setSelected(prevAnswer);
                  setCurrentStep(prevStep);
                  setAnswers(answers.slice(0, -1));
                }}
                disabled={isSubmitting}
                className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-200 transition disabled:opacity-70"
              >
                Previous
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              disabled={isSubmitting}
              className={`${currentStep > 0 ? "flex-[2]" : "w-full"} bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-70`}
            >
              {isSubmitting ? "Submitting..." : currentStep === questions.length - 1 ? "Submit Task" : "Next Question"}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TaskPage;

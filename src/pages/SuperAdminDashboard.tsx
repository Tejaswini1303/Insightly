import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiLogOut,
  FiPieChart,
  FiPlus,
  FiList,
  FiMenu,
  FiX,
  FiCheckCircle,
  FiLayout,
  FiType,
  FiEdit3,
  FiGrid,
  FiUser
} from "react-icons/fi";

import toast from "react-hot-toast";
import { useAuth } from "../auth/useAuth";

const AVAILABLE_INTERESTS = [
  "Food",
  "Traveling",
  "Clothing",
  "Music",
  "Cosmetic",
  "Movies",
];

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"add" | "manage">("add");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const initialFormState = {
    title: "",
    description: "",
    category: AVAILABLE_INTERESTS[0],
    reward: 50,
    duration: "10 mins",
    difficulty: "Easy" as const,
    questions: [{ text: "", options: ["", "", "", ""] }]
  };

  const [taskData, setTaskData] = useState(initialFormState);

  const handleLogout = () => {
    logout();
    toast.success("Super Admin logged out.");
    navigate("/superadmin-login", { replace: true });
  };

  const addQuestion = () => {
    setTaskData({
      ...taskData,
      questions: [...taskData.questions, { text: "", options: ["", "", "", ""] }]
    });
  };

  const removeQuestion = (index: number) => {
    const newQuestions = [...taskData.questions];
    newQuestions.splice(index, 1);
    setTaskData({ ...taskData, questions: newQuestions });
  };

  const updateQuestionText = (index: number, text: string) => {
    const newQuestions = [...taskData.questions];
    newQuestions[index].text = text;
    setTaskData({ ...taskData, questions: newQuestions });
  };

  const updateOptionText = (qIndex: number, oIndex: number, text: string) => {
    const newQuestions = [...taskData.questions];
    newQuestions[qIndex].options[oIndex] = text;
    setTaskData({ ...taskData, questions: newQuestions });
  };

  const getPublishedSurveys = () => {
    return JSON.parse(localStorage.getItem("custom_tasks") || "[]");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this survey?")) {
      const surveys = getPublishedSurveys();
      const updated = surveys.filter((s: any) => s._id !== id);
      localStorage.setItem("custom_tasks", JSON.stringify(updated));
      toast.success("Survey deleted successfully");
      // Force re-render if on manage tab
      setActiveTab("manage");
    }
  };

  const handleEdit = (survey: any) => {
    setTaskData({
      title: survey.title,
      description: survey.description || survey.title,
      category: survey.category,
      reward: survey.reward,
      duration: survey.duration,
      difficulty: survey.difficulty || "Easy",
      questions: survey.questions || [{ text: "", options: ["", "", "", ""] }]
    });
    setEditingId(survey._id);
    setActiveTab("add");
  };

  const handlePublish = async () => {
    if (!taskData.title || taskData.questions.some(q => !q.text || q.options.some(o => !o))) {
      toast.error("Please fill in all required fields and options");
      return;
    }

    setIsPublishing(true);
    
    const existingCustomTasks = getPublishedSurveys();
    let updatedTasks;

    if (editingId) {
      // Update existing
      updatedTasks = existingCustomTasks.map((t: any) => 
        t._id === editingId ? { ...t, ...taskData, description: taskData.title } : t
      );
      toast.success("Survey updated successfully!");
    } else {
      // Create new
      const newTask = {
        ...taskData,
        description: taskData.title,
        _id: `custom_task_${Date.now()}`,
        totalSlots: 100,
        completedSlots: 0,
        isCustom: true,
      };
      updatedTasks = [...existingCustomTasks, newTask];
      toast.success("Survey published successfully!");
    }

    localStorage.setItem("custom_tasks", JSON.stringify(updatedTasks));
    
    setTaskData(initialFormState);
    setEditingId(null);
    setIsPublishing(false);
    setActiveTab("manage");
  };

  const publishedSurveys = getPublishedSurveys();

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <FiPieChart className="text-white text-xl" />
            </div>
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          </div>

          <nav className="flex-1 space-y-2">
            <button 
              onClick={() => { setActiveTab("add"); setEditingId(null); setTaskData(initialFormState); }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === "add" ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              <FiPlus className="text-lg" />
              <span>Add Survey</span>
            </button>
            <button 
              onClick={() => setActiveTab("manage")}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === "manage" ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
            >
              <FiList className="text-lg" />
              <span>Manage Surveys</span>
            </button>
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="mb-6 flex items-center space-x-3 px-2">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center border-2 border-indigo-400">
                <FiCheckCircle className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">Super Admin</p>
                <p className="text-xs text-indigo-300/60 truncate">Root Access</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
            >
              <FiLogOut className="text-lg" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-between lg:justify-end">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <FiMenu size={24} />
          </button>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-500 hidden sm:block">Status: <span className="text-green-500">Live</span></span>
            <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                <FiUser className="text-indigo-600 text-sm" />
              </div>
              <span className="text-sm font-semibold text-gray-700">Super Admin</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === "add" ? (
                <motion.div
                  key="add"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">{editingId ? "Edit Survey" : "Add New Survey"}</h1>
                    <p className="text-gray-500 mt-2">Create and publish interactive survey tasks for users.</p>
                  </div>

                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
                        {/* Task Name */}
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <FiType className="text-indigo-500" /> Survey Title
                          </label>
                          <input
                            type="text"
                            value={taskData.title}
                            onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                            placeholder="e.g., Consumer Preferences Survey"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 transition-all bg-gray-50/50"
                          />
                        </div>

                        {/* Category Selection */}
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <FiGrid className="text-indigo-500" /> Select Category
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {AVAILABLE_INTERESTS.map((interest) => (
                              <button
                                key={interest}
                                onClick={() => setTaskData({ ...taskData, category: interest })}
                                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                                  taskData.category === interest
                                    ? "bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm"
                                    : "bg-white border-gray-100 text-gray-500 hover:border-gray-200"
                                }`}
                              >
                                {interest}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Questions Section */}
                        <div className="space-y-4 pt-4 border-t border-gray-100">
                          <div className="flex items-center justify-between">
                            <label className="text-sm font-bold text-gray-700 flex items-center gap-2 uppercase tracking-wider">
                              <FiEdit3 className="text-indigo-500" /> Survey Questions
                            </label>
                            <button
                              onClick={addQuestion}
                              className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:text-indigo-700 transition-colors"
                            >
                              <FiPlus /> ADD QUESTION
                            </button>
                          </div>

                          <div className="space-y-8">
                            {taskData.questions.map((question, qIndex) => (
                              <div key={qIndex} className="p-5 rounded-2xl bg-gray-50/50 border border-gray-200 relative group">
                                {taskData.questions.length > 1 && (
                                  <button
                                    onClick={() => removeQuestion(qIndex)}
                                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                                  >
                                    <FiX size={18} />
                                  </button>
                                )}
                                
                                <div className="space-y-4">
                                  <div>
                                    <p className="text-[10px] font-bold text-indigo-500 mb-1">QUESTION {qIndex + 1}</p>
                                    <input
                                      type="text"
                                      value={question.text}
                                      onChange={(e) => updateQuestionText(qIndex, e.target.value)}
                                      placeholder="Enter your question here..."
                                      className="w-full px-4 py-2 bg-white rounded-lg border border-gray-200 focus:outline-none focus:border-indigo-500 font-medium"
                                    />
                                  </div>

                                  <div className="grid grid-cols-2 gap-3">
                                    {question.options.map((option, oIndex) => (
                                      <div key={oIndex} className="space-y-1">
                                        <label className="text-[9px] font-bold text-gray-400 ml-1">OPTION {oIndex + 1}</label>
                                        <input
                                          type="text"
                                          value={option}
                                          onChange={(e) => updateOptionText(qIndex, oIndex, e.target.value)}
                                          placeholder={`Option ${oIndex + 1}`}
                                          className="w-full px-3 py-2 bg-white rounded-lg border border-gray-100 text-sm focus:outline-none focus:border-indigo-500"
                                        />
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Additional Settings */}
                      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Reward (Rs.)</label>
                          <input
                            type="number"
                            value={taskData.reward}
                            onChange={(e) => setTaskData({ ...taskData, reward: parseInt(e.target.value) })}
                            className="w-full px-4 py-2 rounded-lg border border-gray-100 bg-gray-50 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Estimated Duration</label>
                          <input
                            type="text"
                            value={taskData.duration}
                            onChange={(e) => setTaskData({ ...taskData, duration: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-gray-100 bg-gray-50 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Sidebar Info / Action */}
                    <div className="space-y-6">
                      <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-500/20">
                        <h3 className="font-bold text-lg mb-2">Publishing Info</h3>
                        <p className="text-indigo-100 text-sm mb-6">
                          Once published, this survey will be instantly visible to all users on their dashboard.
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handlePublish}
                          disabled={isPublishing}
                          className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
                        >
                          {isPublishing ? "Processing..." : editingId ? "Update Survey" : "Publish Survey"}
                        </motion.button>
                      </div>

                      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                          <FiLayout className="text-indigo-500" /> Preview
                        </h3>
                        <div className="border border-dashed border-gray-200 rounded-xl p-4">
                          <p className="text-xs text-gray-400 uppercase font-bold mb-1">{taskData.category}</p>
                          <h4 className="font-bold text-gray-800 line-clamp-1">{taskData.title || "Survey Title Preview"}</h4>
                          <p className="text-xs text-gray-500 mt-2 line-clamp-2">{taskData.questions.length} Question(s)</p>
                          <div className="mt-4 flex justify-between items-center">
                            <span className="text-green-600 font-bold text-sm">Rs.{taskData.reward}</span>
                            <span className="text-gray-400 text-[10px]">{taskData.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="manage"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Manage Surveys</h1>
                    <p className="text-gray-500 mt-2">View, edit, or remove your published surveys.</p>
                  </div>

                  {publishedSurveys.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-gray-200">
                      <FiList className="mx-auto text-4xl text-gray-300 mb-4" />
                      <p className="text-gray-500">No published surveys found.</p>
                      <button 
                        onClick={() => setActiveTab("add")}
                        className="mt-4 text-indigo-600 font-bold hover:underline"
                      >
                        Create your first survey
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {publishedSurveys.map((survey: any) => (
                        <div key={survey._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-all">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                              <FiPieChart />
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 font-bold uppercase">{survey.category}</p>
                              <h3 className="font-bold text-gray-800">{survey.title}</h3>
                              <p className="text-xs text-gray-500 mt-1">{survey.questions?.length || 0} Questions • Rs.{survey.reward}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => handleEdit(survey)}
                              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                            >
                              <FiEdit3 size={20} />
                            </button>
                            <button 
                              onClick={() => handleDelete(survey._id)}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            >
                              <FiX size={20} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Sidebar Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[45] lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default SuperAdminDashboard;

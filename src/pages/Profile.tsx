import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiMapPin, FiCalendar, FiEdit2, FiSave, FiArrowLeft, FiAward, FiBarChart2 } from "react-icons/fi";
import toast from 'react-hot-toast';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 9876543210",
    location: "Mumbai, India",
    joinDate: "January 2024",
    completedTasks: 42,
    totalEarnings: 2850,
    rating: 4.8
  });

  const [formData, setFormData] = useState(profile);

  const handleSave = () => {
    setProfile(formData);
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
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

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Cover Photo */}
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
          
          {/* Profile Header */}
          <div className="relative px-6 pb-6">
            <div className="flex flex-col items-center -mt-16 mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <FiUser className="text-white text-5xl" />
              </div>
              <h1 className="text-2xl font-bold mt-4">{profile.name}</h1>
              <p className="text-gray-500">Member since {profile.joinDate}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { icon: FiAward, label: "Tasks Completed", value: profile.completedTasks, color: "bg-blue-100 text-blue-600" },
                { icon: FiBarChart2, label: "Total Earnings", value: `₹${profile.totalEarnings}`, color: "bg-green-100 text-green-600" },
                { icon: FiUser, label: "Rating", value: `${profile.rating}/5.0`, color: "bg-yellow-100 text-yellow-600" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-4 text-center"
                >
                  <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <stat.icon className="text-xl" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Profile Details */}
            <div className="border-t pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center text-indigo-600 hover:text-indigo-700"
                  >
                    <FiEdit2 className="mr-1" /> Edit Profile
                  </button>
                ) : (
                  <button
                    onClick={handleSave}
                    className="flex items-center text-green-600 hover:text-green-700"
                  >
                    <FiSave className="mr-1" /> Save Changes
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                  <FiUser className="text-gray-400 text-xl" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Full Name</p>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border rounded-lg p-2 focus:outline-none focus:border-indigo-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-800">{profile.name}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                  <FiMail className="text-gray-400 text-xl" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Email Address</p>
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border rounded-lg p-2 focus:outline-none focus:border-indigo-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-800">{profile.email}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                  <FiPhone className="text-gray-400 text-xl" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Phone Number</p>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border rounded-lg p-2 focus:outline-none focus:border-indigo-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-800">{profile.phone}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                  <FiMapPin className="text-gray-400 text-xl" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Location</p>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-white border rounded-lg p-2 focus:outline-none focus:border-indigo-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-800">{profile.location}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                  <FiCalendar className="text-gray-400 text-xl" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Member Since</p>
                    <p className="font-medium text-gray-800">{profile.joinDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiAward,
  FiBarChart2,
  FiCalendar,
  FiEdit2,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSave,
  FiUser,
  FiTrash2,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "../api/client";
import { getProfile, updateProfile } from "../api/endpoints";
import { useAuth } from "../auth/useAuth";
import type { Profile as ProfileType } from "../types";
import AddInterest from "../components/AddInterest";


const formatCurrency = (value: number) => `Rs.${value.toLocaleString("en-IN")}`;

const Profile = () => {
  const navigate = useNavigate();
  const { user, updateSessionUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    avatarUrl: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setIsLoading(true);
        const nextProfile = await getProfile();
        setProfile(nextProfile);
        setFormData({
          name: nextProfile.name,
          email: nextProfile.email,
          phone: nextProfile.phone || "",
          location: nextProfile.location || "",
          avatarUrl: nextProfile.avatarUrl || "",
        });
      } catch (error) {
        toast.error(getApiErrorMessage(error));
      } finally {
        setIsLoading(false);
      }
    };

    void loadProfile();
  }, []);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const updatedProfile = await updateProfile(formData);
      setProfile(updatedProfile);
      updateSessionUser({
        name: updatedProfile.name,
        email: updatedProfile.email,
        balance: updatedProfile.balance,
        tasksCompleted: updatedProfile.tasksCompleted,
        totalEarned: updatedProfile.totalEarned,
        avatarUrl: updatedProfile.avatarUrl,
      });
      setIsEditing(false);
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const [userInterests, setUserInterests] = useState<string[]>([]);

  useEffect(() => {
    if (user?._id) {
      const stored = localStorage.getItem(`interests_${user._id}`);
      if (stored) {
        setUserInterests(JSON.parse(stored));
      }
    }
  }, [user?._id]);

  const handleInterestsChange = (interests: string[]) => {
    setUserInterests(interests);
    if (user?._id) {
      localStorage.setItem(`interests_${user._id}`, JSON.stringify(interests));
      toast.success("Interests updated!");
    }
  };

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-gray-600">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <motion.button
            whileHover={{ x: -12}}
            transition={{ ease: "easeInOut", duration: 0.3 }}
            onClick={() => navigate("/dashboard")}
            className="flex items-center text-gray-600 mb-4 hover:text-indigo-600 transition"
          >
            <FiArrowLeft className="mr-2" /> Back to Dashboard
          </motion.button>
        </motion.div>
    
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

          <div className="relative px-6 pb-6">
            <div className="flex flex-col items-center -mt-16 mb-6">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                  {formData.avatarUrl ? (
                    <img src={formData.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                  ) : (
                    <FiUser className="text-white text-5xl" />
                  )}
                </div>
                {isEditing && (
                  <label className="absolute bottom-0 right-0 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-indigo-700 transition shadow-lg">
                    <FiEdit2 className="text-white text-sm" />
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setFormData({ ...formData, avatarUrl: reader.result as string });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                )}
                {isEditing && formData.avatarUrl && (
                  <button
                    onClick={() => setFormData({ ...formData, avatarUrl: "" })}
                    className="absolute top-0 right-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-red-600 transition shadow-lg"
                    title="Remove Image"
                  >
                    <FiTrash2 className="text-white text-xs" />
                  </button>
                )}
              </div>
              <h1 className="text-2xl font-bold mt-4">{profile.name}</h1>
              <p className="text-gray-500">Member since {new Date(profile.joinDate).toLocaleDateString()}</p>
              {isEditing && (
                <div className="mt-4 w-full max-w-sm text-center">
                  <p className="text-xs text-gray-400 mb-2">Or choose a high-quality preset</p>
                  <div className="flex justify-center space-x-3 mb-4">
                    {[
                      "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
                      "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
                      "https://api.dicebear.com/7.x/avataaars/svg?seed=Buddy",
                      "https://api.dicebear.com/7.x/avataaars/svg?seed=Coco",
                    ].map((url) => (
                      <button
                        key={url}
                        onClick={() => setFormData({ ...formData, avatarUrl: url })}
                        className={`w-10 h-10 rounded-full border-2 transition overflow-hidden ${formData.avatarUrl === url ? "border-indigo-600 scale-110" : "border-transparent hover:border-gray-300"
                          }`}
                      >
                        <img src={url} alt="Preset" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { icon: FiAward, label: "Tasks Completed", value: profile.tasksCompleted, color: "bg-blue-100 text-blue-600" },
                { icon: FiBarChart2, label: "Total Earnings", value: formatCurrency(profile.totalEarned), color: "bg-green-100 text-green-600" },
                { icon: FiUser, label: "Rating", value: `${profile.rating}/5`, color: "bg-yellow-100 text-yellow-600" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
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
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Interests</h2>
              <AddInterest 
                selectedInterests={userInterests} 
                onInterestsChange={handleInterestsChange} 
              />
            </div>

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
                    disabled={isSaving}
                    className="flex items-center text-green-600 hover:text-green-700 disabled:opacity-70"
                  >
                    <FiSave className="mr-1" /> {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {[
                  { icon: FiUser, label: "Full Name", key: "name", type: "text" },
                  { icon: FiMail, label: "Email Address", key: "email", type: "email" },
                  { icon: FiPhone, label: "Phone Number", key: "phone", type: "tel" },
                  { icon: FiMapPin, label: "Location", key: "location", type: "text" },
                ].map((field) => (
                  <div key={field.key} className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3 sm:space-x-0">
                      <field.icon className="text-gray-400 text-xl" />
                      <p className="text-sm text-gray-500 sm:hidden">{field.label}</p>
                    </div>
                    <div className="flex-1">
                      <p className="hidden sm:block text-sm text-gray-500">{field.label}</p>
                      {isEditing ? (
                        <input
                          type={field.type}
                          value={formData[field.key as keyof typeof formData]}
                          onChange={(event) => setFormData({ ...formData, [field.key]: event.target.value })}
                          className="w-full bg-white border rounded-lg p-2 focus:outline-none focus:border-indigo-500"
                        />
                      ) : (
                        <p className="font-medium text-gray-800">
                          {profile[field.key as keyof Pick<ProfileType, "name" | "email" | "phone" | "location">] || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3 sm:space-x-0">
                    <FiCalendar className="text-gray-400 text-xl" />
                    <p className="text-sm text-gray-500 sm:hidden">Member Since</p>
                  </div>
                  <div className="flex-1">
                    <p className="hidden sm:block text-sm text-gray-500">Member Since</p>
                    <p className="font-medium text-gray-800">{new Date(profile.joinDate).toLocaleDateString()}</p>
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

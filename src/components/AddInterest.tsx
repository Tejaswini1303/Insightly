import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiX, FiCheck } from "react-icons/fi";

const AVAILABLE_INTERESTS = [
  "Food",
  "Traveling",
  "Clothing",
  "Music",
  "Cosmetic",
  "Movies",
];

interface AddInterestProps {
  selectedInterests: string[];
  onInterestsChange: (interests: string[]) => void;
}

const AddInterest = ({ selectedInterests, onInterestsChange }: AddInterestProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleInterest = (interest: string) => {
    const nextInterests = selectedInterests.includes(interest)
      ? selectedInterests.filter((i) => i !== interest)
      : [...selectedInterests, interest];
    onInterestsChange(nextInterests);
  };

  const removeInterest = (interest: string) => {
    onInterestsChange(selectedInterests.filter((i) => i !== interest));
  };

  return (
    <div className="w-full max-w-md flex flex-col gap-6">
      {/* Selected Interests Display (Tags) */}
      <div className="flex flex-wrap gap-2 min-h-[40px] items-center">
        <AnimatePresence mode="popLayout">
          {selectedInterests.length === 0 && !isMenuOpen && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-400 text-sm italic"
            >
              No interests added yet...
            </motion.p>
          )}
          {selectedInterests.map((interest) => (
            <motion.span
              key={interest}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              layout
              className="flex items-center gap-1 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-full text-sm font-medium shadow-sm"
            >
              {interest}
              <button
                onClick={() => removeInterest(interest)}
                className="hover:text-indigo-800 transition-colors cursor-pointer"
              >
                <FiX size={14} />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative">
        {/* Main Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 cursor-pointer ${
            isMenuOpen
              ? "bg-gray-100 text-gray-700 border border-gray-200 shadow-inner"
              : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-100"
          }`}
        >
          <motion.div
            animate={{ rotate: isMenuOpen ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <FiPlus size={20} />
          </motion.div>
          {isMenuOpen ? "Close Menu" : "Add Interest"}
        </motion.button>

        {/* Selection Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 right-0 mt-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-3">
                {AVAILABLE_INTERESTS.map((interest) => {
                  const isSelected = selectedInterests.includes(interest);
                  return (
                    <motion.button
                      key={interest}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleInterest(interest)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100"
                      }`}
                    >
                      {interest}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                          <FiCheck size={16} />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AddInterest;

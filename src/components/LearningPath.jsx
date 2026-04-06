import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, CheckCircle2, Circle, Clock, Award,
  Sparkles, ChevronRight, Play, ExternalLink, Star
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { generateLearningPath } from '../services/aiCoach';

const typeColors = {
  essential: { bg: 'amber', label: 'Essential' },
  skill: { bg: 'cyan', label: 'Skill Building' },
  business: { bg: 'emerald', label: 'Business' },
  marketing: { bg: 'violet', label: 'Marketing' },
  'soft-skill': { bg: 'pink', label: 'Soft Skills' },
  tech: { bg: 'blue', label: 'Technology' },
  leadership: { bg: 'orange', label: 'Leadership' },
  expansion: { bg: 'indigo', label: 'Expansion' }
};

const LearningPath = () => {
  const { userProfile } = useAuth();
  const [modules, setModules] = useState([]);
  const [completedModules, setCompletedModules] = useState(new Set());
  const [expandedModule, setExpandedModule] = useState(null);

  useEffect(() => {
    if (userProfile?.preferredSkill && userProfile?.experienceLevel) {
      const path = generateLearningPath(userProfile.preferredSkill, userProfile.experienceLevel);
      setModules(path);
    }
  }, [userProfile]);

  const toggleModuleComplete = (index) => {
    setCompletedModules(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const completionPercentage = modules.length > 0 
    ? Math.round((completedModules.size / modules.length) * 100) 
    : 0;

  // Suggest YouTube search queries based on skill
  const getYouTubeSearchQuery = (moduleTitle, skill) => {
    return `${moduleTitle} ${skill} tutorial Hindi`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5"
    >
      {/* Header */}
      <div className="p-5 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white flex items-center gap-2">
                AI Learning Path
                <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs font-medium rounded-full">
                  <Sparkles className="w-3 h-3 inline mr-1" />
                  Personalized
                </span>
              </h3>
              <p className="text-sm text-zinc-500 capitalize">
                {userProfile?.preferredSkill} • {userProfile?.experienceLevel} Level
              </p>
            </div>
          </div>
        </div>

        {/* Progress Circle */}
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className="text-zinc-800"
              />
              <motion.circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ strokeDasharray: '0 176' }}
                animate={{ strokeDasharray: `${(completionPercentage / 100) * 176} 176` }}
                transition={{ duration: 0.5 }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-white">{completionPercentage}%</span>
            </div>
          </div>
          <div>
            <p className="text-white font-medium">{completedModules.size} of {modules.length} modules</p>
            <p className="text-sm text-zinc-500">completed</p>
          </div>
          {completionPercentage === 100 && (
            <div className="ml-auto flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-full">
              <Award className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Path Complete!</span>
            </div>
          )}
        </div>
      </div>

      {/* Modules List */}
      <div className="p-5 space-y-3">
        {modules.map((module, index) => {
          const isCompleted = completedModules.has(index);
          const isExpanded = expandedModule === index;
          const typeConfig = typeColors[module.type] || typeColors.skill;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl border transition-all ${
                isCompleted 
                  ? 'bg-emerald-500/5 border-emerald-500/20' 
                  : 'bg-zinc-800/50 border-zinc-700/50 hover:border-cyan-500/30'
              }`}
            >
              {/* Module Header */}
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setExpandedModule(isExpanded ? null : index)}
              >
                <div className="flex items-center gap-3">
                  {/* Step Number / Checkbox */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleModuleComplete(index);
                    }}
                    className="flex-shrink-0"
                  >
                    {isCompleted ? (
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-zinc-700 rounded-full flex items-center justify-center text-zinc-400 text-sm font-medium hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                        {index + 1}
                      </div>
                    )}
                  </button>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium ${isCompleted ? 'text-emerald-400 line-through' : 'text-white'}`}>
                      {module.title}
                    </h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`px-2 py-0.5 bg-${typeConfig.bg}-500/10 text-${typeConfig.bg}-400 text-xs font-medium rounded`}>
                        {typeConfig.label}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-zinc-500">
                        <Clock className="w-3 h-3" />
                        {module.duration}
                      </span>
                    </div>
                  </div>

                  {/* Expand Arrow */}
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronRight className="w-5 h-5 text-zinc-600" />
                  </motion.div>
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 border-t border-zinc-800 mt-2 pt-4">
                      <p className="text-sm text-zinc-400 mb-4">
                        Learn {module.title.toLowerCase()} to improve your {userProfile?.preferredSkill} services and increase your earnings.
                      </p>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(getYouTubeSearchQuery(module.title, userProfile?.preferredSkill))}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm hover:bg-red-500/20 transition-colors"
                        >
                          <Play className="w-4 h-4" />
                          YouTube Tutorials
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href={`https://www.google.com/search?q=${encodeURIComponent(`${module.title} ${userProfile?.preferredSkill} guide`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 bg-blue-500/10 text-blue-400 rounded-lg text-sm hover:bg-blue-500/20 transition-colors"
                        >
                          <BookOpen className="w-4 h-4" />
                          Read Articles
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      {/* Mark Complete Button */}
                      {!isCompleted && (
                        <button
                          onClick={() => toggleModuleComplete(index)}
                          className="mt-4 w-full flex items-center justify-center gap-2 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg text-sm font-medium hover:bg-cyan-500/20 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Mark as Completed
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Encouragement Footer */}
      <div className="px-5 pb-5">
        <div className="p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20">
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-amber-400" />
            <p className="text-sm text-cyan-300">
              {completionPercentage < 50 
                ? "Keep learning! Each module brings you closer to earning more."
                : completionPercentage < 100
                ? "Great progress! You're almost there. Complete your learning path!"
                : "🎉 Congratulations! You've completed your learning path. Time to earn more!"}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LearningPath;

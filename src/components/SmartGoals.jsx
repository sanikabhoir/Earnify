import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target, CheckCircle2, Circle, ChevronRight, Sparkles,
  Trophy, Lightbulb, BookOpen, IndianRupee, Users, Rocket
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { generateSmartGoals } from '../services/aiCoach';
import { getWeeklyProgress } from '../firebase';

const iconMap = {
  milestone: Trophy,
  income: IndianRupee,
  growth: Rocket,
  learning: BookOpen
};

const SmartGoals = () => {
  const { userProfile } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedGoal, setExpandedGoal] = useState(null);
  const [completedGoals, setCompletedGoals] = useState(new Set());

  const loadGoals = useCallback(async () => {
    if (!userProfile?.id) return;
    
    setLoading(true);
    try {
      const progressData = await getWeeklyProgress(userProfile.id, 12);
      const smartGoals = generateSmartGoals(userProfile, progressData);
      setGoals(smartGoals);
    } catch (error) {
      console.error('Error loading goals:', error);
    }
    setLoading(false);
  }, [userProfile]);

  useEffect(() => {
    loadGoals();
  }, [loadGoals]);

  const toggleGoalComplete = (goalId) => {
    setCompletedGoals(prev => {
      const newSet = new Set(prev);
      if (newSet.has(goalId)) {
        newSet.delete(goalId);
      } else {
        newSet.add(goalId);
      }
      return newSet;
    });
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high':
        return <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs font-medium rounded-full">Priority</span>;
      case 'medium':
        return <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs font-medium rounded-full">Important</span>;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card p-5"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Target className="w-5 h-5 text-violet-400" />
            </motion.div>
          </div>
          <div>
            <h3 className="font-semibold text-white">Smart Goals</h3>
            <p className="text-sm text-zinc-500">Generating AI-powered goals...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card border-violet-500/20 bg-gradient-to-br from-violet-500/5 to-purple-500/5"
    >
      {/* Header */}
      <div className="p-5 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white flex items-center gap-2">
                Smart Goals
                <span className="px-2 py-0.5 bg-violet-500/20 text-violet-400 text-xs font-medium rounded-full">
                  <Sparkles className="w-3 h-3 inline mr-1" />
                  AI Generated
                </span>
              </h3>
              <p className="text-sm text-zinc-500">Personalized for your journey</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{completedGoals.size}/{goals.length}</p>
            <p className="text-xs text-zinc-500">Completed</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(completedGoals.size / goals.length) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-violet-500 to-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Goals List */}
      <div className="p-5 space-y-3">
        {goals.map((goal, index) => {
          const IconComponent = iconMap[goal.type] || Target;
          const isCompleted = completedGoals.has(goal.id);
          const isExpanded = expandedGoal === goal.id;

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl border transition-all ${
                isCompleted 
                  ? 'bg-emerald-500/5 border-emerald-500/20' 
                  : 'bg-zinc-800/50 border-zinc-700/50 hover:border-violet-500/30'
              }`}
            >
              {/* Goal Header */}
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setExpandedGoal(isExpanded ? null : goal.id)}
              >
                <div className="flex items-start gap-3">
                  {/* Checkbox */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleGoalComplete(goal.id);
                    }}
                    className="mt-0.5 flex-shrink-0"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-600 hover:text-violet-400 transition-colors" />
                    )}
                  </button>

                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isCompleted ? 'bg-emerald-500/10' : 'bg-violet-500/10'
                  }`}>
                    <IconComponent className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-violet-400'}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-medium ${isCompleted ? 'text-emerald-400 line-through' : 'text-white'}`}>
                        {goal.title}
                      </h4>
                      {!isCompleted && getPriorityBadge(goal.priority)}
                    </div>
                    <p className="text-sm text-zinc-500">{goal.timeframe}</p>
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
                    <div className="px-4 pb-4 pt-0 border-t border-zinc-800 mt-2">
                      {/* Progress (if applicable) */}
                      {goal.current !== undefined && (
                        <div className="mt-3 mb-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-zinc-500">Progress</span>
                            <span className="text-white">
                              {goal.unit === '₹' ? `₹${goal.current.toLocaleString()}` : goal.current} / 
                              {goal.unit === '₹' ? ` ₹${goal.target.toLocaleString()}` : ` ${goal.target}`}
                            </span>
                          </div>
                          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                              className="h-full bg-gradient-to-r from-violet-500 to-purple-500"
                            />
                          </div>
                        </div>
                      )}

                      {/* Tips */}
                      <div>
                        <h5 className="text-sm font-medium text-zinc-400 mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-amber-400" />
                          How to achieve this
                        </h5>
                        <ul className="space-y-2">
                          {goal.tips.map((tip, tipIndex) => (
                            <li key={tipIndex} className="flex items-start gap-2 text-sm text-zinc-300">
                              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Motivational Footer */}
      <div className="px-5 pb-5">
        <div className="p-4 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-xl border border-violet-500/20">
          <p className="text-sm text-violet-300 text-center">
            💪 Complete these goals to unlock your earning potential!
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default SmartGoals;

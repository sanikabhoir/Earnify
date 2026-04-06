import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot, Sparkles, TrendingUp, Lightbulb, MapPin, Play,
  Star, Trophy, Zap, Rocket, ChevronRight, X, MessageCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getPersonalizedRecommendations, getCoachMessage, analyzeProgress } from '../services/aiCoach';
import { getWeeklyProgress } from '../firebase';

const iconMap = {
  TrendingUp,
  Lightbulb,
  MapPin,
  Play,
  Star,
  Trophy,
  Zap,
  Rocket
};

const AICoach = ({ onActionClick }) => {
  const { userProfile } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [coachMessage, setCoachMessage] = useState('');
  const [progressAnalysis, setProgressAnalysis] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAIData = async () => {
      if (!userProfile?.id) return;
      
      setLoading(true);
      try {
        // Fetch progress data
        const progressData = await getWeeklyProgress(userProfile.id, 12);
        
        // Get personalized recommendations
        const recs = getPersonalizedRecommendations(userProfile, progressData);
        setRecommendations(recs);
        
        // Get coach message
        const message = getCoachMessage('greeting', userProfile.displayName);
        setCoachMessage(message);
        
        // Analyze progress
        const analysis = analyzeProgress(progressData);
        setProgressAnalysis(analysis);
      } catch (error) {
        console.error('Error loading AI data:', error);
      }
      setLoading(false);
    };
    
    loadAIData();
  }, [userProfile]);

  const getIconComponent = (iconName) => {
    return iconMap[iconName] || Sparkles;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'amber';
      case 'medium': return 'cyan';
      case 'low': return 'zinc';
      default: return 'zinc';
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-5 border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Bot className="w-6 h-6 text-amber-400" />
            </motion.div>
          </div>
          <div>
            <h3 className="font-semibold text-white">AI Coach</h3>
            <p className="text-sm text-zinc-500">Analyzing your profile...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5 overflow-hidden"
    >
      {/* Header */}
      <div 
        className="p-5 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-white">AI Coach</h3>
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs font-medium rounded-full">
                <Sparkles className="w-3 h-3 inline mr-1" />
                Powered by AI
              </span>
            </div>
            <p className="text-amber-100/80 text-sm">{coachMessage}</p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="w-5 h-5 text-zinc-500" />
          </motion.div>
        </div>

        {/* Progress Analysis Badge */}
        {progressAnalysis && (
          <div className={`mt-4 flex items-center gap-2 px-3 py-2 rounded-lg ${
            progressAnalysis.trend === 'up' ? 'bg-emerald-500/10' :
            progressAnalysis.trend === 'down' ? 'bg-red-500/10' :
            'bg-zinc-500/10'
          }`}>
            {progressAnalysis.trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-400" />}
            {progressAnalysis.trend === 'down' && <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />}
            {progressAnalysis.trend === 'stable' && <Star className="w-4 h-4 text-zinc-400" />}
            <span className={`text-sm ${
              progressAnalysis.trend === 'up' ? 'text-emerald-400' :
              progressAnalysis.trend === 'down' ? 'text-red-400' :
              'text-zinc-400'
            }`}>
              {progressAnalysis.message}
            </span>
          </div>
        )}
      </div>

      {/* Expanded Recommendations */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-zinc-800"
          >
            <div className="p-5 space-y-3">
              <h4 className="text-sm font-medium text-zinc-400 mb-3">
                Personalized Recommendations
              </h4>
              
              {recommendations.map((rec, index) => {
                const IconComponent = getIconComponent(rec.icon);
                const color = getPriorityColor(rec.priority);
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 bg-zinc-800/50 border border-${color}-500/20 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer group`}
                    onClick={() => onActionClick?.(rec)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 bg-${color}-500/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className={`w-5 h-5 text-${color}-400`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h5 className="font-medium text-white">{rec.title}</h5>
                          {rec.priority === 'high' && (
                            <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded">
                              Priority
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-zinc-400">{rec.message}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                    </div>
                  </motion.div>
                );
              })}

              {/* Quick Tips */}
              {progressAnalysis?.recommendations && (
                <div className="mt-4 pt-4 border-t border-zinc-800">
                  <h4 className="text-sm font-medium text-zinc-400 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    Quick Tips
                  </h4>
                  <ul className="space-y-2">
                    {progressAnalysis.recommendations.map((tip, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-zinc-300">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AICoach;

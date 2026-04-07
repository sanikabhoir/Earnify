import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp, Users, BookOpen, Target, Calendar,
  ChevronRight, Trophy, Award, ArrowRight, Wallet,
  Lightbulb, Rocket, CheckCircle2, Sparkles, Brain
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getWeeklyProgress, getTotalUserCount } from '../../firebase';
import Navbar from '../../components/common/Navbar';
import MilestoneTracker from '../../components/dashboard/MilestoneTracker';
import GettingStartedGuide from '../../components/dashboard/GettingStartedGuide';
// AI-Powered Components
import AICoach from '../../components/AICoach';
import IncomePrediction from '../../components/IncomePrediction';
import SmartGoals from '../../components/SmartGoals';
import LearningPath from '../../components/LearningPath';
import MarketDemand from '../../components/MarketDemand';

const motivationalQuotes = [
  { quote: "Every expert was once a beginner.", author: "Earnify" },
  { quote: "Small daily earnings build big dreams.", author: "Earnify" },
  { quote: "Your skill can change your family's future.", author: "Earnify" },
  { quote: "The journey of ₹1 lakh starts with ₹100.", author: "Earnify" },
  { quote: "Today's effort is tomorrow's success story.", author: "Earnify" },
];

const Dashboard = () => {
  const { userProfile, milestones, badges } = useAuth();
  useLanguage(); // Hook for language context
  const [weeklyData, setWeeklyData] = useState([]);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [communityCount, setCommunityCount] = useState(500);
  const [dailyQuote] = useState(() => 
    motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
  );

  useEffect(() => {
    const fetchData = async () => {
      if (userProfile?.id) {
        const progress = await getWeeklyProgress(userProfile.id, 4);
        setWeeklyData(progress);
        const total = progress.reduce((sum, week) => sum + (week.earnings || 0), 0);
        setTotalEarnings(total);
      }
      try {
        const count = await getTotalUserCount();
        setCommunityCount(count || 500);
      } catch {
        setCommunityCount(500);
      }
    };
    fetchData();
  }, [userProfile]);

  const quickActions = [
    { icon: Target, label: 'Log Earnings', path: '/progress', color: 'emerald' },
    { icon: TrendingUp, label: 'View Plan', path: '/earning-plan', color: 'amber' },
    { icon: Users, label: 'Find Mentor', path: '/mentorship', color: 'violet' },
    { icon: BookOpen, label: 'Resources', path: '/resources', color: 'cyan' },
  ];

  const thisWeekEarnings = weeklyData[0]?.earnings || 0;
  const lastWeekEarnings = weeklyData[1]?.earnings || 0;
  const growthPercent = lastWeekEarnings > 0
    ? Math.round(((thisWeekEarnings - lastWeekEarnings) / lastWeekEarnings) * 100)
    : 0;

  return (
    <div className="page-container">
      <Navbar />

      <main className="page-content">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1 className="page-title">
            Welcome back, <span className="text-brand">{userProfile?.displayName || 'User'}</span>
          </h1>
          <p className="page-description">
            Here is your earning journey overview
          </p>
        </motion.div>

        {/* Getting Started Guide */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-6"
        >
          <GettingStartedGuide />
        </motion.div>

        {/* Quote Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-brand p-5 mb-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-5 h-5 text-zinc-900" />
            </div>
            <div>
              <p className="text-white text-lg leading-relaxed">"{dailyQuote.quote}"</p>
              <p className="text-amber-400 text-sm mt-2">— {dailyQuote.author}</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <p className="stat-label">This Week</p>
            <p className="stat-value">₹{thisWeekEarnings.toLocaleString()}</p>
            {growthPercent !== 0 && (
              <p className={`text-sm mt-1 ${growthPercent > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {growthPercent > 0 ? '+' : ''}{growthPercent}% vs last week
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <Wallet className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <p className="stat-label">Total Earned</p>
            <p className="stat-value">₹{totalEarnings.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center">
                <Trophy className="w-5 h-5 text-violet-400" />
              </div>
            </div>
            <p className="stat-label">Milestones</p>
            <p className="stat-value">{milestones.length}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <p className="stat-label">Badges</p>
            <p className="stat-value">{badges.length}</p>
          </motion.div>
        </div>

        {/* Community Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card p-5 mb-6 border-violet-500/20 bg-violet-500/5"
        >
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-5 h-5 text-violet-400" />
            <h3 className="font-semibold text-white">Community Impact</h3>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-white">{communityCount.toLocaleString()}+</p>
              <p className="text-sm text-zinc-500">Earners</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">₹{((communityCount * 8500) / 100000).toFixed(1)}L+</p>
              <p className="text-sm text-zinc-500">Total Earned</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">5</p>
              <p className="text-sm text-zinc-500">Skills</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-5"
          >
            <h2 className="section-title mb-4 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-amber-400" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.path}
                  className="p-4 bg-zinc-800/50 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-800 transition-all group"
                >
                  <div className={`w-10 h-10 bg-${action.color}-500/10 rounded-xl flex items-center justify-center mb-3`}>
                    <action.icon className={`w-5 h-5 text-${action.color}-400`} />
                  </div>
                  <p className="text-sm font-medium text-white">{action.label}</p>
                  <ChevronRight className="w-4 h-4 text-zinc-600 mt-2 group-hover:text-zinc-400 transition-colors" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Daily Goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="card p-5"
          >
            <h2 className="section-title mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-400" />
              Today&apos;s Goals
            </h2>
            <div className="space-y-3">
              {[
                { text: 'Tell 3 new people about your service', done: false },
                { text: 'Log today earnings', done: false },
                { text: 'Learn one tip from Resources', done: false },
              ].map((goal, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    goal.done 
                      ? 'bg-emerald-500 border-emerald-500' 
                      : 'border-zinc-600 hover:border-emerald-500'
                  }`}>
                    {goal.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <p className={`text-sm ${goal.done ? 'text-zinc-500 line-through' : 'text-zinc-300'}`}>
                    {goal.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-zinc-600 text-xs mt-4 text-center">
              Small daily actions lead to big results 🎯
            </p>
          </motion.div>
        </div>

        {/* AI-Powered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI-Powered Insights</h2>
              <p className="text-sm text-zinc-500">Personalized recommendations powered by ML</p>
            </div>
          </div>
        </motion.div>

        {/* AI Coach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52 }}
          className="mb-6"
        >
          <AICoach />
        </motion.div>

        {/* AI Features Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Income Prediction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.54 }}
          >
            <IncomePrediction />
          </motion.div>

          {/* Smart Goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56 }}
          >
            <SmartGoals />
          </motion.div>
        </div>

        {/* Learning Path & Market Demand */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58 }}
          >
            <LearningPath />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <MarketDemand />
          </motion.div>
        </div>

        {/* Milestone Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62 }}
          className="mb-6"
        >
          <MilestoneTracker />
        </motion.div>

        {/* Badges */}
        {badges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.64 }}
            className="card p-5 mb-6"
          >
            <h2 className="section-title mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Your Badges
            </h2>
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, index) => (
                <span key={index} className="badge-brand">
                  <Award className="w-3 h-3" />
                  {badge.type?.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Share Story CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.66 }}
          className="card p-6 text-center border-emerald-500/20 bg-emerald-500/5"
        >
          <h3 className="text-xl font-semibold text-white mb-2">
            Have a win to share? 🎉
          </h3>
          <p className="text-zinc-400 text-sm mb-4">
            Your story can inspire others starting their journey
          </p>
          <Link to="/community" className="btn-primary inline-flex items-center gap-2">
            Share Your Story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;

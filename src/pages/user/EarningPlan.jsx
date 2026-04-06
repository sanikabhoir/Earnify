import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Briefcase, TrendingUp, Clock, Zap,
  Calculator, ChevronRight, Sparkles, Star
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { skillsDatabase, experienceMultipliers } from '../../data/skillsData';
import { formatCurrency } from '../../utils/helpers';
import Navbar from '../../components/common/Navbar';
import IncomeCard from '../../components/IncomeCard';

const EarningPlan = () => {
  const { userProfile } = useAuth();
  const [hoursPerDay, setHoursPerDay] = useState(4);

  // Get skill data based on user's profile
  const skillData = skillsDatabase[userProfile?.preferredSkill] || skillsDatabase.cooking;
  const expData = experienceMultipliers[userProfile?.experienceLevel] || experienceMultipliers.intermediate;
  const multiplier = expData.pricing || 1;

  // Apply multiplier to income paths
  const incomePaths = skillData.incomePaths.map(path => ({
    ...path,
    dailyEarning: {
      min: Math.round(path.dailyEarning.min * multiplier),
      max: Math.round(path.dailyEarning.max * multiplier),
    },
    monthlyEarning: {
      min: Math.round(path.monthlyEarning.min * multiplier),
      max: Math.round(path.monthlyEarning.max * multiplier),
    },
  }));

  // Calculate stats
  const totalPaths = incomePaths.length;
  const minDailyEarning = Math.min(...incomePaths.map(p => p.dailyEarning.min));
  const maxDailyEarning = Math.max(...incomePaths.map(p => p.dailyEarning.max));
  const maxMonthlyPotential = Math.max(...incomePaths.map(p => p.monthlyEarning.max));
  const avgFeasibility = Math.round(
    incomePaths.reduce((acc, p) => acc + p.feasibility, 0) / totalPaths
  );

  // Earning Simulator
  const avgHourlyRate = Math.round((minDailyEarning + maxDailyEarning) / 2 / 8);
  const simulatedDaily = avgHourlyRate * hoursPerDay;
  const simulatedMonthly = simulatedDaily * 26;

  return (
    <div className="page-container">
      <Navbar />

      <main className="page-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <span className="badge-brand mb-4 inline-flex">
            <Sparkles className="w-3.5 h-3.5" />
            Your Personalized Plan
          </span>
          <h1 className="page-title">
            Your Earning Opportunities
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
            <span className="badge bg-zinc-800 text-zinc-300 border border-zinc-700">
              <Briefcase className="w-3.5 h-3.5 text-amber-400" />
              {skillData.name}
            </span>
            <span className="badge bg-zinc-800 text-zinc-300 border border-zinc-700">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              {userProfile?.city || 'Mumbai'}
            </span>
            <span className="badge bg-zinc-800 text-zinc-300 border border-zinc-700">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              {userProfile?.experienceLevel || 'intermediate'}
            </span>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="stat-card border-emerald-500/20"
          >
            <p className="stat-label flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" /> Daily Range
            </p>
            <p className="stat-value mt-2">
              {formatCurrency(minDailyEarning)} - {formatCurrency(maxDailyEarning)}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="stat-card border-cyan-500/20"
          >
            <p className="stat-label flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" /> Max Monthly
            </p>
            <p className="stat-value mt-2">{formatCurrency(maxMonthlyPotential)}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="stat-card"
          >
            <p className="stat-label flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Feasibility
            </p>
            <p className="stat-value mt-2">{avgFeasibility}%</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="stat-card"
          >
            <p className="stat-label flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-violet-400" /> Paths Found
            </p>
            <p className="stat-value mt-2">{totalPaths}</p>
          </motion.div>
        </div>

        {/* Earning Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card p-6 mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="section-title">Earning Simulator</h2>
              <p className="text-zinc-500 text-sm">See how much you can earn based on your time</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-4">
                Hours you can work per day
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-full cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-xs text-zinc-600 mt-2">
                <span>1 hr</span>
                <span>5 hrs</span>
                <span>10 hrs</span>
              </div>
              <div className="mt-4 bg-zinc-800/50 rounded-xl p-4 border border-zinc-700">
                <span className="text-zinc-400">Selected:</span>
                <span className="text-3xl font-bold text-amber-400 ml-3">{hoursPerDay} hrs/day</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="card p-5 border-emerald-500/20">
                <p className="text-emerald-400 text-sm font-medium mb-2">Daily Income</p>
                <p className="text-2xl font-bold text-white">₹{simulatedDaily.toLocaleString()}</p>
                <p className="text-emerald-500/70 text-sm mt-1">@ ₹{avgHourlyRate}/hour</p>
              </div>
              <div className="card p-5 border-cyan-500/20">
                <p className="text-cyan-400 text-sm font-medium mb-2">Monthly Income</p>
                <p className="text-2xl font-bold text-white">₹{simulatedMonthly.toLocaleString()}</p>
                <p className="text-cyan-500/70 text-sm mt-1">26 working days</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Income Paths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 font-bold text-lg">
              {totalPaths}
            </div>
            <div>
              <h2 className="section-title">Income Paths Available</h2>
              <p className="text-zinc-500 text-sm">Click on any path to see the action plan</p>
            </div>
          </div>

          <div className="grid gap-6">
            {incomePaths.map((path, index) => (
              <IncomeCard key={path.id} path={path} index={index} />
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default EarningPlan;

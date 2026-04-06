import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, Clock, Calendar, Target, Sparkles,
  ChevronUp, ChevronDown, IndianRupee, Info
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { predictIncome } from '../services/aiCoach';

const IncomePrediction = () => {
  const { userProfile } = useAuth();
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [showDetails, setShowDetails] = useState(false);

  const prediction = useMemo(() => {
    if (!userProfile) return null;
    return predictIncome(userProfile, hoursPerDay, daysPerWeek);
  }, [userProfile, hoursPerDay, daysPerWeek]);

  if (!prediction) return null;

  const confidenceColor = prediction.confidence >= 80 ? 'emerald' : 
                          prediction.confidence >= 60 ? 'amber' : 'red';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5"
    >
      {/* Header */}
      <div className="p-5 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">AI Income Predictor</h3>
              <p className="text-xs text-zinc-500">Powered by ML Analysis</p>
            </div>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 bg-${confidenceColor}-500/10 rounded-full`}>
            <Sparkles className={`w-4 h-4 text-${confidenceColor}-400`} />
            <span className={`text-sm font-medium text-${confidenceColor}-400`}>
              {prediction.confidence}% Confidence
            </span>
          </div>
        </div>

        {/* Input Sliders */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex items-center justify-between text-sm text-zinc-400 mb-2">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Hours/Day
              </span>
              <span className="text-white font-medium">{hoursPerDay} hrs</span>
            </label>
            <input
              type="range"
              min="1"
              max="12"
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="w-full h-2 bg-zinc-700 rounded-full cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>1</span>
              <span>6</span>
              <span>12</span>
            </div>
          </div>

          <div>
            <label className="flex items-center justify-between text-sm text-zinc-400 mb-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Days/Week
              </span>
              <span className="text-white font-medium">{daysPerWeek} days</span>
            </label>
            <input
              type="range"
              min="1"
              max="7"
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="w-full h-2 bg-zinc-700 rounded-full cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-xs text-zinc-600 mt-1">
              <span>1</span>
              <span>4</span>
              <span>7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Predictions */}
      <div className="p-5">
        <div className="grid grid-cols-3 gap-4 mb-4">
          {/* Daily */}
          <div className="text-center p-4 bg-zinc-800/50 rounded-xl">
            <p className="text-zinc-500 text-xs mb-1">Daily</p>
            <p className="text-xl font-bold text-white">
              ₹{prediction.daily.expected.toLocaleString()}
            </p>
            <p className="text-xs text-zinc-600">
              ₹{prediction.daily.low.toLocaleString()} - ₹{prediction.daily.high.toLocaleString()}
            </p>
          </div>

          {/* Weekly */}
          <div className="text-center p-4 bg-zinc-800/50 rounded-xl border border-emerald-500/20">
            <p className="text-emerald-400 text-xs mb-1">Weekly</p>
            <p className="text-xl font-bold text-emerald-400">
              ₹{prediction.weekly.expected.toLocaleString()}
            </p>
            <p className="text-xs text-zinc-600">
              ₹{prediction.weekly.low.toLocaleString()} - ₹{prediction.weekly.high.toLocaleString()}
            </p>
          </div>

          {/* Monthly */}
          <div className="text-center p-4 bg-zinc-800/50 rounded-xl">
            <p className="text-zinc-500 text-xs mb-1">Monthly</p>
            <p className="text-xl font-bold text-white">
              ₹{prediction.monthly.expected.toLocaleString()}
            </p>
            <p className="text-xs text-zinc-600">
              ₹{prediction.monthly.low.toLocaleString()} - ₹{prediction.monthly.high.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Visual Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-zinc-500">Income Range</span>
            <span className="text-zinc-400">₹{prediction.hourlyRate.toFixed(0)}/hr</span>
          </div>
          <div className="h-4 bg-zinc-800 rounded-full overflow-hidden relative">
            {/* Low range */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '30%' }}
              transition={{ duration: 0.5 }}
              className="absolute left-0 h-full bg-zinc-700"
            />
            {/* Expected range */}
            <motion.div
              initial={{ width: 0, left: '30%' }}
              animate={{ width: '40%', left: '30%' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
            />
            {/* High range */}
            <motion.div
              initial={{ width: 0, left: '70%' }}
              animate={{ width: '30%', left: '70%' }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute h-full bg-zinc-700"
            />
          </div>
          <div className="flex justify-between text-xs text-zinc-600 mt-1">
            <span>Conservative</span>
            <span className="text-emerald-400">Expected</span>
            <span>Optimistic</span>
          </div>
        </div>

        {/* Toggle Details */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full flex items-center justify-center gap-2 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          {showDetails ? 'Hide' : 'Show'} Milestones & Factors
          {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Details Section */}
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-4 border-t border-zinc-800"
          >
            {/* Milestones */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-zinc-400 mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-400" />
                Projected Milestones
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-zinc-800/50 rounded-lg">
                  <p className="text-xs text-zinc-500">First Customer</p>
                  <p className="text-white font-medium">{prediction.milestones.firstCustomer}</p>
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-lg">
                  <p className="text-xs text-zinc-500">First ₹5,000</p>
                  <p className="text-white font-medium">{prediction.milestones.first5k}</p>
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-lg">
                  <p className="text-xs text-zinc-500">First ₹10,000/month</p>
                  <p className="text-white font-medium">{prediction.milestones.first10k}</p>
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-lg border border-amber-500/20">
                  <p className="text-xs text-amber-400">First ₹1 Lakh</p>
                  <p className="text-amber-400 font-medium">{prediction.milestones.first1L}</p>
                </div>
              </div>
            </div>

            {/* Factors */}
            <div>
              <h4 className="text-sm font-medium text-zinc-400 mb-3 flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400" />
                Calculation Factors
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Skill</span>
                  <span className="text-white capitalize">{prediction.factors.skill}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Experience</span>
                  <span className="text-white capitalize">{prediction.factors.experience}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Location</span>
                  <span className="text-white">{prediction.factors.city} (Tier {prediction.factors.cityTier})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Weekly Hours</span>
                  <span className="text-white">{hoursPerDay * daysPerWeek} hrs</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default IncomePrediction;

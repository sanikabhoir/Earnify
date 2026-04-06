import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, TrendingUp, Users, Zap, Calendar,
  ArrowUp, ArrowRight, Sparkles, MapPin
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getMarketDemand, getSuccessStory } from '../services/aiCoach';

const MarketDemand = () => {
  const { userProfile } = useAuth();

  const marketData = useMemo(() => {
    if (!userProfile?.preferredSkill || !userProfile?.city) return null;
    return getMarketDemand(userProfile.preferredSkill, userProfile.city);
  }, [userProfile]);

  const successStory = useMemo(() => {
    if (!userProfile?.preferredSkill || !userProfile?.city) return null;
    return getSuccessStory(userProfile.preferredSkill, userProfile.city, userProfile.experienceLevel);
  }, [userProfile]);

  if (!marketData || !successStory) return null;

  const getDemandColor = (score) => {
    if (score >= 80) return 'emerald';
    if (score >= 60) return 'amber';
    return 'red';
  };

  const getGrowthIcon = (growth) => {
    switch (growth) {
      case 'very-high': return { icon: TrendingUp, color: 'emerald', label: 'Very High Growth' };
      case 'high': return { icon: TrendingUp, color: 'cyan', label: 'High Growth' };
      case 'medium': return { icon: ArrowRight, color: 'amber', label: 'Moderate Growth' };
      default: return { icon: ArrowRight, color: 'zinc', label: 'Steady' };
    }
  };

  const demandColor = getDemandColor(marketData.demandScore);
  const growthConfig = getGrowthIcon(marketData.growth);
  const GrowthIcon = growthConfig.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card border-pink-500/20 bg-gradient-to-br from-pink-500/5 to-rose-500/5"
    >
      {/* Header */}
      <div className="p-5 border-b border-zinc-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-pink-500/10 rounded-xl flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-pink-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white flex items-center gap-2">
              Market Demand Analysis
              <span className="px-2 py-0.5 bg-pink-500/20 text-pink-400 text-xs font-medium rounded-full">
                <Sparkles className="w-3 h-3 inline mr-1" />
                AI Insights
              </span>
            </h3>
            <p className="text-sm text-zinc-500 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {userProfile?.city} • {userProfile?.preferredSkill}
            </p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-3">
          {/* Demand Score */}
          <div className="p-3 bg-zinc-800/50 rounded-xl text-center">
            <div className="relative w-12 h-12 mx-auto mb-2">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="text-zinc-700"
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className={`text-${demandColor}-500`}
                  initial={{ strokeDasharray: '0 126' }}
                  animate={{ strokeDasharray: `${(marketData.demandScore / 100) * 126} 126` }}
                  transition={{ duration: 0.8 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-sm font-bold text-${demandColor}-400`}>{marketData.demandScore}</span>
              </div>
            </div>
            <p className="text-xs text-zinc-500">Demand</p>
          </div>

          {/* Competition */}
          <div className="p-3 bg-zinc-800/50 rounded-xl text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              <Users className="w-5 h-5 text-violet-400" />
              <span className="text-lg font-bold text-white">{marketData.competitionLevel}%</span>
            </div>
            <p className="text-xs text-zinc-500">Competition</p>
          </div>

          {/* Opportunity */}
          <div className="p-3 bg-zinc-800/50 rounded-xl text-center border border-emerald-500/20">
            <div className="flex items-center justify-center gap-1 mb-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <span className="text-lg font-bold text-emerald-400">{marketData.opportunityScore}%</span>
            </div>
            <p className="text-xs text-emerald-400/70">Opportunity</p>
          </div>
        </div>
      </div>

      {/* Market Insight */}
      <div className="p-5 border-b border-zinc-800">
        <div className={`p-4 bg-${demandColor}-500/5 border border-${demandColor}-500/20 rounded-xl`}>
          <p className={`text-sm text-${demandColor}-300`}>{marketData.insight}</p>
        </div>
      </div>

      {/* Growth & Seasonal Info */}
      <div className="p-5 border-b border-zinc-800">
        <div className="grid grid-cols-2 gap-4">
          {/* Growth Trend */}
          <div className="p-3 bg-zinc-800/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <GrowthIcon className={`w-4 h-4 text-${growthConfig.color}-400`} />
              <span className="text-sm font-medium text-white">{growthConfig.label}</span>
            </div>
            <p className="text-xs text-zinc-500">Market is expanding</p>
          </div>

          {/* Peak Season */}
          <div className="p-3 bg-zinc-800/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-white">Peak Months</span>
            </div>
            <p className="text-xs text-amber-400/70">
              {marketData.seasonalPeak.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="p-5">
        <h4 className="text-sm font-medium text-zinc-400 mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          Success Stats
        </h4>

        <div className="p-4 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20 rounded-xl mb-4">
          <p className="text-emerald-300 font-medium mb-3">{successStory.headline}</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-zinc-500">Avg First Month</p>
              <p className="text-white font-medium">₹{successStory.stats.avgFirstEarning.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-zinc-500">Growth Rate</p>
              <p className="text-emerald-400 font-medium">{successStory.stats.avgGrowthRate}</p>
            </div>
            <div>
              <p className="text-zinc-500">Time to Regulars</p>
              <p className="text-white font-medium">{successStory.stats.timeToRegulars}</p>
            </div>
            <div>
              <p className="text-zinc-500">Success Rate</p>
              <p className="text-emerald-400 font-medium">{successStory.stats.successRate}</p>
            </div>
          </div>
        </div>

        {/* Key Actions from Success Stories */}
        <div>
          <h5 className="text-sm font-medium text-zinc-400 mb-2">What successful earners did:</h5>
          <ul className="space-y-2">
            {successStory.story.keyActions.map((action, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-zinc-300">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                {action}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default MarketDemand;

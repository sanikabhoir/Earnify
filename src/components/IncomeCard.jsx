import React, { useState } from 'react';
import {
  TrendingUp, Clock, DollarSign, Flame,
  ChevronDown, Users, Zap, Star, Rocket, Shield, Activity, ChevronRight
} from 'lucide-react';
import FeasibilityIndicator from './FeasibilityIndicator';
import ActionPlan from './ActionPlan';
import { formatCurrency, getDemandStyle } from '../utils/helpers';

const IncomeCard = ({ path, index }) => {
  const [showActionPlan, setShowActionPlan] = useState(false);
  const demandStyle = getDemandStyle(path.localDemand);

  const tags = [];
  if (path.localDemand === "Very High" || path.localDemand === "High") {
    tags.push({ label: "High Demand", icon: Flame, color: "orange" });
  }
  if (path.timeToStart === "Same day" || path.timeToStart === "1-2 days") {
    tags.push({ label: "Fast Start", icon: Zap, color: "yellow" });
  }
  if (path.monthlyEarning.max >= 50000) {
    tags.push({ label: "High Profit", icon: DollarSign, color: "green" });
  }
  if (path.feasibility >= 85) {
    tags.push({ label: "Easy Entry", icon: Shield, color: "blue" });
  }

  const demandIconMap = {
    "Very High": Flame,
    "High": TrendingUp,
    "Medium-High": Activity,
    "Medium": ChevronRight
  };
  const DemandIcon = demandIconMap[path.localDemand] || Activity;

  return (
    <div className="card rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-6 mb-6">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-zinc-800 text-zinc-300 text-sm font-semibold px-4 py-1.5 rounded-full">
                Path {index + 1}
              </span>
              <span className={`${demandStyle.bg} ${demandStyle.text} text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 border ${demandStyle.border || 'border-transparent'}`}>
                <DemandIcon className="w-3.5 h-3.5" /> {path.localDemand} Demand
              </span>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                      tag.color === 'orange' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                      tag.color === 'yellow' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      tag.color === 'green' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    }`}
                  >
                    <tag.icon className="w-3 h-3" />
                    {tag.label}
                  </span>
                ))}
              </div>
            )}

            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{path.title}</h3>
            <p className="text-zinc-400 leading-relaxed">{path.description}</p>
          </div>

          <div className="flex-shrink-0">
            <FeasibilityIndicator score={path.feasibility} size="medium" />
          </div>
        </div>

        {/* Earnings Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-zinc-800/50 rounded-xl p-4 border border-emerald-500/20">
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs font-medium uppercase">Daily</span>
            </div>
            <p className="text-lg font-bold text-white">
              {formatCurrency(path.dailyEarning.min)} - {formatCurrency(path.dailyEarning.max)}
            </p>
          </div>

          <div className="bg-zinc-800/50 rounded-xl p-4 border border-cyan-500/20">
            <div className="flex items-center gap-2 text-cyan-400 mb-2">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-medium uppercase">Monthly</span>
            </div>
            <p className="text-lg font-bold text-white">
              {formatCurrency(path.monthlyEarning.min)} - {formatCurrency(path.monthlyEarning.max)}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex items-center gap-2 bg-zinc-800/50 px-4 py-2 rounded-lg text-sm">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-zinc-400">Start:</span>
            <span className="text-white font-medium">{path.timeToStart}</span>
          </div>
          <div className="flex items-center gap-2 bg-zinc-800/50 px-4 py-2 rounded-lg text-sm">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span className="text-zinc-400">Setup:</span>
            <span className="text-white font-medium">{formatCurrency(path.startupCost.min)} - {formatCurrency(path.startupCost.max)}</span>
          </div>
          <div className="flex items-center gap-2 bg-zinc-800/50 px-4 py-2 rounded-lg text-sm">
            <Users className="w-4 h-4 text-cyan-400" />
            <span className="text-zinc-400">Competition:</span>
            <span className="text-white font-medium">{path.competition}</span>
          </div>
        </div>

        {/* Pricing Table */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-zinc-500 mb-3 flex items-center gap-2 uppercase tracking-wide">
            <Star className="w-4 h-4 text-amber-400" />
            Suggested Pricing
          </h4>
          <div className="bg-zinc-800/30 rounded-xl p-4">
            <div className="grid grid-cols-2 gap-2">
              {path.pricing.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm bg-zinc-800/50 rounded-lg px-3 py-2">
                  <span className="text-zinc-400">{item.item}</span>
                  <span className="font-medium text-amber-400">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Plan Button */}
        <button
          onClick={() => setShowActionPlan(!showActionPlan)}
          className={`w-full flex items-center justify-center gap-3 py-4 font-semibold rounded-xl transition-all ${
            showActionPlan ? 'bg-zinc-800 text-white' : 'bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-900'
          }`}
        >
          <Rocket className="w-5 h-5" />
          <span>{showActionPlan ? 'Hide Action Plan' : 'Show Action Plan'}</span>
          <ChevronDown className={`w-5 h-5 transition-transform ${showActionPlan ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Expandable Action Plan */}
      {showActionPlan && (
        <div className="border-t border-zinc-800 p-6">
          <ActionPlan actionPlan={path.actionPlan} checklist={path.startTodayChecklist} tips={path.tips} />
        </div>
      )}
    </div>
  );
};

export default IncomeCard;

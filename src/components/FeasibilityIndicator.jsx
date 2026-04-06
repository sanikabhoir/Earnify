import React, { useEffect, useState } from 'react';
import { CheckCircle, TrendingUp, Shield, Circle } from 'lucide-react';

const FeasibilityIndicator = ({ score, size = 'default' }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(score * easeOut));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const getConfig = () => {
    if (score >= 85) return { color: 'emerald', label: 'Excellent', icon: CheckCircle };
    if (score >= 70) return { color: 'amber', label: 'Good', icon: TrendingUp };
    if (score >= 50) return { color: 'orange', label: 'Moderate', icon: Shield };
    return { color: 'red', label: 'Challenging', icon: Circle };
  };

  const config = getConfig();
  const Icon = config.icon;

  const colorClasses = {
    emerald: { ring: 'stroke-emerald-500', bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
    amber: { ring: 'stroke-amber-500', bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
    orange: { ring: 'stroke-orange-500', bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
    red: { ring: 'stroke-red-500', bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' }
  };

  const colors = colorClasses[config.color];

  const sizes = {
    small: { dimension: 60, radius: 24, strokeWidth: 4, fontSize: 'text-sm' },
    medium: { dimension: 80, radius: 32, strokeWidth: 5, fontSize: 'text-lg' },
    default: { dimension: 100, radius: 40, strokeWidth: 6, fontSize: 'text-xl' }
  };

  const { dimension, radius, strokeWidth, fontSize } = sizes[size] || sizes.default;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: dimension, height: dimension }}>
        <svg className="transform -rotate-90" width={dimension} height={dimension}>
          {/* Background circle */}
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth={strokeWidth}
          />

          {/* Progress circle */}
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            fill="none"
            className={colors.ring}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>

        {/* Center score */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-bold text-white ${fontSize}`}>
            {animatedScore}%
          </span>
        </div>
      </div>

      {/* Label */}
      <div className={`mt-2 flex items-center gap-1.5 px-3 py-1 rounded-full ${colors.bg} border ${colors.border}`}>
        <Icon className={`w-3.5 h-3.5 ${colors.text}`} />
        <span className={`text-xs font-semibold ${colors.text}`}>
          {config.label}
        </span>
      </div>
    </div>
  );
};

export default FeasibilityIndicator;

import React, { useState } from 'react';
import { Trophy, Sparkles, Star, Users, TrendingUp, Check, PartyPopper } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { createMilestone, createCommunityPost } from '../../firebase';

const MILESTONE_TYPES = [
  { id: 'first_earning', icon: Sparkles, color: 'amber', threshold: 1 },
  { id: 'first_customer', icon: Users, color: 'cyan', threshold: 1 },
  { id: '1k_earned', icon: TrendingUp, color: 'emerald', threshold: 1000 },
  { id: '10k_earned', icon: Trophy, color: 'purple', threshold: 10000 },
];

const MilestoneTracker = () => {
  const { milestones, refreshMilestones, userProfile } = useAuth();
  const { t, language } = useLanguage();
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebratingMilestone, setCelebratingMilestone] = useState(null);
  const [showLogModal, setShowLogModal] = useState(false);
  const [logData, setLogData] = useState({ amount: '', description: '' });
  const [loading, setLoading] = useState(false);

  const milestoneLabels = {
    first_earning: { en: 'First Earning', hi: 'पहली कमाई' },
    first_customer: { en: 'First Customer', hi: 'पहला ग्राहक' },
    '1k_earned': { en: '₹1,000 Earned', hi: '₹1,000 कमाया' },
    '10k_earned': { en: '₹10,000 Earned', hi: '₹10,000 कमाया' },
  };

  const colorClasses = {
    amber: { bg: 'bg-amber-500', bgFade: 'bg-amber-500/10', border: 'border-amber-500/30' },
    cyan: { bg: 'bg-cyan-500', bgFade: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
    emerald: { bg: 'bg-emerald-500', bgFade: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    purple: { bg: 'bg-purple-500', bgFade: 'bg-purple-500/10', border: 'border-purple-500/30' },
  };

  const hasMilestone = (type) => milestones.some(m => m.type === type);

  const handleLogFirstEarning = async () => {
    if (!logData.amount) return;
    setLoading(true);
    try {
      const milestoneId = await createMilestone({
        type: 'first_earning',
        amount: parseFloat(logData.amount),
        description: logData.description,
        skillId: userProfile?.preferredSkill,
        isPublic: true
      });

      if (milestoneId) {
        setCelebratingMilestone('first_earning');
        setShowCelebration(true);
        await createCommunityPost({
          skillId: userProfile?.preferredSkill,
          content: logData.description || `Just made my first earning of ₹${logData.amount}! 🎉`,
          type: 'milestone'
        });
        await refreshMilestones();
        setTimeout(() => {
          setShowCelebration(false);
          setCelebratingMilestone(null);
        }, 3000);
      }
    } catch (error) {
      console.error('Error logging milestone:', error);
    }
    setLoading(false);
    setShowLogModal(false);
    setLogData({ amount: '', description: '' });
  };

  return (
    <div className="card rounded-2xl p-6 relative overflow-hidden">
      {/* Celebration */}
      {showCelebration && (
        <div className="absolute inset-0 bg-amber-500/20 flex items-center justify-center z-10">
          <div className="text-center">
            <PartyPopper className="w-16 h-16 text-amber-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white">Congratulations! 🎉</h3>
            <p className="text-zinc-300">{milestoneLabels[celebratingMilestone]?.[language]}</p>
          </div>
        </div>
      )}

      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Trophy className="w-5 h-5 text-amber-400" />
        {t('dashboard.milestones')}
      </h2>

      <div className="space-y-3">
        {MILESTONE_TYPES.map((milestone) => {
          const achieved = hasMilestone(milestone.id);
          const achievedData = milestones.find(m => m.type === milestone.id);
          const colors = colorClasses[milestone.color];

          return (
            <div
              key={milestone.id}
              className={`flex items-center gap-4 p-4 rounded-xl border ${
                achieved ? `${colors.bgFade} ${colors.border}` : 'bg-zinc-800/50 border-zinc-700'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${achieved ? colors.bg : 'bg-zinc-700'}`}>
                {achieved ? <Check className="w-5 h-5 text-white" /> : <milestone.icon className="w-5 h-5 text-zinc-400" />}
              </div>

              <div className="flex-1">
                <p className={`font-medium ${achieved ? 'text-white' : 'text-zinc-400'}`}>
                  {milestoneLabels[milestone.id]?.[language]}
                </p>
                {achieved && achievedData?.achievedAt && (
                  <p className="text-sm text-zinc-500">{new Date(achievedData.achievedAt).toLocaleDateString()}</p>
                )}
              </div>

              {!achieved && milestone.id === 'first_earning' && (
                <button onClick={() => setShowLogModal(true)} className="btn-primary px-4 py-2 text-sm">
                  {t('milestone.markComplete')}
                </button>
              )}
              {achieved && <Star className="w-5 h-5 text-amber-400" />}
            </div>
          );
        })}
      </div>

      {/* Log Modal */}
      {showLogModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setShowLogModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="card rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              {t('milestone.firstEarning')}
            </h3>
            <p className="text-zinc-400 mb-6">{t('milestone.firstEarningDesc')}</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Amount (₹)</label>
                <input
                  type="number"
                  value={logData.amount}
                  onChange={(e) => setLogData({ ...logData, amount: e.target.value })}
                  placeholder="500"
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Share your moment</label>
                <textarea
                  value={logData.description}
                  onChange={(e) => setLogData({ ...logData, description: e.target.value })}
                  placeholder="Got my first order!"
                  rows={3}
                  className="input w-full resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowLogModal(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={handleLogFirstEarning} disabled={!logData.amount || loading} className="btn-primary flex-1">
                {loading ? 'Saving...' : t('milestone.celebrate')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MilestoneTracker;

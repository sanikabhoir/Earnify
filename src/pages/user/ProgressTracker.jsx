import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, Calendar, Plus, Save, ArrowUp, ArrowDown,
  IndianRupee, Users, Award, Sparkles, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { logWeeklyProgress, getWeeklyProgress, checkAndAwardBadges } from '../../firebase';
import Navbar from '../../components/common/Navbar';

const ProgressTracker = () => {
  const { userProfile, refreshUserData } = useAuth();
  const { t } = useLanguage();

  const [weeklyData, setWeeklyData] = useState([]);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    earnings: '',
    customers: '',
    notes: ''
  });

  const fetchProgress = useCallback(async () => {
    if (userProfile?.id) {
      const progress = await getWeeklyProgress(userProfile.id, 12);
      setWeeklyData(progress);
    }
  }, [userProfile?.id]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.earnings) return;

    setSaving(true);
    const success = await logWeeklyProgress(userProfile.id, userProfile.preferredSkill, {
      earnings: Number(formData.earnings),
      customers: Number(formData.customers) || 0,
      notes: formData.notes
    });

    if (success) {
      // Check for badges
      await checkAndAwardBadges(userProfile.id);
      await fetchProgress();
      await refreshUserData?.();
      setFormData({ earnings: '', customers: '', notes: '' });
      setShowForm(false);
    }
    setSaving(false);
  };

  // Calculate stats
  const totalEarnings = weeklyData.reduce((sum, w) => sum + (w.earnings || 0), 0);
  const totalCustomers = weeklyData.reduce((sum, w) => sum + (w.customers || 0), 0);
  const thisWeek = weeklyData[0]?.earnings || 0;
  const lastWeek = weeklyData[1]?.earnings || 0;
  const growth = lastWeek > 0 ? Math.round(((thisWeek - lastWeek) / lastWeek) * 100) : 0;

  // Chart data (last 8 weeks)
  const chartData = weeklyData.slice(0, 8).reverse();
  const maxEarning = Math.max(...chartData.map(w => w.earnings || 0), 1);

  return (
    <div className="page-container">
      <Navbar />

      <main className="page-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="page-title">{t('progress.title')}</h1>
            <p className="page-description">Track your weekly earnings and growth</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Log This Week
          </button>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <p className="stat-label">This Week</p>
            <p className="stat-value">₹{thisWeek.toLocaleString()}</p>
            {growth !== 0 && (
              <p className={`text-sm mt-1 flex items-center gap-1 ${growth > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {growth > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {Math.abs(growth)}% from last week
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
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <p className="stat-label">Total Earned</p>
            <p className="stat-value">₹{totalEarnings.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-violet-400" />
              </div>
            </div>
            <p className="stat-label">Customers Served</p>
            <p className="stat-value">{totalCustomers}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="stat-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <p className="stat-label">Weeks Logged</p>
            <p className="stat-value">{weeklyData.length}</p>
          </motion.div>
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card p-6 mb-8"
        >
          <h2 className="section-title mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-400" />
            Weekly Earnings Chart
          </h2>

          {chartData.length > 0 ? (
            <div className="h-48 flex items-end gap-3">
              {chartData.map((week, index) => {
                const height = ((week.earnings || 0) / maxEarning) * 100;
                return (
                  <motion.div
                    key={week.id || index}
                    className="flex-1 flex flex-col items-center gap-2"
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <span className="text-xs text-zinc-400">₹{(week.earnings || 0).toLocaleString()}</span>
                    <motion.div
                      className={`w-full rounded-t-lg ${
                        index === chartData.length - 1
                          ? 'bg-gradient-to-t from-amber-600 to-amber-400'
                          : 'bg-zinc-700'
                      }`}
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(height, 5)}%` }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      style={{ minHeight: '8px' }}
                    />
                    <span className="text-xs text-zinc-600">W{index + 1}</span>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-zinc-500">
              <p>No data yet. Start logging your earnings!</p>
            </div>
          )}
        </motion.div>

        {/* Weekly Log Form Modal */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="card p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="section-title mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                Log This Week's Earnings
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Earnings (₹) *
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type="number"
                      value={formData.earnings}
                      onChange={(e) => setFormData({ ...formData, earnings: e.target.value })}
                      className="input pl-12"
                      placeholder="Enter amount"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Customers Served
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type="number"
                      value={formData.customers}
                      onChange={(e) => setFormData({ ...formData, customers: e.target.value })}
                      className="input pl-12"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="input resize-none"
                    rows={3}
                    placeholder="Any highlights or learnings..."
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="btn-ghost flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || !formData.earnings}
                    className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? (
                      <span className="w-5 h-5 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        Save
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-bold text-white mb-4">Earning History</h2>
          {weeklyData.length > 0 ? (
            <div className="space-y-3">
              {weeklyData.map((week, index) => (
                <div
                  key={week.id || index}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="text-white font-medium">
                      {new Date(week.weekStartDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                    {week.notes && <p className="text-gray-500 text-sm mt-1">{week.notes}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-400 font-bold">₹{(week.earnings || 0).toLocaleString()}</p>
                    {week.customers > 0 && (
                      <p className="text-gray-500 text-sm">{week.customers} customers</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center">
              <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No earnings logged yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-4 text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 mx-auto"
              >
                Log your first week <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default ProgressTracker;

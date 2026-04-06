import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Briefcase, Star, Award, Trophy, Medal,
  Edit3, Save, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { saveUserProfile } from '../../firebase';
import { citiesList } from '../../data/skillsData';
import Navbar from '../../components/common/Navbar';

const Profile = () => {
  const { userProfile, badges, milestones, refreshUserData } = useAuth();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    displayName: userProfile?.displayName || '',
    phone: userProfile?.phone || '',
    city: userProfile?.city || ''
  });

  const handleSave = async () => {
    setSaving(true);
    const success = await saveUserProfile(userProfile.id, formData);
    if (success) {
      await refreshUserData?.();
      setEditing(false);
    }
    setSaving(false);
  };

  const badgeConfigs = {
    verified_earner: { icon: Award, color: 'yellow', label: 'Verified Earner' },
    first_income: { icon: Trophy, color: 'emerald', label: 'First Income' },
    community_helper: { icon: Star, color: 'purple', label: 'Community Helper' },
    mentor: { icon: Medal, color: 'blue', label: 'Mentor' },
  };

  const milestoneConfigs = {
    first_earning: { label: 'First Earning', color: 'emerald' },
    first_customer: { label: 'First Customer', color: 'blue' },
    '1k_earned': { label: '₹1,000 Earned', color: 'purple' },
    '10k_earned': { label: '₹10,000 Earned', color: 'yellow' },
  };

  return (
    <div className="page-container">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 mb-6"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                {userProfile?.displayName?.[0] || 'U'}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{userProfile?.displayName || 'User'}</h1>
                <div className="flex items-center gap-3 text-sm text-zinc-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {userProfile?.city || 'Not set'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {userProfile?.preferredSkill || 'Not set'}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded text-xs font-medium capitalize">
                    {userProfile?.experienceLevel || 'beginner'}
                  </span>
                  {badges.length > 0 && (
                    <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 rounded text-xs font-medium">
                      {badges.length} Badges
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors"
            >
              {editing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {/* Edit Form */}
          {editing && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="border-t border-white/10 pt-6 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  className="w-full px-4 py-3 card rounded-xl text-white focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 card rounded-xl text-white focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  City
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 card rounded-xl text-white focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none cursor-pointer"
                >
                  <option value="" className="bg-slate-800">Select city</option>
                  {citiesList.map(city => (
                    <option key={city} value={city} className="bg-slate-800">{city}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold disabled:opacity-50"
              >
                {saving ? (
                  <motion.span
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Badges Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-6 mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            Your Badges
          </h2>

          {badges.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {badges.map((badge, index) => {
                const config = badgeConfigs[badge.type] || badgeConfigs.verified_earner;
                const IconComponent = config.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-${config.color}-500/10 border border-${config.color}-500/30 rounded-xl p-4 text-center`}
                  >
                    <IconComponent className={`w-8 h-8 text-${config.color}-400 mx-auto mb-2`} />
                    <p className="text-white text-sm font-medium">{config.label}</p>
                    <p className="text-zinc-500 text-xs mt-1">
                      {new Date(badge.earnedAt).toLocaleDateString()}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <p className="text-zinc-500 text-center py-4">
              No badges yet. Keep earning to unlock badges!
            </p>
          )}
        </motion.div>

        {/* Milestones Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-emerald-400" />
            Milestones Achieved
          </h2>

          {milestones.length > 0 ? (
            <div className="space-y-3">
              {milestones.map((milestone, index) => {
                const config = milestoneConfigs[milestone.type] || { label: milestone.type, color: 'gray' };
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between bg-white/5 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 bg-${config.color}-500/20 rounded-xl flex items-center justify-center`}>
                        <Trophy className={`w-5 h-5 text-${config.color}-400`} />
                      </div>
                      <div>
                        <p className="text-white font-medium">{config.label}</p>
                        {milestone.amount && (
                          <p className="text-zinc-500 text-sm">₹{milestone.amount.toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                    <span className="text-zinc-500 text-sm">
                      {new Date(milestone.achievedAt).toLocaleDateString()}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <p className="text-zinc-500 text-center py-4">
              No milestones yet. Start logging your earnings!
            </p>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;

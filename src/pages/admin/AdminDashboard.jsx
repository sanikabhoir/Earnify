import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Users, TrendingUp, Shield, Activity, BarChart3,
  ChefHat, Scissors, Wrench, GraduationCap, Sparkles, MapPin
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getTotalUserCount, getCommunityPosts, getWorkersBySkill } from '../../firebase';
import Navbar from '../../components/common/Navbar';

const skills = [
  { id: 'cooking', name: 'Cooking', icon: ChefHat, color: 'orange' },
  { id: 'stitching', name: 'Stitching', icon: Scissors, color: 'pink' },
  { id: 'repairing', name: 'Repairing', icon: Wrench, color: 'blue' },
  { id: 'teaching', name: 'Teaching', icon: GraduationCap, color: 'emerald' },
  { id: 'cleaning', name: 'Cleaning', icon: Sparkles, color: 'purple' },
];

const AdminDashboard = () => {
  const { userProfile } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalWorkers: 0,
    totalPosts: 0,
    skillBreakdown: {}
  });
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch all stats in parallel
      const [users, posts, ...workerCounts] = await Promise.all([
        getTotalUserCount(),
        getCommunityPosts({ limit: 100 }),
        ...skills.map(s => getWorkersBySkill(s.id))
      ]);

      // Build skill breakdown
      const skillBreakdown = {};
      let totalWorkers = 0;
      skills.forEach((skill, index) => {
        const count = workerCounts[index]?.length || 0;
        skillBreakdown[skill.id] = count;
        totalWorkers += count;
      });

      setStats({
        totalUsers: users || 0,
        totalWorkers,
        totalPosts: posts?.length || 0,
        skillBreakdown
      });

      // Get recent posts for activity feed
      setRecentPosts(posts?.slice(0, 5) || []);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'emerald' },
    { label: 'Active Workers', value: stats.totalWorkers, icon: Activity, color: 'blue' },
    { label: 'Community Posts', value: stats.totalPosts, icon: TrendingUp, color: 'purple' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Shield className="w-8 h-8 text-yellow-400" />
            Admin Dashboard
          </h1>
          <p className="text-gray-400">Welcome back, {userProfile?.displayName || 'Admin'} - Track platform activity</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
                {loading && (
                  <motion.div
                    className="w-6 h-6 border-2 border-gray-500/30 border-t-gray-500 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-white">{loading ? '...' : stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Skills Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8"
        >
          <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            Workers by Skill
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {skills.map((skill) => {
              const count = stats.skillBreakdown[skill.id] || 0;
              const percentage = stats.totalWorkers > 0 ? Math.round((count / stats.totalWorkers) * 100) : 0;

              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 rounded-xl p-4 text-center"
                >
                  <div className={`w-12 h-12 bg-${skill.color}-500/20 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <skill.icon className={`w-6 h-6 text-${skill.color}-400`} />
                  </div>
                  <p className="text-white font-semibold text-lg">{loading ? '...' : count}</p>
                  <p className="text-gray-400 text-sm">{skill.name}</p>
                  {!loading && stats.totalWorkers > 0 && (
                    <div className="mt-2">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-${skill.color}-500 rounded-full`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <p className="text-gray-500 text-xs mt-1">{percentage}%</p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-purple-400" />
            Recent Community Activity
          </h2>

          {loading ? (
            <div className="text-center py-8">
              <motion.div
                className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full mx-auto"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          ) : recentPosts.length > 0 ? (
            <div className="space-y-3">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-start gap-4 bg-white/5 rounded-xl p-4"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {post.userName?.[0] || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-white font-medium">{post.userName || 'Anonymous'}</p>
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {post.userCity || 'Unknown'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-2">{post.content}</p>
                    <p className="text-gray-600 text-xs mt-1">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    post.type === 'win' ? 'bg-emerald-500/10 text-emerald-400' :
                    post.type === 'tip' ? 'bg-yellow-500/10 text-yellow-400' :
                    'bg-purple-500/10 text-purple-400'
                  }`}>
                    {post.type || 'post'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No community activity yet</p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;

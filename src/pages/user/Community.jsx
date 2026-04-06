import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Heart, Send, Award, Trophy, Lightbulb,
  Plus, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getCommunityPosts, createCommunityPost, likeCommunityPost } from '../../firebase';
import Navbar from '../../components/common/Navbar';

const Community = () => {
  const { userProfile, badges } = useAuth();
  const { t } = useLanguage();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');

  const [formData, setFormData] = useState({
    content: '',
    type: 'win'
  });

  const postTypes = [
    { id: 'win', label: 'Win', icon: Trophy, color: 'emerald' },
    { id: 'tip', label: 'Tip', icon: Lightbulb, color: 'yellow' },
    { id: 'milestone', label: 'Milestone', icon: Award, color: 'purple' },
  ];

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const filters = filter !== 'all' ? { type: filter } : {};
    const data = await getCommunityPosts(filters);
    setPosts(data);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.content.trim()) return;

    const postData = {
      content: formData.content,
      type: formData.type,
      userName: userProfile?.displayName || 'Anonymous',
      userCity: userProfile?.city,
      skillId: userProfile?.preferredSkill,
      userBadges: badges.map(b => b.type)
    };

    const success = await createCommunityPost(userProfile.id, postData);
    if (success) {
      setFormData({ content: '', type: 'win' });
      setShowForm(false);
      fetchPosts();
    }
  };

  const handleLike = async (postId) => {
    await likeCommunityPost(postId, userProfile.id);
    fetchPosts();
  };

  const getTypeConfig = (type) => {
    return postTypes.find(t => t.id === type) || postTypes[0];
  };

  return (
    <div className="page-container">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="page-title mb-2 flex items-center gap-3">
              <Users className="w-8 h-8 text-purple-400" />
              {t('nav.community')}
            </h1>
            <p className="text-zinc-400">Share your wins and learn from others</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Share Update
          </button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
        >
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
              filter === 'all'
                ? 'bg-white/20 text-white'
                : 'bg-white/5 text-zinc-400 hover:bg-white/10'
            }`}
          >
            All Posts
          </button>
          {postTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setFilter(type.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
                filter === type.id
                  ? `bg-${type.color}-500/20 text-${type.color}-400`
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10'
              }`}
            >
              <type.icon className="w-4 h-4" />
              {type.label}s
            </button>
          ))}
        </motion.div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12">
              <motion.div
                className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full mx-auto"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              <p className="text-zinc-500 mt-4">Loading posts...</p>
            </div>
          ) : posts.length > 0 ? (
            posts.map((post, index) => {
              const typeConfig = getTypeConfig(post.type);
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card p-5"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {post.userName?.[0] || 'U'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-white font-medium">{post.userName}</p>
                          {post.userBadges?.includes('verified_earner') && (
                            <Award className="w-4 h-4 text-yellow-400" title="Verified Earner" />
                          )}
                        </div>
                        <p className="text-zinc-500 text-sm">
                          {post.userCity} • {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className={`flex items-center gap-1 px-3 py-1 bg-${typeConfig.color}-500/10 text-${typeConfig.color}-400 rounded-full text-xs font-medium`}>
                      <typeConfig.icon className="w-3 h-3" />
                      {typeConfig.label}
                    </span>
                  </div>

                  {/* Content */}
                  <p className="text-zinc-300 mb-4">{post.content}</p>

                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-2 text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <Heart className={`w-5 h-5 ${post.likedBy?.includes(userProfile?.id) ? 'fill-red-400 text-red-400' : ''}`} />
                      <span className="text-sm">{post.likes || 0}</span>
                    </button>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="card p-12 text-center">
              <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No posts yet</h3>
              <p className="text-zinc-400 mb-4">Be the first to share your journey!</p>
              <button
                onClick={() => setShowForm(true)}
                className="text-emerald-400 hover:text-emerald-300 font-medium"
              >
                Share your first update
              </button>
            </div>
          )}
        </div>

        {/* Create Post Modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setShowForm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-800 border border-white/10 rounded-2xl p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-white">Share an Update</h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-zinc-500 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Post Type */}
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      What are you sharing?
                    </label>
                    <div className="flex gap-2">
                      {postTypes.map(type => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, type: type.id })}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
                            formData.type === type.id
                              ? `bg-${type.color}-500/20 text-${type.color}-400 border-2 border-${type.color}-500/50`
                              : 'bg-white/5 text-zinc-400 border-2 border-transparent hover:bg-white/10'
                          }`}
                        >
                          <type.icon className="w-4 h-4" />
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Your message
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full px-4 py-3 card rounded-xl text-white focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none"
                      rows={4}
                      placeholder={
                        formData.type === 'win'
                          ? "E.g., I earned ₹5,000 this week from tiffin service!"
                          : formData.type === 'tip'
                          ? "E.g., Pro tip: Always carry business cards..."
                          : "E.g., Just hit my first ₹10,000 milestone!"
                      }
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!formData.content.trim()}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                    Post
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Community;

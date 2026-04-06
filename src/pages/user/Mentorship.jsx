import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Star, Award, MapPin, MessageCircle, Check,
  ChefHat, Scissors, Wrench, GraduationCap, Sparkles, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getMentors, requestMentorship, becomeMentor } from '../../firebase';
import Navbar from '../../components/common/Navbar';

const Mentorship = () => {
  const { userProfile } = useAuth();
  const { t } = useLanguage();

  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBecomeModal, setShowBecomeModal] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(userProfile?.preferredSkill || 'all');

  const skills = [
    { id: 'cooking', name: t('skill.cooking'), icon: ChefHat, color: 'orange' },
    { id: 'stitching', name: t('skill.stitching'), icon: Scissors, color: 'pink' },
    { id: 'repairing', name: t('skill.repairing'), icon: Wrench, color: 'blue' },
    { id: 'teaching', name: t('skill.teaching'), icon: GraduationCap, color: 'emerald' },
    { id: 'cleaning', name: t('skill.cleaning'), icon: Sparkles, color: 'purple' },
  ];

  const canBeMentor = ['experienced', 'expert'].includes(userProfile?.experienceLevel);

  const fetchMentors = useCallback(async () => {
    setLoading(true);
    const data = await getMentors(selectedSkill !== 'all' ? selectedSkill : null, userProfile?.city);
    setMentors(data);
    setLoading(false);
  }, [selectedSkill, userProfile?.city]);

  useEffect(() => {
    fetchMentors();
  }, [fetchMentors]);

  const handleRequestMentorship = async (mentorId) => {
    const success = await requestMentorship(mentorId, userProfile.id, userProfile.preferredSkill, userProfile.city);
    if (success) {
      alert('Mentorship request sent! The mentor will contact you soon.');
    }
  };

  const handleBecomeMentor = async () => {
    const success = await becomeMentor(userProfile.id, {
      name: userProfile.displayName,
      skillId: userProfile.preferredSkill,
      city: userProfile.city,
      experienceLevel: userProfile.experienceLevel
    });
    if (success) {
      setShowBecomeModal(false);
      alert('You are now registered as a mentor!');
      fetchMentors();
    }
  };

  const getSkillConfig = (skillId) => {
    return skills.find(s => s.id === skillId) || skills[0];
  };

  return (
    <div className="page-container">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="page-title mb-2 flex items-center gap-3">
              <Users className="w-8 h-8 text-purple-400" />
              {t('nav.mentorship')}
            </h1>
            <p className="text-zinc-400">Connect with experienced earners in your field</p>
          </div>
          {canBeMentor && (
            <button
              onClick={() => setShowBecomeModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-semibold transition-colors"
            >
              <Star className="w-5 h-5" />
              Become a Mentor
            </button>
          )}
        </motion.div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-5 mb-8"
        >
          <h3 className="text-white font-semibold mb-2">How Mentorship Works</h3>
          <ul className="text-zinc-300 text-sm space-y-1">
            <li>• Find mentors with experience in your skill and city</li>
            <li>• Send a request to connect with them</li>
            <li>• Get personalized guidance to accelerate your earning journey</li>
          </ul>
        </motion.div>

        {/* Skill Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          <button
            onClick={() => setSelectedSkill('all')}
            className={`px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
              selectedSkill === 'all'
                ? 'bg-white/20 text-white'
                : 'bg-white/5 text-zinc-400 hover:bg-white/10'
            }`}
          >
            All Skills
          </button>
          {skills.map(skill => (
            <button
              key={skill.id}
              onClick={() => setSelectedSkill(skill.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                selectedSkill === skill.id
                  ? `bg-${skill.color}-500/20 text-${skill.color}-400`
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10'
              }`}
            >
              <skill.icon className="w-4 h-4" />
              {skill.name}
            </button>
          ))}
        </motion.div>

        {/* Mentors Grid */}
        {loading ? (
          <div className="text-center py-12">
            <motion.div
              className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        ) : mentors.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {mentors.map((mentor, index) => {
              const skillConfig = getSkillConfig(mentor.skillId);
              return (
                <motion.div
                  key={mentor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br from-${skillConfig.color}-500 to-${skillConfig.color}-600 rounded-xl flex items-center justify-center text-white font-bold text-xl`}>
                      {mentor.name?.[0] || 'M'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-white">{mentor.name}</h3>
                        <Award className="w-4 h-4 text-yellow-400" />
                      </div>
                      <div className="flex items-center gap-3 text-sm text-zinc-400 mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {mentor.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <skillConfig.icon className="w-3 h-3" />
                          {skillConfig.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 rounded text-xs font-medium capitalize">
                          {mentor.experienceLevel || 'Expert'}
                        </span>
                        {mentor.menteesCount > 0 && (
                          <span className="text-zinc-500 text-xs">
                            {mentor.menteesCount} mentees
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRequestMentorship(mentor.id)}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-xl font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Request Mentorship
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No mentors available yet</h3>
            <p className="text-zinc-400 mb-4">
              {canBeMentor
                ? "Be the first mentor in your area!"
                : "Check back soon as more mentors join."}
            </p>
            {canBeMentor && (
              <button
                onClick={() => setShowBecomeModal(true)}
                className="text-purple-400 hover:text-purple-300 font-medium"
              >
                Become a Mentor
              </button>
            )}
          </div>
        )}

        {/* Become Mentor Modal */}
        <AnimatePresence>
          {showBecomeModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setShowBecomeModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-800 border border-white/10 rounded-2xl p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-white">Become a Mentor</h2>
                  <button
                    onClick={() => setShowBecomeModal(false)}
                    className="text-zinc-500 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <p className="text-zinc-400">
                    As a mentor, you'll help beginners in your field grow their earnings.
                    This is a great way to give back to the community!
                  </p>

                  <div className="bg-white/5 rounded-xl p-4 space-y-2">
                    <p className="text-white font-medium">You'll be listed as:</p>
                    <p className="text-zinc-300">{userProfile?.displayName}</p>
                    <p className="text-zinc-400 text-sm">{userProfile?.city} • {userProfile?.preferredSkill}</p>
                  </div>

                  <button
                    onClick={handleBecomeMentor}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-semibold"
                  >
                    <Check className="w-5 h-5" />
                    Confirm & Become Mentor
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Mentorship;

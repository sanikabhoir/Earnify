import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHat, Scissors, Wrench, GraduationCap, Sparkles,
  MapPin, Sprout, Leaf, Star, Trees, ArrowRight, Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { citiesList } from '../../data/skillsData';

const OnboardingFlow = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    skill: '',
    city: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);

  const { completeOnboarding, userProfile } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const skills = [
    { id: 'cooking', name: t('skill.cooking'), icon: ChefHat, color: 'from-orange-500 to-red-500' },
    { id: 'stitching', name: t('skill.stitching'), icon: Scissors, color: 'from-pink-500 to-rose-500' },
    { id: 'repairing', name: t('skill.repairing'), icon: Wrench, color: 'from-blue-500 to-cyan-500' },
    { id: 'teaching', name: t('skill.teaching'), icon: GraduationCap, color: 'from-emerald-500 to-teal-500' },
    { id: 'cleaning', name: t('skill.cleaning'), icon: Sparkles, color: 'from-purple-500 to-violet-500' },
  ];

  const experienceLevels = [
    { id: 'beginner', name: t('experience.beginner'), icon: Sprout, desc: 'Just starting out' },
    { id: 'intermediate', name: t('experience.intermediate'), icon: Leaf, desc: '1-2 years experience' },
    { id: 'experienced', name: t('experience.experienced'), icon: Trees, desc: '3-5 years experience' },
    { id: 'expert', name: t('experience.expert'), icon: Star, desc: '5+ years experience' },
  ];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    const success = await completeOnboarding(formData);
    if (success) {
      navigate('/earning-plan', { replace: true });
    }
    setLoading(false);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.skill !== '';
      case 2: return formData.city !== '';
      case 3: return formData.experience !== '';
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid opacity-30" />

      <div className="w-full max-w-2xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex items-center ${s < 3 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                    s <= step
                      ? 'bg-amber-500 text-zinc-900'
                      : 'bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div className="flex-1 h-1 mx-2">
                    <div
                      className={`h-full rounded transition-colors ${
                        s < step ? 'bg-amber-500' : 'bg-zinc-800'
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Welcome Message */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {userProfile?.displayName ? `Welcome, ${userProfile.displayName}!` : t('onboarding.welcome')}
          </h1>
          <p className="text-zinc-400">Let's set up your earning journey</p>
        </div>

        {/* Step Content */}
        <div className="card p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Select Skill */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-xl font-semibold text-white mb-6 text-center">
                  {t('onboarding.selectSkill')}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {skills.map((skill) => (
                    <motion.button
                      key={skill.id}
                      onClick={() => setFormData({ ...formData, skill: skill.id })}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-6 rounded-2xl border-2 transition-all ${
                        formData.skill === skill.id
                          ? 'border-amber-500 bg-amber-500/10'
                          : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900'
                      }`}
                    >
                      <div
                        className={`w-14 h-14 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center mx-auto mb-3`}
                      >
                        <skill.icon className="w-7 h-7 text-white" />
                      </div>
                      <p className="text-white font-medium text-center">{skill.name}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Select City */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-xl font-semibold text-white mb-6 text-center">
                  {t('onboarding.selectCity')}
                </h2>
                <div className="relative mb-4">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="input pl-12 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-zinc-900">Select your city</option>
                    {citiesList.map((city) => (
                      <option key={city} value={city} className="bg-zinc-900">
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-zinc-500 text-sm text-center">
                  We'll customize earning opportunities for your location
                </p>
              </motion.div>
            )}

            {/* Step 3: Select Experience */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-xl font-semibold text-white mb-6 text-center">
                  {t('onboarding.selectExperience')}
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {experienceLevels.map((level) => (
                    <motion.button
                      key={level.id}
                      onClick={() => setFormData({ ...formData, experience: level.id })}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-5 rounded-2xl border-2 transition-all text-left ${
                        formData.experience === level.id
                          ? 'border-amber-500 bg-amber-500/10'
                          : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900'
                      }`}
                    >
                      <level.icon
                        className={`w-8 h-8 mb-3 ${
                          formData.experience === level.id ? 'text-amber-400' : 'text-zinc-500'
                        }`}
                      />
                      <p className="text-white font-medium">{level.name}</p>
                      <p className="text-zinc-500 text-sm mt-1">{level.desc}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            {step > 1 ? (
              <button
                onClick={handleBack}
                className="btn-ghost"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <motion.button
                onClick={handleNext}
                disabled={!canProceed()}
                whileHover={{ scale: canProceed() ? 1.02 : 1 }}
                whileTap={{ scale: canProceed() ? 0.98 : 1 }}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
                  canProceed()
                    ? 'bg-amber-500 text-zinc-900 hover:bg-amber-400'
                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                }`}
              >
                {t('onboarding.continue')}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            ) : (
              <motion.button
                onClick={handleComplete}
                disabled={!canProceed() || loading}
                whileHover={{ scale: canProceed() && !loading ? 1.02 : 1 }}
                whileTap={{ scale: canProceed() && !loading ? 0.98 : 1 }}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
                  canProceed() && !loading
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-900'
                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                }`}
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
                    Setting up...
                  </>
                ) : (
                  <>
                    {t('onboarding.finish')}
                    <Sparkles className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;

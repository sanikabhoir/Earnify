import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChefHat, Scissors, Wrench, GraduationCap, Sparkles,
  ArrowRight, ArrowUpRight, Users, MapPin, Wallet,
  CheckCircle, Star, Quote
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getTotalUserCount } from '../../firebase';
import LanguageToggle from '../../components/common/LanguageToggle';

const LandingPage = () => {
  const { isAuthenticated, isOnboarded } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [memberCount, setMemberCount] = useState(500);

  useEffect(() => {
    if (isAuthenticated && isOnboarded) {
      navigate('/dashboard');
      return;
    }
    getTotalUserCount().then(count => setMemberCount(count || 500)).catch(() => {});
  }, [isAuthenticated, isOnboarded, navigate]);

  const skills = [
    { id: 'cooking', name: t('skill.cooking'), icon: ChefHat, earning: '15-25K', color: 'orange' },
    { id: 'stitching', name: t('skill.stitching'), icon: Scissors, earning: '12-20K', color: 'pink' },
    { id: 'teaching', name: t('skill.teaching'), icon: GraduationCap, earning: '18-30K', color: 'emerald' },
    { id: 'repairing', name: t('skill.repairing'), icon: Wrench, earning: '20-35K', color: 'cyan' },
    { id: 'cleaning', name: t('skill.cleaning'), icon: Sparkles, earning: '10-18K', color: 'violet' },
  ];

  const testimonials = language === 'hi' ? [
    {
      name: 'कविता शर्मा',
      location: 'लखनऊ',
      skill: 'टिफिन सर्विस',
      quote: '3 ग्राहकों से शुरुआत की, अब 40 परिवारों को खाना देती हूं। मेरे पति मुझ पर गर्व करते हैं।',
      earning: '₹28,000/महीना',
      avatar: 'क'
    },
    {
      name: 'रवि कुमार',
      location: 'पुणे',
      skill: 'मोबाइल मरम्मत',
      quote: 'फैक्ट्री की नौकरी छोड़ी। अब खुद का बॉस हूं और ज्यादा कमाता हूं।',
      earning: '₹35,000/महीना',
      avatar: 'र'
    },
    {
      name: 'मीना देवी',
      location: 'जयपुर',
      skill: 'सिलाई',
      quote: 'सिंगल मदर हूं। Earnify ने मुझे शुरू करने का आत्मविश्वास दिया।',
      earning: '₹22,000/महीना',
      avatar: 'म'
    }
  ] : [
    {
      name: 'Kavita Sharma',
      location: 'Lucknow',
      skill: 'Tiffin Service',
      quote: 'Started with 3 customers, now serving 40 families. My husband is proud of me.',
      earning: '₹28,000/month',
      avatar: 'K'
    },
    {
      name: 'Ravi Kumar',
      location: 'Pune',
      skill: 'Mobile Repair',
      quote: 'Left my factory job. Now I am my own boss and earn more.',
      earning: '₹35,000/month',
      avatar: 'R'
    },
    {
      name: 'Meena Devi',
      location: 'Jaipur',
      skill: 'Tailoring',
      quote: 'Single mother. Earnify gave me the confidence to start.',
      earning: '₹22,000/month',
      avatar: 'M'
    }
  ];

  // Translated content
  const content = {
    heroTitle: language === 'hi' ? 'अपने हुनर से' : 'Your skills can',
    heroHighlight: language === 'hi' ? 'पैसे कमाएं' : 'earn you money',
    heroSubtitle: language === 'hi' 
      ? 'चाहे आप खाना बनाते हों, सिलाई करते हों, पढ़ाते हों, मरम्मत करते हों या सफाई करते हों — अपने शहर और अनुभव के आधार पर व्यक्तिगत कमाई योजना पाएं।'
      : 'Whether you cook, stitch, teach, repair or clean — get a personalized earning plan based on your location and experience.',
    ctaPrimary: language === 'hi' ? 'अपनी कमाई योजना पाएं' : 'Get Your Earning Plan',
    ctaSecondary: language === 'hi' ? 'कैसे काम करता है' : 'How It Works',
    free: language === 'hi' ? '100% मुफ्त' : '100% Free',
    noInvestment: language === 'hi' ? 'कोई निवेश नहीं' : 'No investment needed',
    anyCity: language === 'hi' ? 'किसी भी शहर में काम करे' : 'Works in any city',
    chooseSkill: language === 'hi' ? 'अपना कौशल चुनें' : 'Choose your skill',
    chooseSkillDesc: language === 'hi' ? 'हर कौशल में कई कमाई के रास्ते हैं। हम आपको सबसे अच्छा चुनने में मदद करते हैं।' : 'Each skill has multiple earning paths. We help you pick the best one.',
    howItWorks: language === 'hi' ? 'कैसे काम करता है' : 'How it works',
    threeSteps: language === 'hi' ? 'कमाई शुरू करने के 3 आसान कदम' : '3 simple steps to start earning',
    step1Title: language === 'hi' ? 'अपना कौशल बताएं' : 'Tell us your skill',
    step1Desc: language === 'hi' ? 'चुनें कि आप किसमें अच्छे हैं — खाना बनाना, सिलाई, पढ़ाना, मरम्मत या सफाई' : 'Choose what you are good at — cooking, stitching, teaching, repairing or cleaning',
    step2Title: language === 'hi' ? 'अपनी योजना पाएं' : 'Get your plan',
    step2Desc: language === 'hi' ? 'हम आपके शहर, अनुभव का विश्लेषण करते हैं और व्यक्तिगत कमाई रोडमैप बनाते हैं' : 'We analyze your city, experience and create a personalized earning roadmap',
    step3Title: language === 'hi' ? 'कमाई शुरू करें' : 'Start earning',
    step3Desc: language === 'hi' ? 'स्टेप-बाय-स्टेप एक्शन प्लान का पालन करें और अपनी प्रगति ट्रैक करें' : 'Follow the step-by-step action plan and track your progress',
    realStories: language === 'hi' ? 'असली कहानियां, असली कमाई' : 'Real stories, real earnings',
    realStoriesDesc: language === 'hi' ? 'आप जैसे लोग जिन्होंने अपनी यात्रा शुरू की' : 'People like you who started their journey',
    activeEarners: language === 'hi' ? 'सक्रिय कमाने वाले' : 'Active Earners',
    womenUsers: language === 'hi' ? 'महिला उपयोगकर्ता' : 'Women Users',
    tier23Cities: language === 'hi' ? 'टियर 2-3 शहर' : 'Tier 2-3 Cities',
    avgFirstMonth: language === 'hi' ? 'औसत पहला महीना' : 'Avg First Month',
    readyToStart: language === 'hi' ? 'कमाई शुरू करने के लिए तैयार?' : 'Ready to start earning?',
    joinPeople: language === 'hi' 
      ? `${memberCount.toLocaleString()}+ लोगों से जुड़ें जो पहले से ही अपने कौशल से कमा रहे हैं। शुरू करने में बस 2 मिनट लगते हैं।`
      : `Join ${memberCount.toLocaleString()}+ people who are already earning with their skills. It takes 2 minutes to get started.`,
    getStarted: language === 'hi' ? 'मुफ्त शुरू करें' : 'Get Started Free',
    noCards: language === 'hi' ? 'कोई क्रेडिट कार्ड नहीं • कोई फीस नहीं • बस अवसर' : 'No credit card • No fees • Just opportunities',
    tagline: language === 'hi' ? 'हुनर को सशक्त बनाना, जिंदगी बदलना' : 'Empowering skills, changing lives',
    login: t('auth.login'),
    startFree: language === 'hi' ? 'मुफ्त शुरू करें' : 'Start Free',
    about: language === 'hi' ? 'हमारे बारे में' : 'About',
    privacy: language === 'hi' ? 'गोपनीयता' : 'Privacy',
    terms: language === 'hi' ? 'शर्तें' : 'Terms',
    perMonth: language === 'hi' ? '/महीना' : '/mo',
    peopleEarning: language === 'hi' ? 'लोग कमा रहे हैं' : 'people earning'
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Grid Background */}
      <div className="fixed inset-0 bg-grid opacity-50" />
      <div className="fixed inset-0 bg-radial-glow" />
      
      {/* Navigation */}
      <header className="relative z-50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-zinc-900" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Earnify
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <LanguageToggle />
            <Link to="/login" className="btn-ghost hidden sm:flex">
              {content.login}
            </Link>
            <Link to="/register" className="btn-primary text-sm px-5 py-2.5">
              {content.startFree}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse-soft" />
              <span className="text-sm text-zinc-400">
                {memberCount.toLocaleString()}+ {content.peopleEarning}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-6"
            >
              {content.heroTitle}
              <br />
              <span className="text-brand">{content.heroHighlight}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl text-zinc-400 mb-8 max-w-xl"
            >
              {content.heroSubtitle}
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Link to="/register" className="btn-primary flex items-center gap-2">
                {content.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="btn-secondary flex items-center gap-2">
                {content.ctaSecondary}
              </Link>
            </motion.div>

            {/* Trust Signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 mt-10 text-sm text-zinc-500"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                {content.free}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                {content.noInvestment}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                {content.anyCity}
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative py-20 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              {content.chooseSkill}
            </h2>
            <p className="text-zinc-400">
              {content.chooseSkillDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to="/register"
                  className="card-hover p-5 flex flex-col items-center text-center group"
                >
                  <div className={`w-14 h-14 bg-${skill.color}-500/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <skill.icon className={`w-7 h-7 text-${skill.color}-400`} />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{skill.name}</h3>
                  <p className="text-sm text-amber-400 font-medium">
                    ₹{skill.earning}{content.perMonth}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-20 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              {content.howItWorks}
            </h2>
            <p className="text-zinc-400">
              {content.threeSteps}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: '01', title: content.step1Title, desc: content.step1Desc },
              { step: '02', title: content.step2Title, desc: content.step2Desc },
              { step: '03', title: content.step3Title, desc: content.step3Desc },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <span className="text-4xl font-bold text-zinc-800 mb-4 block">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              {content.realStories}
            </h2>
            <p className="text-zinc-400">
              {content.realStoriesDesc}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <Quote className="w-8 h-8 text-zinc-700 mb-4" />
                <p className="text-zinc-300 mb-6 leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-zinc-900 font-bold">
                    {item.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-sm text-zinc-500">{item.skill} • {item.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-amber-400 font-semibold">{item.earning}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: `${memberCount.toLocaleString()}+`, label: content.activeEarners },
              { value: '45%', label: content.womenUsers },
              { value: '60%', label: content.tier23Cities },
              { value: '₹15K', label: content.avgFirstMonth },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-zinc-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {content.readyToStart}
            </h2>
            <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
              {content.joinPeople}
            </p>
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
              {content.getStarted}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-zinc-600 text-sm mt-4">
              {content.noCards}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-amber-500 rounded-md flex items-center justify-center">
              <Wallet className="w-4 h-4 text-zinc-900" />
            </div>
            <span className="font-semibold">Earnify</span>
          </div>
          <p className="text-sm text-zinc-600">
            {content.tagline}
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link to="/about" className="hover:text-white transition-colors">{content.about}</Link>
            <button className="hover:text-white transition-colors">{content.privacy}</button>
            <button className="hover:text-white transition-colors">{content.terms}</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

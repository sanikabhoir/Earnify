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
  const { t } = useLanguage();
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
    { id: 'cooking', name: 'Cooking', nameHi: 'खाना बनाना', icon: ChefHat, earning: '15-25K', color: 'orange' },
    { id: 'stitching', name: 'Stitching', nameHi: 'सिलाई', icon: Scissors, earning: '12-20K', color: 'pink' },
    { id: 'teaching', name: 'Teaching', nameHi: 'पढ़ाना', icon: GraduationCap, earning: '18-30K', color: 'emerald' },
    { id: 'repairing', name: 'Repairing', nameHi: 'मरम्मत', icon: Wrench, earning: '20-35K', color: 'cyan' },
    { id: 'cleaning', name: 'Cleaning', nameHi: 'सफाई', icon: Sparkles, earning: '10-18K', color: 'violet' },
  ];

  const testimonials = [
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
              Log in
            </Link>
            <Link to="/register" className="btn-primary text-sm px-5 py-2.5">
              Start Free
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
                {memberCount.toLocaleString()}+ people earning
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-6"
            >
              Your skills can
              <br />
              <span className="text-brand">earn you money</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl text-zinc-400 mb-8 max-w-xl"
            >
              Whether you cook, stitch, teach, repair or clean — get a personalized 
              earning plan based on your location and experience.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Link to="/register" className="btn-primary flex items-center gap-2">
                Get Your Earning Plan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="btn-secondary flex items-center gap-2">
                How It Works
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
                100% Free
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                No investment needed
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                Works in any city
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
              Choose your skill
            </h2>
            <p className="text-zinc-400">
              Each skill has multiple earning paths. We help you pick the best one.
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
                  <p className="text-xs text-zinc-500 mb-2">{skill.nameHi}</p>
                  <p className="text-sm text-amber-400 font-medium">
                    ₹{skill.earning}/mo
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
              How it works
            </h2>
            <p className="text-zinc-400">
              3 simple steps to start earning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Tell us your skill', desc: 'Choose what you are good at — cooking, stitching, teaching, repairing or cleaning' },
              { step: '02', title: 'Get your plan', desc: 'We analyze your city, experience and create a personalized earning roadmap' },
              { step: '03', title: 'Start earning', desc: 'Follow the step-by-step action plan and track your progress' },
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
              Real stories, real earnings
            </h2>
            <p className="text-zinc-400">
              People like you who started their journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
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
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-zinc-900 font-bold">
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{t.name}</p>
                    <p className="text-sm text-zinc-500">{t.skill} • {t.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-amber-400 font-semibold">{t.earning}</p>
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
              { value: `${memberCount.toLocaleString()}+`, label: 'Active Earners' },
              { value: '45%', label: 'Women Users' },
              { value: '60%', label: 'Tier 2-3 Cities' },
              { value: '₹15K', label: 'Avg First Month' },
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
              Ready to start earning?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
              Join {memberCount.toLocaleString()}+ people who are already earning 
              with their skills. It takes 2 minutes to get started.
            </p>
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-zinc-600 text-sm mt-4">
              No credit card • No fees • Just opportunities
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
            Empowering skills, changing lives
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <button className="hover:text-white transition-colors">Privacy</button>
            <button className="hover:text-white transition-colors">Terms</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

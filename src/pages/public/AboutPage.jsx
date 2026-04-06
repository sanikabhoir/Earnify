import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChefHat, Scissors, Wrench, GraduationCap, Sparkles,
  ArrowRight, Heart, Target, Users, TrendingUp
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import LanguageToggle from '../../components/common/LanguageToggle';

const AboutPage = () => {
  const { t } = useLanguage();

  const skills = [
    { id: 'cooking', name: t('skill.cooking'), icon: ChefHat, examples: ['Home Tiffin Service', 'Catering', 'Cooking Classes'] },
    { id: 'stitching', name: t('skill.stitching'), icon: Scissors, examples: ['Alterations', 'Blouse Stitching', 'Kids Clothing'] },
    { id: 'repairing', name: t('skill.repairing'), icon: Wrench, examples: ['Mobile Repair', 'Appliance Repair', 'Two-Wheeler Service'] },
    { id: 'teaching', name: t('skill.teaching'), icon: GraduationCap, examples: ['Home Tuition', 'Online Tutoring', 'Skill Coaching'] },
    { id: 'cleaning', name: t('skill.cleaning'), icon: Sparkles, examples: ['Home Deep Cleaning', 'Office Cleaning', 'Vehicle Cleaning'] },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="text-white font-bold text-xl">Earnify</span>
          </Link>

          <div className="flex items-center gap-4">
            <LanguageToggle />
            <Link
              to="/register"
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              Empowering Skills, <span className="text-emerald-400">Enabling Earnings</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Earnify is an intelligent earning plan generator that helps underprivileged individuals monetize their existing skills and start earning from day one.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4 bg-slate-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Heart className="w-8 h-8 text-red-400" />
                Our Mission
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Millions of people in India have valuable skills - cooking, stitching, repairing, teaching, cleaning - but don't know how to monetize them effectively.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Earnify bridges this gap by providing personalized, actionable earning plans based on your skill, location, and experience level. We don't just tell you what to do - we show you exactly how to start earning today.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, label: 'Personalized Plans', value: '25+ income paths' },
                { icon: Users, label: 'Cities Supported', value: '20+ cities' },
                { icon: TrendingUp, label: 'Avg. First Earning', value: '7 days' },
                { icon: Sparkles, label: 'Skills Covered', value: '5 categories' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center"
                >
                  <stat.icon className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                  <p className="text-white font-bold text-lg">{stat.value}</p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Skills We Support
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <div className="w-14 h-14 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                  <skill.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{skill.name}</h3>
                <ul className="space-y-2">
                  {skill.examples.map((example, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                      {example}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-slate-800/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            What Makes Earnify Different
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Location-Aware', desc: 'Earning plans adjusted for demand and competition in your city' },
              { title: 'Experience-Based', desc: 'Realistic income expectations based on your skill level' },
              { title: 'Action-Oriented', desc: 'Step-by-step checklists you can start following today' },
              { title: 'Community Support', desc: 'Connect with others, share wins, and learn together' },
              { title: 'Progress Tracking', desc: 'Log earnings, track milestones, celebrate achievements' },
              { title: 'Mentorship', desc: 'Get guidance from experienced earners in your field' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-emerald-400 font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Earning Journey?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of people who are already earning from their skills
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-emerald-500/25 transition-all"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-500">
            Made with ❤️ for empowering underprivileged communities
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;

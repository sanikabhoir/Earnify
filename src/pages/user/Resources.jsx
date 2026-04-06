import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, ExternalLink, FileText, Video, Link as LinkIcon,
  ChefHat, Scissors, Wrench, GraduationCap, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import Navbar from '../../components/common/Navbar';

// Static resources (defined outside component to avoid re-creation)
const staticResources = {
  cooking: [
    { id: 1, type: 'guide', title: 'How to Register on Swiggy/Zomato', titleHi: 'Swiggy/Zomato पर कैसे रजिस्टर करें', url: 'https://partner.swiggy.com/' },
    { id: 2, type: 'guide', title: 'FSSAI License Basics', titleHi: 'FSSAI लाइसेंस की मूल बातें', url: 'https://foscos.fssai.gov.in/' },
    { id: 3, type: 'guide', title: 'Starting a Tiffin Service', titleHi: 'टिफिन सेवा कैसे शुरू करें', content: 'Step-by-step guide: 1) Start with 5 customers in your building, 2) Price at ₹70-100 per meal, 3) Use WhatsApp for orders, 4) Expand to nearby offices after 2 weeks.' },
    { id: 4, type: 'video', title: 'Food Photography Tips', titleHi: 'फूड फोटोग्राफी टिप्स', url: 'https://youtube.com', content: 'Good photos = More customers. Use natural light, clean background, and show portion size clearly.' },
    { id: 5, type: 'guide', title: 'Pricing Your Meals Right', titleHi: 'सही कीमत कैसे तय करें', content: 'Calculate: Ingredients (40%) + Gas/Time (20%) + Packaging (10%) + Profit (30%). Example: ₹30 cost = ₹75 selling price.' },
    { id: 6, type: 'guide', title: 'Getting Your First 10 Customers', titleHi: 'पहले 10 ग्राहक कैसे पाएं', content: 'Talk to watchmen, put notice in lifts, post in society WhatsApp groups, offer 20% off for first week.' },
  ],
  stitching: [
    { id: 1, type: 'guide', title: 'Instagram Marketing for Tailors', titleHi: 'टेलर के लिए Instagram मार्केटिंग', content: 'Post before/after photos, use #LocalTailor #BlouseDesigns hashtags, respond quickly to DMs.' },
    { id: 2, type: 'guide', title: 'Fabric Sourcing Guide', titleHi: 'कपड़ा खरीदने की गाइड', content: 'Visit local wholesale markets early morning for best rates. Build relationships with 2-3 regular suppliers.' },
    { id: 3, type: 'guide', title: 'Pricing Your Services', titleHi: 'अपनी सेवाओं की कीमत कैसे तय करें', content: 'Blouse: ₹350-600, Salwar: ₹200-400, Alterations: ₹50-200. Add 50% for urgent orders.' },
    { id: 4, type: 'guide', title: 'Building Repeat Customers', titleHi: 'नियमित ग्राहक कैसे बनाएं', content: 'Keep measurement records, send Diwali/Eid wishes, offer 10% discount on 5th order.' },
    { id: 5, type: 'guide', title: 'Setting Up Home Workshop', titleHi: 'घर पर वर्कशॉप कैसे बनाएं', content: 'Good lighting, comfortable chair, organized thread storage. Invest ₹5000-10000 in setup.' },
  ],
  teaching: [
    { id: 1, type: 'guide', title: 'Register on UrbanPro', titleHi: 'UrbanPro पर रजिस्टर करें', url: 'https://www.urbanpro.com/tutor-registration' },
    { id: 2, type: 'guide', title: 'Creating Curriculum Templates', titleHi: 'पाठ्यक्रम टेम्पलेट बनाना', content: 'Plan 12-week syllabus, set weekly goals, include practice worksheets, track progress.' },
    { id: 3, type: 'guide', title: 'Online Teaching Tools', titleHi: 'ऑनलाइन टीचिंग टूल्स', content: 'Use Google Meet (free), share screen for explanations, WhatsApp for homework, Google Forms for tests.' },
    { id: 4, type: 'guide', title: 'Pricing Tuition Classes', titleHi: 'ट्यूशन की फीस कैसे तय करें', content: 'Primary: ₹800-1500/month, Middle: ₹1500-2500/month, High school: ₹2000-4000/month per subject.' },
    { id: 5, type: 'guide', title: 'Getting Students in Your Area', titleHi: 'अपने क्षेत्र में छात्र कैसे पाएं', content: 'Put banners near schools, word of mouth is best, offer free demo class, ask happy parents for referrals.' },
  ],
  repairing: [
    { id: 1, type: 'guide', title: 'Register on Urban Company', titleHi: 'Urban Company पर रजिस्टर करें', url: 'https://partners.urbancompany.com/' },
    { id: 2, type: 'guide', title: 'Tool Kit Essentials', titleHi: 'जरूरी टूल्स', content: 'Screwdriver set, multimeter, soldering iron, phone opening tools. Initial investment: ₹3000-5000.' },
    { id: 3, type: 'guide', title: 'Customer Service Tips', titleHi: 'कस्टमर सर्विस टिप्स', content: 'Always explain the problem clearly, give written estimate before starting, warranty your work for 7 days.' },
    { id: 4, type: 'guide', title: 'Common Repair Pricing', titleHi: 'सामान्य मरम्मत की कीमत', content: 'Screen replacement: ₹1500-4000, Battery: ₹400-800, Charging port: ₹300-600. Add parts cost separately.' },
    { id: 5, type: 'guide', title: 'Building Trust with Customers', titleHi: 'ग्राहकों का विश्वास कैसे जीतें', content: 'Show old parts, explain what you fixed, offer pickup/delivery, keep their data safe.' },
  ],
  cleaning: [
    { id: 1, type: 'guide', title: 'Pricing Guide for Cleaning', titleHi: 'सफाई के लिए प्राइसिंग गाइड', content: '1BHK: ₹500-800, 2BHK: ₹800-1200, 3BHK: ₹1200-1800. Deep cleaning: Add 50%.' },
    { id: 2, type: 'guide', title: 'Supplies Checklist', titleHi: 'सामान की सूची', content: 'Brooms, mops, dusters, cleaning solutions, gloves, masks. Initial investment: ₹2000-3000.' },
    { id: 3, type: 'guide', title: 'Safety Guidelines', titleHi: 'सुरक्षा दिशानिर्देश', content: 'Always wear gloves with chemicals, good ventilation, never mix bleach with other cleaners.' },
    { id: 4, type: 'guide', title: 'Getting Regular Clients', titleHi: 'नियमित ग्राहक कैसे पाएं', content: 'Offer weekly packages at discount, be punctual always, small gifts on festivals, ask for referrals.' },
    { id: 5, type: 'guide', title: 'Time Management Tips', titleHi: 'समय प्रबंधन टिप्स', content: 'Group nearby clients on same day, keep supplies ready, arrive 5 min early, efficient cleaning routine.' },
  ],
};

const Resources = () => {
  const { userProfile } = useAuth();
  const { t, language } = useLanguage();

  const [resources, setResources] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(userProfile?.preferredSkill || 'cooking');
  const [loading, setLoading] = useState(true);

  const skills = [
    { id: 'cooking', name: t('skill.cooking'), icon: ChefHat, color: 'orange' },
    { id: 'stitching', name: t('skill.stitching'), icon: Scissors, color: 'pink' },
    { id: 'repairing', name: t('skill.repairing'), icon: Wrench, color: 'blue' },
    { id: 'teaching', name: t('skill.teaching'), icon: GraduationCap, color: 'emerald' },
    { id: 'cleaning', name: t('skill.cleaning'), icon: Sparkles, color: 'purple' },
  ];

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setResources(staticResources[selectedSkill] || []);
      setLoading(false);
    }, 300);
  }, [selectedSkill]);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return Video;
      case 'guide': return FileText;
      default: return LinkIcon;
    }
  };

  const selectedSkillData = skills.find(s => s.id === selectedSkill);

  return (
    <div className="page-container">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="page-title mb-2 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-400" />
            {t('nav.resources')}
          </h1>
          <p className="text-zinc-400">Guides, tutorials, and links to help you earn more</p>
        </motion.div>

        {/* Skill Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {skills.map(skill => (
            <button
              key={skill.id}
              onClick={() => setSelectedSkill(skill.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                selectedSkill === skill.id
                  ? `bg-${skill.color}-500/20 text-${skill.color}-400 border border-${skill.color}-500/30`
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10 border border-transparent'
              }`}
            >
              <skill.icon className="w-4 h-4" />
              {skill.name}
            </button>
          ))}
        </motion.div>

        {/* Resources List */}
        {loading ? (
          <div className="text-center py-12">
            <motion.div
              className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        ) : (
          <div className="space-y-4">
            {resources.map((resource, index) => {
              const TypeIcon = getTypeIcon(resource.type);
              const title = language === 'hi' && resource.titleHi ? resource.titleHi : resource.title;
              const content = language === 'hi' && resource.contentHi ? resource.contentHi : resource.content;

              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card p-5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-${selectedSkillData?.color}-500/20 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <TypeIcon className={`w-6 h-6 text-${selectedSkillData?.color}-400`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
                      {content && (
                        <p className="text-zinc-400 text-sm mb-3">{content}</p>
                      )}
                      {resource.url && (
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm font-medium"
                        >
                          Open Link <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {resources.length === 0 && (
              <div className="card p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No resources yet</h3>
                <p className="text-zinc-400">Resources for this skill coming soon!</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Resources;

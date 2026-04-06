import React, { useState } from 'react';
import { 
  Rocket, CheckCircle2, Circle, ChevronDown, ChevronUp,
  Phone, Users, IndianRupee, MessageCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

const GettingStartedGuide = () => {
  const { milestones } = useAuth();
  const { language } = useLanguage();
  const [expanded, setExpanded] = useState(true);
  const [completedSteps, setCompletedSteps] = useState(() => {
    const saved = localStorage.getItem('earnify_getting_started');
    return saved ? JSON.parse(saved) : [];
  });

  const hasFirstEarning = milestones.some(m => m.type === 'first_earning');
  const effectiveCompleted = hasFirstEarning 
    ? [...new Set([...completedSteps, 'first_earning'])]
    : completedSteps;

  const steps = [
    {
      id: 'tell_family',
      title: language === 'hi' ? 'परिवार को बताएं' : 'Tell Your Family',
      description: language === 'hi' 
        ? 'अपने परिवार और दोस्तों को बताएं।'
        : 'Tell family and friends.',
      action: null
    },
    {
      id: 'first_customer',
      title: language === 'hi' ? 'पहले 3 ग्राहक खोजें' : 'Find First 3 Customers',
      description: language === 'hi'
        ? 'पड़ोसी, रिश्तेदार, या सोसाइटी में पूछें।'
        : 'Ask neighbors, relatives, or society.',
      action: { path: '/resources', label: language === 'hi' ? 'टिप्स देखें' : 'See Tips' }
    },
    {
      id: 'set_price',
      title: language === 'hi' ? 'सही कीमत तय करें' : 'Set Your Price',
      description: language === 'hi'
        ? 'अपनी Earning Plan में रेट देखें।'
        : 'Check your Earning Plan.',
      action: { path: '/earning-plan', label: language === 'hi' ? 'प्लान देखें' : 'View Plan' }
    },
    {
      id: 'whatsapp_status',
      title: language === 'hi' ? 'WhatsApp पर बताएं' : 'Post on WhatsApp',
      description: language === 'hi'
        ? 'WhatsApp स्टेटस पर फोटो डालें।'
        : 'Post on WhatsApp status.',
      action: null
    },
    {
      id: 'first_earning',
      title: language === 'hi' ? 'पहली कमाई करें! 🎉' : 'Make First Earning! 🎉',
      description: language === 'hi'
        ? 'चाहे ₹50 हो या ₹500!'
        : 'Whether ₹50 or ₹500!',
      action: { path: '/dashboard', label: language === 'hi' ? 'लॉग करें' : 'Log' }
    },
  ];

  const toggleStep = (stepId) => {
    const newCompleted = effectiveCompleted.includes(stepId)
      ? effectiveCompleted.filter(id => id !== stepId)
      : [...effectiveCompleted, stepId];
    setCompletedSteps(newCompleted);
    localStorage.setItem('earnify_getting_started', JSON.stringify(newCompleted));
  };

  const progress = Math.round((effectiveCompleted.length / steps.length) * 100);
  if (progress === 100) return null;

  return (
    <div className="card rounded-2xl overflow-hidden border-amber-500/20">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 flex items-center justify-between hover:bg-zinc-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
            <Rocket className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-white">
              {language === 'hi' ? 'शुरुआत कैसे करें' : 'Getting Started'}
            </h3>
            <p className="text-sm text-zinc-400">
              {effectiveCompleted.length}/{steps.length} done
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden hidden sm:block">
            <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500" style={{ width: `${progress}%` }} />
          </div>
          {expanded ? <ChevronUp className="w-5 h-5 text-zinc-400" /> : <ChevronDown className="w-5 h-5 text-zinc-400" />}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-3">
          {steps.map((step) => {
            const isCompleted = effectiveCompleted.includes(step.id);
            return (
              <div key={step.id} className={`flex gap-3 p-3 rounded-xl ${isCompleted ? 'bg-amber-500/10' : 'bg-zinc-800/50'}`}>
                <button onClick={() => toggleStep(step.id)} className="flex-shrink-0">
                  {isCompleted ? <CheckCircle2 className="w-5 h-5 text-amber-400" /> : <Circle className="w-5 h-5 text-zinc-500" />}
                </button>
                <div className="flex-1">
                  <p className={`font-medium ${isCompleted ? 'text-amber-400' : 'text-white'}`}>{step.title}</p>
                  <p className="text-sm text-zinc-400">{step.description}</p>
                  {step.action && !isCompleted && (
                    <Link to={step.action.path} className="text-sm text-amber-400">{step.action.label} →</Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GettingStartedGuide;

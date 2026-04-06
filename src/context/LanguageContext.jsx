import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translation data
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.earningPlan': 'Earning Plan',
    'nav.progress': 'Progress',
    'nav.community': 'Community',
    'nav.resources': 'Resources',
    'nav.mentorship': 'Mentorship',
    'nav.profile': 'Profile',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',

    // Landing Page
    'landing.hero.title': 'Turn Your Skills Into Income',
    'landing.hero.subtitle': 'Join thousands of people earning from cooking, stitching, teaching, repairing & more',
    'landing.cta': 'Start Earning Today',
    'landing.stats.members': 'Members',
    'landing.stats.earning': 'Earning',
    'landing.howItWorks': 'How It Works',
    'landing.step1': 'Select Your Skill',
    'landing.step2': 'Get Your Earning Plan',
    'landing.step3': 'Start Making Money',

    // Auth
    'auth.login': 'Login',
    'auth.register': 'Create Account',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.name': 'Full Name',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'auth.signUp': 'Sign Up',
    'auth.signIn': 'Sign In',

    // Onboarding
    'onboarding.welcome': 'Welcome to Earnify!',
    'onboarding.selectSkill': 'What skill do you have?',
    'onboarding.selectCity': 'Which city are you in?',
    'onboarding.selectExperience': 'What is your experience level?',
    'onboarding.continue': 'Continue',
    'onboarding.finish': 'Start My Journey',

    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.yourProgress': 'Your Progress',
    'dashboard.thisWeek': 'This Week',
    'dashboard.totalEarned': 'Total Earned',
    'dashboard.milestones': 'Milestones',
    'dashboard.quickActions': 'Quick Actions',
    'dashboard.logEarnings': 'Log Earnings',
    'dashboard.viewPlan': 'View Earning Plan',
    'dashboard.findMentor': 'Find a Mentor',

    // Milestones
    'milestone.firstEarning': 'First Earning',
    'milestone.firstEarningDesc': 'Celebrate your first income!',
    'milestone.celebrate': 'Celebrate!',
    'milestone.markComplete': 'Mark as Complete',

    // Community
    'community.title': 'Community Wall',
    'community.shareWin': 'Share Your Win',
    'community.wins': 'Wins',
    'community.tips': 'Tips',
    'community.all': 'All',

    // Progress
    'progress.title': 'Your Progress',
    'progress.logWeekly': 'Log This Week',
    'progress.earnings': 'Earnings',
    'progress.customers': 'Customers',
    'progress.growth': 'Growth',

    // Resources
    'resources.title': 'Resources',
    'resources.forYou': 'For Your Skill',
    'resources.guides': 'Guides',
    'resources.videos': 'Videos',

    // Mentorship
    'mentorship.title': 'Mentorship',
    'mentorship.findMentor': 'Find a Mentor',
    'mentorship.becomeMentor': 'Become a Mentor',
    'mentorship.connect': 'Connect',

    // Skills
    'skill.cooking': 'Cooking',
    'skill.stitching': 'Stitching & Tailoring',
    'skill.repairing': 'Repairing',
    'skill.teaching': 'Teaching',
    'skill.cleaning': 'Cleaning',

    // Experience Levels
    'experience.beginner': 'Beginner',
    'experience.intermediate': 'Intermediate',
    'experience.experienced': 'Experienced',
    'experience.expert': 'Expert',

    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.submit': 'Submit',
    'common.loading': 'Loading...',
    'common.success': 'Success!',
    'common.error': 'Error',
  },

  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.earningPlan': 'कमाई योजना',
    'nav.progress': 'प्रगति',
    'nav.community': 'समुदाय',
    'nav.resources': 'संसाधन',
    'nav.mentorship': 'मार्गदर्शन',
    'nav.profile': 'प्रोफाइल',
    'nav.settings': 'सेटिंग्स',
    'nav.logout': 'लॉग आउट',

    // Landing Page
    'landing.hero.title': 'अपने हुनर से कमाई शुरू करें',
    'landing.hero.subtitle': 'हजारों लोग खाना बनाना, सिलाई, पढ़ाना, मरम्मत और अन्य कौशल से कमाई कर रहे हैं',
    'landing.cta': 'आज ही शुरू करें',
    'landing.stats.members': 'सदस्य',
    'landing.stats.earning': 'कमाई कर रहे हैं',
    'landing.howItWorks': 'कैसे काम करता है',
    'landing.step1': 'अपना कौशल चुनें',
    'landing.step2': 'अपनी कमाई योजना पाएं',
    'landing.step3': 'पैसा कमाना शुरू करें',

    // Auth
    'auth.login': 'लॉगिन',
    'auth.register': 'खाता बनाएं',
    'auth.email': 'ईमेल',
    'auth.password': 'पासवर्ड',
    'auth.confirmPassword': 'पासवर्ड की पुष्टि करें',
    'auth.name': 'पूरा नाम',
    'auth.forgotPassword': 'पासवर्ड भूल गए?',
    'auth.noAccount': 'खाता नहीं है?',
    'auth.hasAccount': 'पहले से खाता है?',
    'auth.signUp': 'साइन अप करें',
    'auth.signIn': 'साइन इन करें',

    // Onboarding
    'onboarding.welcome': 'Earnify में आपका स्वागत है!',
    'onboarding.selectSkill': 'आपके पास कौन सा कौशल है?',
    'onboarding.selectCity': 'आप किस शहर में हैं?',
    'onboarding.selectExperience': 'आपका अनुभव स्तर क्या है?',
    'onboarding.continue': 'आगे बढ़ें',
    'onboarding.finish': 'मेरी यात्रा शुरू करें',

    // Dashboard
    'dashboard.welcome': 'वापसी पर स्वागत है',
    'dashboard.yourProgress': 'आपकी प्रगति',
    'dashboard.thisWeek': 'इस हफ्ते',
    'dashboard.totalEarned': 'कुल कमाई',
    'dashboard.milestones': 'उपलब्धियां',
    'dashboard.quickActions': 'त्वरित कार्य',
    'dashboard.logEarnings': 'कमाई दर्ज करें',
    'dashboard.viewPlan': 'कमाई योजना देखें',
    'dashboard.findMentor': 'मार्गदर्शक खोजें',

    // Milestones
    'milestone.firstEarning': 'पहली कमाई',
    'milestone.firstEarningDesc': 'अपनी पहली आय का जश्न मनाएं!',
    'milestone.celebrate': 'जश्न मनाएं!',
    'milestone.markComplete': 'पूर्ण के रूप में चिह्नित करें',

    // Community
    'community.title': 'समुदाय दीवार',
    'community.shareWin': 'अपनी जीत साझा करें',
    'community.wins': 'जीत',
    'community.tips': 'सुझाव',
    'community.all': 'सभी',

    // Progress
    'progress.title': 'आपकी प्रगति',
    'progress.logWeekly': 'इस हफ्ते की कमाई दर्ज करें',
    'progress.earnings': 'कमाई',
    'progress.customers': 'ग्राहक',
    'progress.growth': 'वृद्धि',

    // Resources
    'resources.title': 'संसाधन',
    'resources.forYou': 'आपके कौशल के लिए',
    'resources.guides': 'गाइड',
    'resources.videos': 'वीडियो',

    // Mentorship
    'mentorship.title': 'मार्गदर्शन',
    'mentorship.findMentor': 'मार्गदर्शक खोजें',
    'mentorship.becomeMentor': 'मार्गदर्शक बनें',
    'mentorship.connect': 'जुड़ें',

    // Skills
    'skill.cooking': 'खाना बनाना',
    'skill.stitching': 'सिलाई',
    'skill.repairing': 'मरम्मत',
    'skill.teaching': 'पढ़ाना',
    'skill.cleaning': 'सफाई',

    // Experience Levels
    'experience.beginner': 'शुरुआती',
    'experience.intermediate': 'मध्यम',
    'experience.experienced': 'अनुभवी',
    'experience.expert': 'विशेषज्ञ',

    // Common
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.delete': 'हटाएं',
    'common.edit': 'संपादित करें',
    'common.submit': 'जमा करें',
    'common.loading': 'लोड हो रहा है...',
    'common.success': 'सफल!',
    'common.error': 'त्रुटि',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Get saved language or default to 'en'
    return localStorage.getItem('earnify_language') || 'en';
  });

  // Save language preference
  useEffect(() => {
    localStorage.setItem('earnify_language', language);
  }, [language]);

  // Translation function
  const t = (key) => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  // Switch language
  const switchLanguage = (lang) => {
    if (lang === 'en' || lang === 'hi') {
      setLanguage(lang);
    }
  };

  // Toggle between languages
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const value = {
    language,
    switchLanguage,
    toggleLanguage,
    t,
    isHindi: language === 'hi',
    isEnglish: language === 'en'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;

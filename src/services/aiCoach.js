/**
 * AI Coach Service - Earnify
 * Provides intelligent recommendations, income predictions, and personalized guidance
 * Uses rule-based AI and statistical analysis for offline-first approach
 */

// City tier classification for income adjustment
const cityTiers = {
  tier1: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune'],
  tier2: ['Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Nagpur', 'Indore', 'Bhopal', 'Surat', 'Vadodara', 'Coimbatore'],
  tier3: ['Nashik', 'Aurangabad', 'Jodhpur', 'Raipur', 'Guwahati', 'Ranchi', 'Patna', 'Varanasi', 'Allahabad']
};

const getCityTier = (city) => {
  if (cityTiers.tier1.includes(city)) return 1;
  if (cityTiers.tier2.includes(city)) return 2;
  return 3;
};

const cityMultiplier = {
  1: 1.0,
  2: 0.8,
  3: 0.65
};

// Experience level multipliers
const experienceMultipliers = {
  beginner: 0.6,
  intermediate: 1.0,
  experienced: 1.3,
  expert: 1.6
};

// Skill demand data (simulated market analysis)
const skillDemandData = {
  cooking: {
    baseScore: 85,
    growth: 'high',
    competition: 'medium',
    seasonalPeak: ['October', 'November', 'December', 'January'],
    successStories: 847,
    avgFirstEarning: 3500
  },
  stitching: {
    baseScore: 78,
    growth: 'medium',
    competition: 'low',
    seasonalPeak: ['September', 'October', 'March', 'April'],
    successStories: 523,
    avgFirstEarning: 4200
  },
  teaching: {
    baseScore: 92,
    growth: 'very-high',
    competition: 'medium',
    seasonalPeak: ['April', 'May', 'June', 'July'],
    successStories: 1234,
    avgFirstEarning: 5000
  },
  cleaning: {
    baseScore: 70,
    growth: 'steady',
    competition: 'low',
    seasonalPeak: ['October', 'November', 'March', 'April'],
    successStories: 392,
    avgFirstEarning: 3000
  },
  repairing: {
    baseScore: 82,
    growth: 'high',
    competition: 'medium',
    seasonalPeak: ['May', 'June', 'November', 'December'],
    successStories: 618,
    avgFirstEarning: 4500
  }
};

// AI Coach Messages
const coachMessages = {
  greeting: [
    "Hi {name}! I'm your AI Coach. Let me help you maximize your earnings! 🚀",
    "Welcome back, {name}! Ready to boost your income today? 💪",
    "Great to see you, {name}! I have some personalized tips for you! ✨"
  ],
  encouragement: [
    "You're making great progress! Keep going! 🌟",
    "Every expert was once a beginner. You're on the right path!",
    "Small steps lead to big achievements. Stay consistent!",
    "Your dedication is inspiring! The results will follow."
  ],
  firstWeek: [
    "Focus on getting your first 3 customers this week.",
    "Start by telling at least 20 people about your service.",
    "Quality matters more than quantity at the start.",
    "Document everything - it helps build trust!"
  ],
  growth: [
    "Consider raising your prices by 10% - you've earned it!",
    "Time to expand? Try reaching nearby areas.",
    "Happy customers = referrals. Ask for testimonials!",
    "Think about adding a premium service option."
  ]
};

/**
 * Get personalized AI recommendations based on user profile
 */
export const getPersonalizedRecommendations = (userProfile, progressData = []) => {
  const { preferredSkill, experienceLevel, city } = userProfile;
  const skillData = skillDemandData[preferredSkill] || skillDemandData.cooking;
  const cityTier = getCityTier(city);
  
  const recommendations = [];
  
  // Analyze progress
  const totalEarnings = progressData.reduce((sum, w) => sum + (w.earnings || 0), 0);
  const weeksActive = progressData.length;
  const avgWeeklyEarning = weeksActive > 0 ? totalEarnings / weeksActive : 0;
  
  // Recommendation 1: Skill-specific advice
  if (skillData.growth === 'very-high' || skillData.growth === 'high') {
    recommendations.push({
      type: 'opportunity',
      priority: 'high',
      icon: 'TrendingUp',
      title: 'High Demand Alert!',
      message: `${preferredSkill.charAt(0).toUpperCase() + preferredSkill.slice(1)} is in high demand in ${city}. Great time to expand!`,
      action: 'View Opportunities'
    });
  }
  
  // Recommendation 2: Experience-based
  if (experienceLevel === 'beginner') {
    recommendations.push({
      type: 'tip',
      priority: 'high',
      icon: 'Lightbulb',
      title: 'Pro Tip for Beginners',
      message: 'Start with friends and family to build confidence and get testimonials.',
      action: 'See Action Plan'
    });
  } else if (experienceLevel === 'experienced' || experienceLevel === 'expert') {
    recommendations.push({
      type: 'growth',
      priority: 'medium',
      icon: 'Rocket',
      title: 'Ready to Scale?',
      message: 'With your experience, consider training others or expanding your services.',
      action: 'Become a Mentor'
    });
  }
  
  // Recommendation 3: Location-based
  if (cityTier === 1) {
    recommendations.push({
      type: 'market',
      priority: 'medium',
      icon: 'MapPin',
      title: 'Metro Advantage',
      message: `${city} has high earning potential. Focus on premium services!`,
      action: 'View Pricing Guide'
    });
  } else if (cityTier === 3) {
    recommendations.push({
      type: 'market',
      priority: 'medium',
      icon: 'MapPin',
      title: 'Local Market Insight',
      message: 'Lower competition in your area means easier customer acquisition!',
      action: 'Find Customers'
    });
  }
  
  // Recommendation 4: Progress-based
  if (weeksActive === 0) {
    recommendations.push({
      type: 'action',
      priority: 'high',
      icon: 'Play',
      title: 'Start Your Journey!',
      message: 'Log your first earning to unlock personalized growth insights.',
      action: 'Log Earnings'
    });
  } else if (weeksActive > 0 && weeksActive < 4) {
    recommendations.push({
      type: 'motivation',
      priority: 'medium',
      icon: 'Star',
      title: 'Building Momentum',
      message: `You've earned ₹${totalEarnings.toLocaleString()} so far. Keep the consistency!`,
      action: 'Set Weekly Goal'
    });
  } else if (avgWeeklyEarning > 5000) {
    recommendations.push({
      type: 'achievement',
      priority: 'low',
      icon: 'Trophy',
      title: 'Star Performer!',
      message: 'Your average weekly earning is above ₹5,000. Consider premium positioning!',
      action: 'Upgrade Strategy'
    });
  }
  
  // Seasonal recommendation
  const currentMonth = new Date().toLocaleString('default', { month: 'long' });
  if (skillData.seasonalPeak.includes(currentMonth)) {
    recommendations.push({
      type: 'seasonal',
      priority: 'high',
      icon: 'Zap',
      title: 'Peak Season Alert!',
      message: `This is a peak month for ${preferredSkill}. Maximize your availability!`,
      action: 'Plan Schedule'
    });
  }
  
  return recommendations.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  }).slice(0, 4);
};

/**
 * Predict income based on user inputs
 */
export const predictIncome = (userProfile, hoursPerDay = 4, daysPerWeek = 6) => {
  const { preferredSkill, experienceLevel, city } = userProfile;
  
  // Base hourly rates by skill
  const baseHourlyRates = {
    cooking: 150,
    stitching: 120,
    teaching: 200,
    cleaning: 100,
    repairing: 180
  };
  
  const baseRate = baseHourlyRates[preferredSkill] || 150;
  const expMultiplier = experienceMultipliers[experienceLevel] || 1;
  const cityMult = cityMultiplier[getCityTier(city)];
  
  // Calculate adjusted hourly rate
  const adjustedRate = baseRate * expMultiplier * cityMult;
  
  // Add variability for realistic predictions
  const lowMultiplier = 0.7;
  const highMultiplier = 1.4;
  
  const weeklyHours = hoursPerDay * daysPerWeek;
  const monthlyHours = weeklyHours * 4;
  
  // Calculate income ranges
  const dailyIncome = {
    low: Math.round(adjustedRate * hoursPerDay * lowMultiplier),
    expected: Math.round(adjustedRate * hoursPerDay),
    high: Math.round(adjustedRate * hoursPerDay * highMultiplier)
  };
  
  const weeklyIncome = {
    low: Math.round(adjustedRate * weeklyHours * lowMultiplier),
    expected: Math.round(adjustedRate * weeklyHours),
    high: Math.round(adjustedRate * weeklyHours * highMultiplier)
  };
  
  const monthlyIncome = {
    low: Math.round(adjustedRate * monthlyHours * lowMultiplier),
    expected: Math.round(adjustedRate * monthlyHours),
    high: Math.round(adjustedRate * monthlyHours * highMultiplier)
  };
  
  // Calculate confidence score
  const confidence = calculateConfidenceScore(preferredSkill, experienceLevel, city);
  
  // Time to reach milestones
  const milestones = {
    firstCustomer: experienceLevel === 'beginner' ? '1-2 weeks' : '2-3 days',
    first5k: Math.ceil(5000 / weeklyIncome.expected) + ' weeks',
    first10k: Math.ceil(10000 / monthlyIncome.expected) + ' months',
    first1L: Math.ceil(100000 / monthlyIncome.expected) + ' months'
  };
  
  return {
    hourlyRate: adjustedRate,
    daily: dailyIncome,
    weekly: weeklyIncome,
    monthly: monthlyIncome,
    confidence,
    milestones,
    factors: {
      skill: preferredSkill,
      experience: experienceLevel,
      city: city,
      cityTier: getCityTier(city)
    }
  };
};

/**
 * Calculate confidence score for predictions
 */
const calculateConfidenceScore = (skill, experience, city) => {
  let score = 70; // Base confidence
  
  // Skill demand factor
  const skillData = skillDemandData[skill];
  if (skillData) {
    if (skillData.growth === 'very-high') score += 10;
    else if (skillData.growth === 'high') score += 7;
    else if (skillData.growth === 'medium') score += 5;
    
    if (skillData.competition === 'low') score += 8;
    else if (skillData.competition === 'medium') score += 5;
  }
  
  // Experience factor
  if (experience === 'expert') score += 10;
  else if (experience === 'experienced') score += 7;
  else if (experience === 'intermediate') score += 5;
  
  // Location factor
  const tier = getCityTier(city);
  if (tier === 1) score += 5;
  else if (tier === 2) score += 3;
  
  return Math.min(score, 95); // Cap at 95%
};

/**
 * Get market demand analysis
 */
export const getMarketDemand = (skill, city) => {
  const skillData = skillDemandData[skill] || skillDemandData.cooking;
  const cityTier = getCityTier(city);
  
  // Adjust demand based on city tier
  let demandScore = skillData.baseScore;
  if (cityTier === 1) demandScore += 10;
  else if (cityTier === 3) demandScore -= 5;
  
  demandScore = Math.min(Math.max(demandScore, 0), 100);
  
  // Competition analysis
  const competitionLevel = skillData.competition === 'low' ? 25 : 
                           skillData.competition === 'medium' ? 50 : 75;
  
  // Opportunity score (high demand + low competition = high opportunity)
  const opportunityScore = Math.round((demandScore + (100 - competitionLevel)) / 2);
  
  return {
    demandScore,
    competitionLevel,
    opportunityScore,
    growth: skillData.growth,
    seasonalPeak: skillData.seasonalPeak,
    successStories: skillData.successStories,
    avgFirstEarning: skillData.avgFirstEarning,
    insight: generateMarketInsight(skill, demandScore, competitionLevel, city)
  };
};

/**
 * Generate market insight text
 */
const generateMarketInsight = (skill, demand, competition, city) => {
  const skillName = skill.charAt(0).toUpperCase() + skill.slice(1);
  
  if (demand > 80 && competition < 40) {
    return `Great news! ${skillName} has high demand and low competition in ${city}. This is an excellent time to start!`;
  } else if (demand > 70 && competition < 60) {
    return `${skillName} services are in good demand in ${city}. Focus on quality to stand out from competitors.`;
  } else if (demand > 60) {
    return `There's steady demand for ${skillName} in ${city}. Building a reputation will be key to your success.`;
  } else {
    return `${skillName} market in ${city} is developing. Early entry means less competition - a strategic advantage!`;
  }
};

/**
 * Generate smart goals based on user's progress
 */
export const generateSmartGoals = (userProfile, progressData = []) => {
  const weeksActive = progressData.length;
  const totalEarnings = progressData.reduce((sum, w) => sum + (w.earnings || 0), 0);
  const avgWeekly = weeksActive > 0 ? totalEarnings / weeksActive : 0;
  const lastWeekEarning = progressData[0]?.earnings || 0;
  
  const goals = [];
  
  // Week 1 goals (no data)
  if (weeksActive === 0) {
    goals.push({
      id: 'first-customer',
      type: 'milestone',
      title: 'Get Your First Customer',
      target: 1,
      unit: 'customer',
      timeframe: 'This Week',
      tips: ['Tell 20 people about your service', 'Offer a first-time discount', 'Post on WhatsApp status'],
      priority: 'high'
    });
    
    goals.push({
      id: 'first-earning',
      type: 'income',
      title: 'Earn Your First ₹500',
      target: 500,
      unit: '₹',
      timeframe: 'This Week',
      tips: ['Focus on quick services', 'Ask for referrals after serving', 'Create a simple price list'],
      priority: 'high'
    });
  }
  
  // Early stage goals (1-4 weeks)
  else if (weeksActive < 4) {
    const targetIncrease = Math.max(500, Math.round(lastWeekEarning * 0.2));
    goals.push({
      id: 'weekly-growth',
      type: 'income',
      title: `Earn ₹${(lastWeekEarning + targetIncrease).toLocaleString()} This Week`,
      target: lastWeekEarning + targetIncrease,
      current: lastWeekEarning,
      unit: '₹',
      timeframe: 'This Week',
      tips: ['Increase working hours by 1', 'Reach out to 5 new potential customers', 'Ask 3 existing customers for referrals'],
      priority: 'high'
    });
    
    goals.push({
      id: 'regulars',
      type: 'milestone',
      title: 'Build 5 Regular Customers',
      target: 5,
      unit: 'customers',
      timeframe: 'This Month',
      tips: ['Provide excellent service', 'Be reliable and on-time', 'Remember preferences'],
      priority: 'medium'
    });
  }
  
  // Growth stage (4+ weeks)
  else {
    const targetMonthly = Math.round(avgWeekly * 4 * 1.25); // 25% growth target
    goals.push({
      id: 'monthly-target',
      type: 'income',
      title: `Reach ₹${targetMonthly.toLocaleString()}/month`,
      target: targetMonthly,
      current: Math.round(avgWeekly * 4),
      unit: '₹',
      timeframe: 'This Month',
      tips: ['Consider premium services', 'Expand to new areas', 'Build online presence'],
      priority: 'high'
    });
    
    if (avgWeekly > 3000) {
      goals.push({
        id: 'mentorship',
        type: 'growth',
        title: 'Become a Mentor',
        target: 1,
        unit: 'milestone',
        timeframe: 'This Month',
        tips: ['Share your journey on community', 'Help one beginner start', 'Build your network'],
        priority: 'medium'
      });
    }
  }
  
  // Always include a learning goal
  goals.push({
    id: 'skill-upgrade',
    type: 'learning',
    title: 'Learn 1 New Technique',
    target: 1,
    unit: 'skill',
    timeframe: 'This Week',
    tips: ['Watch YouTube tutorials', 'Visit Resources section', 'Practice daily'],
    priority: 'low'
  });
  
  return goals;
};

/**
 * Generate learning path based on skill and level
 */
export const generateLearningPath = (skill, experienceLevel) => {
  const learningPaths = {
    cooking: {
      beginner: [
        { title: 'Basic Hygiene & Food Safety', duration: '1 day', type: 'essential', completed: false },
        { title: 'Master 5 Popular Dishes', duration: '1 week', type: 'skill', completed: false },
        { title: 'Packaging & Presentation', duration: '2 days', type: 'business', completed: false },
        { title: 'Pricing Your Services', duration: '1 day', type: 'business', completed: false },
        { title: 'Customer Communication', duration: '2 days', type: 'soft-skill', completed: false }
      ],
      intermediate: [
        { title: 'Regional Cuisines', duration: '2 weeks', type: 'skill', completed: false },
        { title: 'Bulk Cooking Techniques', duration: '1 week', type: 'skill', completed: false },
        { title: 'FSSAI Registration', duration: '1 day', type: 'business', completed: false },
        { title: 'Social Media Marketing', duration: '3 days', type: 'marketing', completed: false }
      ],
      experienced: [
        { title: 'Catering Management', duration: '1 week', type: 'business', completed: false },
        { title: 'Team Building', duration: '1 week', type: 'leadership', completed: false },
        { title: 'Cloud Kitchen Setup', duration: '2 weeks', type: 'expansion', completed: false }
      ]
    },
    teaching: {
      beginner: [
        { title: 'Curriculum Design Basics', duration: '3 days', type: 'essential', completed: false },
        { title: 'Student Engagement Techniques', duration: '1 week', type: 'skill', completed: false },
        { title: 'Online Teaching Tools', duration: '2 days', type: 'tech', completed: false },
        { title: 'Assessment Methods', duration: '2 days', type: 'skill', completed: false }
      ],
      intermediate: [
        { title: 'Advanced Pedagogy', duration: '1 week', type: 'skill', completed: false },
        { title: 'Creating Video Content', duration: '1 week', type: 'marketing', completed: false },
        { title: 'Batch Management', duration: '3 days', type: 'business', completed: false }
      ]
    },
    stitching: {
      beginner: [
        { title: 'Measurement Techniques', duration: '2 days', type: 'essential', completed: false },
        { title: 'Basic Alterations', duration: '1 week', type: 'skill', completed: false },
        { title: 'Customer Sizing Guide', duration: '1 day', type: 'business', completed: false }
      ],
      intermediate: [
        { title: 'Designer Blouses', duration: '2 weeks', type: 'skill', completed: false },
        { title: 'Embroidery Basics', duration: '1 week', type: 'skill', completed: false },
        { title: 'Fashion Trends', duration: 'Ongoing', type: 'marketing', completed: false }
      ]
    },
    cleaning: {
      beginner: [
        { title: 'Cleaning Product Knowledge', duration: '1 day', type: 'essential', completed: false },
        { title: 'Surface-Specific Techniques', duration: '3 days', type: 'skill', completed: false },
        { title: 'Time Management', duration: '2 days', type: 'business', completed: false }
      ],
      intermediate: [
        { title: 'Deep Cleaning Methods', duration: '1 week', type: 'skill', completed: false },
        { title: 'Post-Construction Cleaning', duration: '1 week', type: 'skill', completed: false },
        { title: 'Team Coordination', duration: '3 days', type: 'leadership', completed: false }
      ]
    },
    repairing: {
      beginner: [
        { title: 'Basic Diagnostics', duration: '3 days', type: 'essential', completed: false },
        { title: 'Common Repairs', duration: '1 week', type: 'skill', completed: false },
        { title: 'Tool Handling Safety', duration: '1 day', type: 'essential', completed: false }
      ],
      intermediate: [
        { title: 'Advanced Troubleshooting', duration: '2 weeks', type: 'skill', completed: false },
        { title: 'Parts Sourcing', duration: '1 week', type: 'business', completed: false },
        { title: 'Customer Management', duration: '3 days', type: 'soft-skill', completed: false }
      ]
    }
  };
  
  const skillPath = learningPaths[skill] || learningPaths.cooking;
  const levelPath = skillPath[experienceLevel] || skillPath.beginner;
  
  // Add common modules
  const commonModules = [
    { title: 'WhatsApp Business Setup', duration: '1 hour', type: 'marketing', completed: false },
    { title: 'Basic Bookkeeping', duration: '2 days', type: 'business', completed: false }
  ];
  
  return [...levelPath, ...commonModules];
};

/**
 * Get success story templates based on similar profiles
 */
export const getSuccessStory = (skill, city, experienceLevel) => {
  const skillData = skillDemandData[skill] || skillDemandData.cooking;
  const cityTier = getCityTier(city);
  
  const baseEarning = skillData.avgFirstEarning * cityMultiplier[cityTier];
  const growthMonths = experienceLevel === 'beginner' ? 6 : 3;
  const targetEarning = baseEarning * 3;
  
  return {
    headline: `${skillData.successStories}+ people with ${skill} skills are earning on Earnify`,
    story: {
      start: `Started with ${skill} services in ${city}`,
      firstMonth: `First month earning: ₹${Math.round(baseEarning).toLocaleString()}`,
      growth: `After ${growthMonths} months: ₹${Math.round(targetEarning).toLocaleString()}/month`,
      keyActions: [
        'Started with personal network',
        'Got FSSAI/relevant certification',
        'Built WhatsApp customer base',
        'Asked for referrals consistently'
      ]
    },
    stats: {
      avgFirstEarning: Math.round(baseEarning),
      avgGrowthRate: '25-40% monthly',
      timeToRegulars: '2-4 weeks',
      successRate: '78%'
    }
  };
};

/**
 * Get AI coach message
 */
export const getCoachMessage = (type, userName = 'User') => {
  const messages = coachMessages[type] || coachMessages.encouragement;
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  return randomMessage.replace('{name}', userName);
};

/**
 * Analyze user's progress and provide insights
 */
export const analyzeProgress = (progressData = []) => {
  if (progressData.length === 0) {
    return {
      status: 'new',
      message: 'Start logging your earnings to get AI-powered insights!',
      trend: 'none',
      recommendations: ['Log your first earning', 'Set a weekly goal', 'Connect with a mentor']
    };
  }
  
  const earnings = progressData.map(w => w.earnings || 0);
  const recent = earnings.slice(0, 4);
  const older = earnings.slice(4, 8);
  
  const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const olderAvg = older.length > 0 ? older.reduce((a, b) => a + b, 0) / older.length : recentAvg;
  
  const growthRate = olderAvg > 0 ? ((recentAvg - olderAvg) / olderAvg * 100) : 0;
  
  let status, message, trend;
  
  if (growthRate > 20) {
    status = 'excellent';
    trend = 'up';
    message = '🚀 Excellent growth! You\'re outperforming 80% of users in your category.';
  } else if (growthRate > 5) {
    status = 'good';
    trend = 'up';
    message = '📈 Good progress! Keep this momentum going.';
  } else if (growthRate > -5) {
    status = 'stable';
    trend = 'stable';
    message = '➡️ Stable earnings. Consider trying new strategies to grow.';
  } else {
    status = 'needs-attention';
    trend = 'down';
    message = '💡 Earnings dipped. Let\'s analyze and improve together.';
  }
  
  return {
    status,
    message,
    trend,
    growthRate: Math.round(growthRate),
    totalEarnings: earnings.reduce((a, b) => a + b, 0),
    avgWeekly: Math.round(recentAvg),
    recommendations: generateProgressRecommendations(status, recentAvg)
  };
};

const generateProgressRecommendations = (status, avgEarning) => {
  const baseRecs = {
    excellent: [
      'Consider raising your prices',
      'Expand to new areas',
      'Think about hiring help'
    ],
    good: [
      'Focus on getting more referrals',
      'Try one new service offering',
      'Build an online presence'
    ],
    stable: [
      'Reach out to past customers',
      'Offer a loyalty discount',
      'Increase your availability'
    ],
    'needs-attention': [
      'Review your pricing',
      'Ask customers for feedback',
      'Consider a promotional offer'
    ]
  };
  
  return baseRecs[status] || baseRecs.stable;
};

const aiCoachService = {
  getPersonalizedRecommendations,
  predictIncome,
  getMarketDemand,
  generateSmartGoals,
  generateLearningPath,
  getSuccessStory,
  getCoachMessage,
  analyzeProgress
};

export default aiCoachService;

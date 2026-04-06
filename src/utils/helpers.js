import { skillsDatabase, locationDemand, experienceMultipliers } from '../data/skillsData';

// Get location-specific data
export const getLocationData = (city) => {
  const normalizedCity = city.toLowerCase().replace(/\s+/g, '');
  return locationDemand[normalizedCity] || locationDemand.default;
};

// Calculate adjusted pricing based on location and experience
export const calculateAdjustedPricing = (basePricing, locationMultiplier, experienceMultiplier) => {
  const adjustedMin = Math.round(basePricing.min * locationMultiplier * experienceMultiplier);
  const adjustedMax = Math.round(basePricing.max * locationMultiplier * experienceMultiplier);
  const adjustedAvg = Math.round((adjustedMin + adjustedMax) / 2);
  return { min: adjustedMin, max: adjustedMax, avg: adjustedAvg };
};

// Get income paths for a skill with location and experience adjustments
export const getIncomePaths = (skillId, city, experienceLevel) => {
  const skillData = skillsDatabase[skillId];
  if (!skillData) return null;

  const locationData = getLocationData(city);
  const skillLocationData = locationData[skillId] || { demand: "Medium", competition: "Medium", avgPricing: 1.0 };
  const expMultiplier = experienceMultipliers[experienceLevel] || experienceMultipliers.intermediate;

  const adjustedPaths = skillData.incomePaths.map(path => {
    const dailyEarning = calculateAdjustedPricing(
      path.dailyEarning,
      skillLocationData.avgPricing,
      expMultiplier.pricing
    );
    const monthlyEarning = calculateAdjustedPricing(
      path.monthlyEarning,
      skillLocationData.avgPricing,
      expMultiplier.pricing
    );

    // Adjust feasibility based on demand and experience
    let adjustedFeasibility = path.feasibility + expMultiplier.feasibility;
    if (skillLocationData.demand === "Very High") adjustedFeasibility += 5;
    else if (skillLocationData.demand === "Low") adjustedFeasibility -= 10;
    adjustedFeasibility = Math.min(100, Math.max(0, adjustedFeasibility));

    return {
      ...path,
      dailyEarning,
      monthlyEarning,
      feasibility: Math.round(adjustedFeasibility),
      localDemand: skillLocationData.demand,
      competition: skillLocationData.competition
    };
  });

  return {
    ...skillData,
    incomePaths: adjustedPaths.sort((a, b) => b.feasibility - a.feasibility)
  };
};

// Format currency
export const formatCurrency = (amount) => {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}K`;
  }
  return `₹${amount}`;
};

// Get feasibility color
export const getFeasibilityColor = (score) => {
  if (score >= 85) return { bg: 'bg-green-100', text: 'text-green-700', fill: 'bg-green-500' };
  if (score >= 70) return { bg: 'bg-yellow-100', text: 'text-yellow-700', fill: 'bg-yellow-500' };
  if (score >= 50) return { bg: 'bg-orange-100', text: 'text-orange-700', fill: 'bg-orange-500' };
  return { bg: 'bg-red-100', text: 'text-red-700', fill: 'bg-red-500' };
};

// Get demand badge style - Dark theme optimized
export const getDemandStyle = (demand) => {
  switch (demand) {
    case "Very High":
      return { bg: 'bg-emerald-500/12', text: 'text-emerald-300', border: 'border-emerald-500/30' };
    case "High":
      return { bg: 'bg-sky-500/12', text: 'text-sky-300', border: 'border-sky-500/30' };
    case "Medium-High":
      return { bg: 'bg-cyan-500/12', text: 'text-cyan-300', border: 'border-cyan-500/30' };
    case "Medium":
      return { bg: 'bg-amber-500/12', text: 'text-amber-300', border: 'border-amber-500/30' };
    default:
      return { bg: 'bg-gray-500/12', text: 'text-gray-300', border: 'border-gray-500/30' };
  }
};

// Save results to localStorage
export const saveResults = (data) => {
  try {
    const saved = JSON.parse(localStorage.getItem('Earnify_results') || '[]');
    saved.unshift({
      ...data,
      savedAt: new Date().toISOString()
    });
    // Keep only last 10 results
    localStorage.setItem('Earnify_results', JSON.stringify(saved.slice(0, 10)));
    return true;
  } catch (e) {
    console.error('Error saving results:', e);
    return false;
  }
};

// Get saved results
export const getSavedResults = () => {
  try {
    return JSON.parse(localStorage.getItem('Earnify_results') || '[]');
  } catch (e) {
    return [];
  }
};

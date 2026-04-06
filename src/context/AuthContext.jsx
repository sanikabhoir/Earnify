import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  auth,
  getUserProfile,
  saveUserProfile,
  getWorkerByUserId,
  registerWithEmail,
  loginWithEmail,
  logoutUser,
  resetUserPassword,
  deleteUserAccount,
  completeOnboarding as firebaseCompleteOnboarding,
  getUserMilestones,
  getUserBadges,
  checkAndAwardBadges
} from '../firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [workerProfile, setWorkerProfile] = useState(null);
  const [milestones, setMilestones] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null); // 'seeker' | 'provider' | null

  // Initialize auth and listen for changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser && !firebaseUser.isAnonymous) {
        // Real authenticated user
        setUser(firebaseUser);

        // Load user profile, worker profile, milestones, and badges in parallel
        try {
          const [profile, worker, userMilestones, userBadges] = await Promise.all([
            getUserProfile(firebaseUser.uid),
            getWorkerByUserId(firebaseUser.uid),
            getUserMilestones(firebaseUser.uid),
            getUserBadges(firebaseUser.uid)
          ]);

          if (profile) {
            setUserProfile(profile);
            setUserRole(profile.role || null);
          }
          if (worker) {
            setWorkerProfile(worker);
          }
          setMilestones(userMilestones || []);
          setBadges(userBadges || []);

          // Check and award any new badges
          checkAndAwardBadges(firebaseUser.uid);
        } catch (error) {
          console.error('Error loading user data:', error);
        }
      } else if (firebaseUser && firebaseUser.isAnonymous) {
        // Anonymous user (for browsing without account)
        setUser(firebaseUser);
        setUserProfile(null);
        setWorkerProfile(null);
        setMilestones([]);
        setBadges([]);
      } else {
        // No user - clear all state
        setUser(null);
        setUserProfile(null);
        setWorkerProfile(null);
        setUserRole(null);
        setMilestones([]);
        setBadges([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ============================================
  // AUTHENTICATION METHODS
  // ============================================

  /**
   * Register new user with email/password
   */
  const register = async (email, password, userData = {}) => {
    try {
      setLoading(true);
      const result = await registerWithEmail(email, password, userData);
      setUser(result.user);
      setUserProfile(result.profile);
      return { success: true, user: result.user };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: getAuthErrorMessage(error.code) };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login with email/password
   */
  const login = async (email, password) => {
    try {
      setLoading(true);
      const result = await loginWithEmail(email, password);
      setUser(result.user);
      setUserProfile(result.profile);

      // Load additional data
      const [worker, userMilestones, userBadges] = await Promise.all([
        getWorkerByUserId(result.user.uid),
        getUserMilestones(result.user.uid),
        getUserBadges(result.user.uid)
      ]);

      if (worker) setWorkerProfile(worker);
      setMilestones(userMilestones || []);
      setBadges(userBadges || []);

      return { success: true, user: result.user, profile: result.profile };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: getAuthErrorMessage(error.code) };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout current user
   */
  const logout = async () => {
    try {
      await logoutUser();
      // Clear all state
      setUser(null);
      setUserProfile(null);
      setWorkerProfile(null);
      setUserRole(null);
      setMilestones([]);
      setBadges([]);
      // Clear localStorage
      localStorage.removeItem('userPreferences');
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  /**
   * Send password reset email
   */
  const resetPassword = async (email) => {
    try {
      await resetUserPassword(email);
      return { success: true };
    } catch (error) {
      console.error('Password reset error:', error);
      return { success: false, error: getAuthErrorMessage(error.code) };
    }
  };

  /**
   * Delete user account
   */
  const deleteAccount = async () => {
    try {
      if (!user) throw new Error('No user logged in');
      await deleteUserAccount(user.uid);
      // Clear all state
      setUser(null);
      setUserProfile(null);
      setWorkerProfile(null);
      setUserRole(null);
      setMilestones([]);
      setBadges([]);
      localStorage.clear();
      return { success: true };
    } catch (error) {
      console.error('Delete account error:', error);
      return { success: false, error: error.message };
    }
  };

  // ============================================
  // PROFILE METHODS
  // ============================================

  /**
   * Complete onboarding
   */
  const completeOnboarding = async (onboardingData) => {
    if (!user) return false;
    const success = await firebaseCompleteOnboarding(user.uid, onboardingData);
    if (success) {
      setUserProfile(prev => ({
        ...prev,
        preferredSkill: onboardingData.skill,
        city: onboardingData.city,
        experienceLevel: onboardingData.experience,
        onboardingComplete: true
      }));
    }
    return success;
  };

  /**
   * Set user role (seeker or provider)
   */
  const selectRole = async (role) => {
    setUserRole(role);
    if (user && !user.isAnonymous) {
      await saveUserProfile(user.uid, { role });
      setUserProfile(prev => ({ ...prev, role }));
    }
  };

  /**
   * Update user profile
   */
  const updateProfile = async (profileData) => {
    if (user && !user.isAnonymous) {
      const success = await saveUserProfile(user.uid, profileData);
      if (success) {
        setUserProfile(prev => ({ ...prev, ...profileData }));
      }
      return success;
    }
    return false;
  };

  /**
   * Set worker profile after registration
   */
  const setWorker = (worker) => {
    setWorkerProfile(worker);
  };

  /**
   * Refresh worker profile
   */
  const refreshWorkerProfile = async () => {
    if (user) {
      try {
        const updatedWorker = await getWorkerByUserId(user.uid);
        if (updatedWorker) {
          setWorkerProfile(updatedWorker);
        }
      } catch (error) {
        console.error('Error refreshing worker profile:', error);
      }
    }
  };

  /**
   * Refresh milestones
   */
  const refreshMilestones = async () => {
    if (user) {
      try {
        const updatedMilestones = await getUserMilestones(user.uid);
        setMilestones(updatedMilestones || []);
      } catch (error) {
        console.error('Error refreshing milestones:', error);
      }
    }
  };

  /**
   * Refresh badges
   */
  const refreshBadges = async () => {
    if (user) {
      try {
        await checkAndAwardBadges(user.uid);
        const updatedBadges = await getUserBadges(user.uid);
        setBadges(updatedBadges || []);
      } catch (error) {
        console.error('Error refreshing badges:', error);
      }
    }
  };

  /**
   * Refresh all user data (milestones, badges, profile)
   */
  const refreshUserData = async () => {
    if (user) {
      try {
        const [userMilestones, userBadges, profile] = await Promise.all([
          getUserMilestones(user.uid),
          getUserBadges(user.uid),
          getUserProfile(user.uid)
        ]);
        setMilestones(userMilestones || []);
        setBadges(userBadges || []);
        if (profile) setUserProfile(profile);
      } catch (error) {
        console.error('Error refreshing user data:', error);
      }
    }
  };

  /**
   * Clear role selection
   */
  const clearRole = () => {
    setUserRole(null);
  };

  /**
   * Update user preferences
   */
  const updatePreferences = async (preferences) => {
    try {
      const currentPrefs = JSON.parse(localStorage.getItem('userPreferences') || '{}');
      const updatedPrefs = { ...currentPrefs, ...preferences };
      localStorage.setItem('userPreferences', JSON.stringify(updatedPrefs));

      if (user && !user.isAnonymous) {
        await saveUserProfile(user.uid, { preferences: updatedPrefs });
        setUserProfile(prev => ({ ...prev, preferences: updatedPrefs }));
      }

      return true;
    } catch (error) {
      console.error('Error updating preferences:', error);
      return false;
    }
  };

  /**
   * Get user preferences
   */
  const getPreferences = () => {
    if (userProfile?.preferences) {
      return userProfile.preferences;
    }

    try {
      const stored = localStorage.getItem('userPreferences');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error reading preferences:', error);
    }

    return {
      lastSelectedCity: 'Mumbai',
      lastSelectedExperience: 'intermediate',
      preferredSkills: []
    };
  };

  // ============================================
  // HELPER FUNCTIONS
  // ============================================

  /**
   * Convert Firebase auth error codes to user-friendly messages
   */
  const getAuthErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'This email is already registered. Please login instead.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/operation-not-allowed':
        return 'Email/password login is not enabled.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/invalid-credential':
        return 'Invalid email or password.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.';
      default:
        return 'An error occurred. Please try again.';
    }
  };

  // ============================================
  // CONTEXT VALUE
  // ============================================

  const value = {
    // User state
    user,
    userProfile,
    workerProfile,
    milestones,
    badges,
    loading,
    userRole,

    // Auth methods
    register,
    login,
    logout,
    resetPassword,
    deleteAccount,

    // Profile methods
    completeOnboarding,
    selectRole,
    updateProfile,
    setWorker,
    refreshWorkerProfile,
    refreshMilestones,
    refreshBadges,
    refreshUserData,
    clearRole,
    updatePreferences,
    getPreferences,

    // Computed values
    isProvider: userRole === 'provider',
    isSeeker: userRole === 'seeker',
    isAuthenticated: !!user && !user.isAnonymous,
    isAnonymous: user?.isAnonymous || false,
    isAdmin: userProfile?.role === 'admin',
    isOnboarded: userProfile?.onboardingComplete || false,
    hasFirstEarning: milestones.some(m => m.type === 'first_earning')
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

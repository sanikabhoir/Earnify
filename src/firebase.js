import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, getDoc, doc, updateDoc, query, orderBy, limit, serverTimestamp, where, setDoc } from 'firebase/firestore';
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDPIkrtgXKa2e2uj7pvVw8FuXvPLdLTKRY",
  authDomain: "skill-to-income.firebaseapp.com",
  projectId: "skill-to-income",
  storageBucket: "skill-to-income.firebasestorage.app",
  messagingSenderId: "149281751062",
  appId: "1:149281751062:web:8af7afa02f29157b43f537",
  measurementId: "G-MXKG92W6WF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// ============================================
// ADMIN CONFIGURATION
// ============================================
// Only these emails can access admin dashboard
// Add your admin email here
const ADMIN_EMAILS = [
  'admin@earnify.com',
  'sanikabhoir@gmail.com'  // Add your email here
];

// Check if an email is an admin
export const isAdminEmail = (email) => {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
};

// ============================================
// USER PROFILE FUNCTIONS
// ============================================

// Create or update user profile
export const saveUserProfile = async (userId, profileData) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...profileData,
      updatedAt: serverTimestamp()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error('Error saving user profile:', error);
    return false;
  }
};

// Get user profile
export const getUserProfile = async (userId) => {
  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

// ============================================
// WORKER PROFILE FUNCTIONS
// ============================================

// Register as a worker/service provider (auto-approved, no admin verification needed)
export const registerWorker = async (workerData) => {
  try {
    const user = auth.currentUser;
    console.log('🔍 Registering worker. Current user:', user?.uid || 'NO USER');

    const userId = user?.uid || 'anonymous';
    const workerDocId = `${userId}_${workerData.skillId}`;

    console.log('📝 Creating worker document:', workerDocId);

    await setDoc(doc(db, 'workers', workerDocId), {
      ...workerData,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      isActive: true, // Auto-approved, no verification needed
      rating: 0,
      totalReviews: 0,
      completedJobs: 0
    }, { merge: true });

    console.log('✅ Worker registered successfully:', workerDocId);
    return workerDocId;
  } catch (error) {
    console.error('❌ Error registering worker:', error);
    console.error('Error details:', error.message, error.code);
    return null;
  }
};

// Update worker profile
export const updateWorkerProfile = async (workerId, updates) => {
  try {
    await updateDoc(doc(db, 'workers', workerId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error('Error updating worker:', error);
    return false;
  }
};

// Get workers by skill/district and location
export const getWorkersBySkill = async (skillId, city = null, limitCount = 20) => {
  try {
    let q;
    if (city) {
      q = query(
        collection(db, 'workers'),
        where('skillId', '==', skillId),
        where('city', '==', city),
        where('isActive', '==', true),
        limit(limitCount)
      );
    } else {
      q = query(
        collection(db, 'workers'),
        where('skillId', '==', skillId),
        where('isActive', '==', true),
        limit(limitCount)
      );
    }

    const snapshot = await getDocs(q);
    const workers = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date()
    }));

    // Sort by rating (highest first)
    return workers.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } catch (error) {
    console.error('Error fetching workers:', error);
    return [];
  }
};

// Get quick journey stats for a worker profile
export const getWorkerJourneyStats = async (workerId) => {
  try {
    const inquiriesQuery = query(
      collection(db, 'inquiries'),
      where('workerId', '==', workerId)
    );
    const inquiriesSnapshot = await getDocs(inquiriesQuery);
    return {
      inquiryCount: inquiriesSnapshot.size
    };
  } catch (error) {
    console.error('Error getting worker journey stats:', error);
    return {
      inquiryCount: 0
    };
  }
};

// Get worker by ID
export const getWorkerById = async (workerId) => {
  try {
    const docRef = doc(db, 'workers', workerId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting worker:', error);
    return null;
  }
};

// Get worker profile by user ID
export const getWorkerByUserId = async (userId) => {
  try {
    const q = query(
      collection(db, 'workers'),
      where('userId', '==', userId),
      limit(1)
    );
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting worker by user ID:', error);
    return null;
  }
};

// ============================================
// BOOKING/INQUIRY FUNCTIONS
// ============================================

// Create a booking inquiry
export const createInquiry = async (inquiryData) => {
  try {
    const user = auth.currentUser;
    const docRef = await addDoc(collection(db, 'inquiries'), {
      ...inquiryData,
      seekerId: user?.uid || 'anonymous',
      status: 'pending',
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating inquiry:', error);
    return null;
  }
};

// Get inquiries for a worker
export const getWorkerInquiries = async (workerId) => {
  try {
    const q = query(
      collection(db, 'inquiries'),
      where('workerId', '==', workerId),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return [];
  }
};

// ============================================
// VALIDATION FUNCTIONS
// ============================================

/**
 * Check if a phone number is already registered for a specific skill
 * @param {string} phone - Phone number to check
 * @param {string} skillId - Skill ID to check against
 * @param {string} excludeUserId - Optional user ID to exclude from check (for same user updates)
 * @returns {Promise<boolean>} True if phone exists for this skill
 */
export const checkPhoneExists = async (phone, skillId, excludeUserId = null) => {
  try {
    console.log('📞 Checking phone existence:', phone, 'for skill:', skillId);

    const q = query(
      collection(db, 'workers'),
      where('phone', '==', phone),
      where('skillId', '==', skillId),
      limit(1)
    );
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      console.log('✅ Phone is available');
      return false;
    }

    // If excludeUserId is provided, check if the found worker is the same user
    if (excludeUserId) {
      const foundWorker = snapshot.docs[0].data();
      const isDuplicate = foundWorker.userId !== excludeUserId;
      console.log(isDuplicate ? '❌ Phone used by different user' : '✅ Phone used by same user (OK)');
      return isDuplicate;
    }

    console.log('❌ Phone already exists');
    return true;
  } catch (error) {
    console.error('Error checking phone existence:', error);
    return false; // Fail open - allow registration if check fails
  }
};

/**
 * Check if an ID proof is already registered by a different user
 * @param {string} idType - Type of ID (aadhaar, pan, etc.)
 * @param {string} idNumberLast4 - Last 4 digits of ID number
 * @param {string} excludeUserId - User ID to exclude from check (for same user)
 * @returns {Promise<boolean>} True if ID exists for different user
 */
export const checkIdProofExists = async (idType, idNumberLast4, excludeUserId) => {
  try {
    const q = query(
      collection(db, 'workers'),
      where('verification.idType', '==', idType),
      where('verification.idNumberLast4', '==', idNumberLast4),
      limit(5) // Get a few to check if any belong to different users
    );
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return false;
    }

    // Check if any of the found workers belong to a different user
    for (const doc of snapshot.docs) {
      const worker = doc.data();
      if (worker.userId !== excludeUserId) {
        return true; // ID is used by a different user
      }
    }

    return false; // ID only used by same user (allowed)
  } catch (error) {
    console.error('Error checking ID proof existence:', error);
    return false; // Fail open - allow registration if check fails
  }
};

// ============================================
// ADMIN/VERIFICATION FUNCTIONS
// ============================================

/**
 * Get all workers with pending verification status
 * @returns {Promise<Array>} Array of workers pending verification
 */
export const getPendingVerifications = async () => {
  try {
    console.log('🔍 Fetching pending verifications...');

    // First try: Simple query without orderBy (doesn't require composite index)
    const q = query(
      collection(db, 'workers'),
      where('verification.status', '==', 'pending')
    );

    console.log('📋 Query created, executing...');
    const snapshot = await getDocs(q);
    console.log('📊 Query result:', snapshot.size, 'documents found');

    const workers = snapshot.docs.map(doc => {
      const data = doc.data();
      console.log('👤 Worker found:', doc.id, 'status:', data.verification?.status);
      return {
        id: doc.id,
        ...data,
        verification: {
          ...data.verification,
          submittedAt: data.verification?.submittedAt?.toDate?.() || new Date()
        }
      };
    });

    // Sort manually by submission date (newest first)
    workers.sort((a, b) => new Date(b.verification.submittedAt) - new Date(a.verification.submittedAt));

    console.log('✅ Returning', workers.length, 'pending workers');
    return workers;
  } catch (error) {
    console.error('❌ Error fetching pending verifications:', error);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);

    // Fallback: try to get all workers first
    try {
      console.log('🔄 Trying fallback query (all workers)...');
      const allWorkersQuery = query(collection(db, 'workers'));
      const allSnapshot = await getDocs(allWorkersQuery);
      console.log('📊 All workers count:', allSnapshot.size);

      const allWorkers = allSnapshot.docs.map(doc => ({
        id: doc.id,
        verification: doc.data().verification
      }));

      console.log('📋 All workers verification status:', allWorkers.map(w => ({
        id: w.id,
        status: w.verification?.status
      })));

      // Filter for pending manually
      const pendingWorkers = allSnapshot.docs
        .filter(doc => doc.data().verification?.status === 'pending')
        .map(doc => ({
          id: doc.id,
          ...doc.data(),
          verification: {
            ...doc.data().verification,
            submittedAt: doc.data().verification?.submittedAt?.toDate?.() || new Date()
          }
        }));

      console.log('🎯 Manual filter found', pendingWorkers.length, 'pending workers');
      return pendingWorkers;

    } catch (fallbackError) {
      console.error('❌ Fallback query also failed:', fallbackError);
      return [];
    }
  }
};

/**
 * Update verification status for a worker
 * @param {string} workerId - Worker document ID
 * @param {string} status - 'approved' | 'rejected' | 'pending'
 * @param {string} notes - Optional verification notes
 * @returns {Promise<boolean>} Success status
 */
export const updateVerificationStatus = async (workerId, status, notes = '') => {
  try {
    const workerRef = doc(db, 'workers', workerId);
    await updateDoc(workerRef, {
      'verification.status': status,
      'verification.reviewedAt': serverTimestamp(),
      'verification.reviewedBy': auth.currentUser?.uid || 'admin',
      'verification.notes': notes,
      'isActive': status === 'approved', // Only approved workers are active
      updatedAt: serverTimestamp()
    });

    console.log(`✅ Worker ${workerId} verification updated to: ${status}`);

    // Clear cache so updated worker appears in search immediately
    try {
      const { invalidateWorkerCache } = await import('./utils/cache.js');
      await invalidateWorkerCache(); // Clear all worker cache
    } catch (cacheError) {
      console.warn('Cache invalidation failed:', cacheError);
      // Non-critical error, continue
    }

    return true;
  } catch (error) {
    console.error('Error updating verification status:', error);
    throw error;
  }
};

/**
 * Get verification statistics
 * @returns {Promise<Object>} Verification stats
 */
export const getVerificationStats = async () => {
  try {
    const pendingQuery = query(
      collection(db, 'workers'),
      where('verification.status', '==', 'pending')
    );
    const approvedQuery = query(
      collection(db, 'workers'),
      where('verification.status', '==', 'approved')
    );
    const rejectedQuery = query(
      collection(db, 'workers'),
      where('verification.status', '==', 'rejected')
    );

    const [pendingSnapshot, approvedSnapshot, rejectedSnapshot] = await Promise.all([
      getDocs(pendingQuery),
      getDocs(approvedQuery),
      getDocs(rejectedQuery)
    ]);

    return {
      pending: pendingSnapshot.size,
      approved: approvedSnapshot.size,
      rejected: rejectedSnapshot.size,
      total: pendingSnapshot.size + approvedSnapshot.size + rejectedSnapshot.size
    };
  } catch (error) {
    console.error('Error fetching verification stats:', error);
    return { pending: 0, approved: 0, rejected: 0, total: 0 };
  }
};

// ============================================
// REVIEW FUNCTIONS
// ============================================

// Add a review for a worker
export const addReview = async (workerId, reviewData) => {
  try {
    const user = auth.currentUser;
    const docRef = await addDoc(collection(db, 'reviews'), {
      ...reviewData,
      workerId,
      reviewerId: user?.uid || 'anonymous',
      createdAt: serverTimestamp()
    });

    // Update worker's rating
    const workerRef = doc(db, 'workers', workerId);
    const workerSnap = await getDoc(workerRef);
    if (workerSnap.exists()) {
      const workerData = workerSnap.data();
      const newTotalReviews = (workerData.totalReviews || 0) + 1;
      const newRating = ((workerData.rating || 0) * (workerData.totalReviews || 0) + reviewData.rating) / newTotalReviews;

      await updateDoc(workerRef, {
        rating: Math.round(newRating * 10) / 10,
        totalReviews: newTotalReviews
      });
    }

    return docRef.id;
  } catch (error) {
    console.error('Error adding review:', error);
    return null;
  }
};

// Get reviews for a worker
export const getWorkerReviews = async (workerId, limitCount = 20) => {
  try {
    const q = query(
      collection(db, 'reviews'),
      where('workerId', '==', workerId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
};

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

// Anonymous authentication for session tracking
export const initAuth = () => {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      if (user) {
        resolve(user);
      } else {
        // Try anonymous auth, but create a fake user if it fails (for testing)
        signInAnonymously(auth)
          .then((result) => resolve(result.user))
          .catch((error) => {
            console.warn('Anonymous auth not enabled. Creating temporary user for testing.');
            // Create a temporary user object for testing
            resolve({
              uid: 'temp_' + Math.random().toString(36).substr(2, 9),
              isAnonymous: true
            });
          });
      }
    });
  });
};

// ============================================
// EMAIL/PASSWORD AUTHENTICATION FUNCTIONS
// ============================================

/**
 * Register a new user with email and password
 * Creates both Firebase Auth account and Firestore user profile
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {Object} userData - Additional user data (displayName, phone, etc.)
 * @returns {Promise<Object>} User object with profile
 */
export const registerWithEmail = async (email, password, userData = {}) => {
  try {
    // Create Firebase Auth account
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update display name if provided
    if (userData.displayName) {
      await updateProfile(user, { displayName: userData.displayName });
    }

    // Create Firestore user profile with persistent data
    // Auto-assign admin role if email is in admin list
    const isAdmin = isAdminEmail(email);

    const userProfile = {
      email: email,
      displayName: userData.displayName || '',
      phone: userData.phone || '',
      city: userData.city || '',
      preferredSkill: userData.preferredSkill || '',
      experienceLevel: userData.experienceLevel || 'beginner',
      role: isAdmin ? 'admin' : 'user', // Auto-assign based on email
      language: userData.language || 'en',
      onboardingComplete: isAdmin ? true : false, // Admins skip onboarding
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      isDeleted: false
    };

    await setDoc(doc(db, 'users', user.uid), userProfile);

    console.log('✅ User registered successfully:', user.uid);
    return { user, profile: { id: user.uid, ...userProfile } };
  } catch (error) {
    console.error('❌ Error registering user:', error);
    throw error;
  }
};

/**
 * Sign in with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User object with profile
 */
export const loginWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Check if this email should be admin
    const shouldBeAdmin = isAdminEmail(email);

    // Update last login time and ensure correct role
    await updateDoc(doc(db, 'users', user.uid), {
      lastLoginAt: serverTimestamp(),
      // Ensure admin emails always have admin role
      ...(shouldBeAdmin && { role: 'admin', onboardingComplete: true })
    });

    // Get user profile
    const profile = await getUserProfile(user.uid);

    console.log('✅ User logged in successfully:', user.uid, shouldBeAdmin ? '(admin)' : '');
    return { user, profile };
  } catch (error) {
    console.error('❌ Error logging in:', error);
    throw error;
  }
};

/**
 * Sign out current user
 * @returns {Promise<void>}
 */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    console.log('✅ User logged out successfully');
  } catch (error) {
    console.error('❌ Error logging out:', error);
    throw error;
  }
};

/**
 * Send password reset email
 * @param {string} email - User email
 * @returns {Promise<void>}
 */
export const resetUserPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    console.log('✅ Password reset email sent to:', email);
  } catch (error) {
    console.error('❌ Error sending password reset email:', error);
    throw error;
  }
};

/**
 * Delete user account
 * Soft-deletes Firestore data and removes from Firebase Auth
 * @param {string} userId - User ID to delete
 * @returns {Promise<void>}
 */
export const deleteUserAccount = async (userId) => {
  try {
    // 1. Soft-delete Firestore user profile (preserve for data integrity)
    await updateDoc(doc(db, 'users', userId), {
      isDeleted: true,
      deletedAt: serverTimestamp(),
      email: null, // Remove PII
      phone: null,
      displayName: 'Deleted User'
    });

    // 2. Deactivate all worker profiles for this user
    const workersQuery = query(
      collection(db, 'workers'),
      where('userId', '==', userId)
    );
    const workersSnapshot = await getDocs(workersQuery);

    const workerUpdates = workersSnapshot.docs.map(workerDoc =>
      updateDoc(workerDoc.ref, {
        isActive: false,
        isDeleted: true,
        updatedAt: serverTimestamp()
      })
    );
    await Promise.all(workerUpdates);

    // 3. Delete from Firebase Auth
    const currentUser = auth.currentUser;
    if (currentUser && currentUser.uid === userId) {
      await deleteUser(currentUser);
    }

    console.log('✅ User account deleted:', userId);
  } catch (error) {
    console.error('❌ Error deleting user account:', error);
    throw error;
  }
};

/**
 * Complete user onboarding
 * @param {string} userId - User ID
 * @param {Object} onboardingData - Onboarding data (skill, city, experience)
 * @returns {Promise<boolean>}
 */
export const completeOnboarding = async (userId, onboardingData) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      preferredSkill: onboardingData.skill,
      city: onboardingData.city,
      experienceLevel: onboardingData.experience,
      onboardingComplete: true,
      updatedAt: serverTimestamp()
    });
    console.log('✅ Onboarding completed for user:', userId);
    return true;
  } catch (error) {
    console.error('❌ Error completing onboarding:', error);
    return false;
  }
};

/**
 * Get total user count (for landing page stats)
 * @returns {Promise<number>}
 */
export const getTotalUserCount = async () => {
  try {
    const q = query(
      collection(db, 'users'),
      where('isDeleted', '==', false)
    );
    const snapshot = await getDocs(q);
    return snapshot.size;
  } catch (error) {
    console.error('Error getting user count:', error);
    return 0;
  }
};

// ============================================
// MILESTONE FUNCTIONS
// ============================================

/**
 * Create a milestone for user
 * @param {Object} milestoneData - Milestone data
 * @returns {Promise<string>} Milestone ID
 */
export const createMilestone = async (milestoneData) => {
  try {
    const user = auth.currentUser;
    const docRef = await addDoc(collection(db, 'milestones'), {
      userId: user?.uid,
      type: milestoneData.type, // 'first_earning', 'first_customer', '1k_earned', '10k_earned'
      amount: milestoneData.amount || 0,
      description: milestoneData.description || '',
      skillId: milestoneData.skillId || '',
      achievedAt: serverTimestamp(),
      celebratedAt: null,
      isPublic: milestoneData.isPublic || false
    });
    console.log('✅ Milestone created:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error creating milestone:', error);
    return null;
  }
};

/**
 * Get user milestones
 * @param {string} userId - User ID
 * @returns {Promise<Array>}
 */
export const getUserMilestones = async (userId) => {
  try {
    const q = query(
      collection(db, 'milestones'),
      where('userId', '==', userId),
      orderBy('achievedAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      achievedAt: doc.data().achievedAt?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('Error fetching milestones:', error);
    return [];
  }
};

/**
 * Mark milestone as celebrated
 * @param {string} milestoneId - Milestone ID
 */
export const celebrateMilestone = async (milestoneId) => {
  try {
    await updateDoc(doc(db, 'milestones', milestoneId), {
      celebratedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error celebrating milestone:', error);
  }
};

// ============================================
// COMMUNITY POSTS FUNCTIONS
// ============================================

/**
 * Create a community post
 * @param {Object} postData - Post data
 * @returns {Promise<string>} Post ID
 */
export const createCommunityPost = async (postData) => {
  try {
    const user = auth.currentUser;
    const userProfile = await getUserProfile(user.uid);

    const docRef = await addDoc(collection(db, 'communityPosts'), {
      userId: user.uid,
      userName: userProfile?.displayName || 'Anonymous',
      userCity: userProfile?.city || '',
      skillId: postData.skillId,
      content: postData.content,
      type: postData.type || 'win', // 'win', 'tip', 'milestone'
      likes: 0,
      likedBy: [],
      createdAt: serverTimestamp(),
      isApproved: true, // Auto-approve for now, can add moderation later
      badgeLevel: userProfile?.badgeLevel || 'none'
    });
    console.log('✅ Community post created:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error creating community post:', error);
    return null;
  }
};

/**
 * Get community posts with optional filtering
 * @param {Object} filters - { skillId, type, limit }
 * @returns {Promise<Array>}
 */
export const getCommunityPosts = async (filters = {}) => {
  try {
    // Simple query without composite index requirement
    const q = query(
      collection(db, 'communityPosts'),
      orderBy('createdAt', 'desc'),
      limit(filters.limit || 50)
    );

    const snapshot = await getDocs(q);
    let posts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date()
    }));

    // Client-side filtering (to avoid complex composite indexes)
    if (filters.skillId) {
      posts = posts.filter(p => p.skillId === filters.skillId);
    }
    if (filters.type) {
      posts = posts.filter(p => p.type === filters.type);
    }

    return posts;
  } catch (error) {
    console.error('Error fetching community posts:', error);
    return [];
  }
};

/**
 * Like a community post
 * @param {string} postId - Post ID
 * @param {string} userId - User ID
 */
export const likeCommunityPost = async (postId, userId) => {
  try {
    const postRef = doc(db, 'communityPosts', postId);
    const postDoc = await getDoc(postRef);

    if (postDoc.exists()) {
      const likedBy = postDoc.data().likedBy || [];
      if (!likedBy.includes(userId)) {
        await updateDoc(postRef, {
          likes: (postDoc.data().likes || 0) + 1,
          likedBy: [...likedBy, userId]
        });
      }
    }
  } catch (error) {
    console.error('Error liking post:', error);
  }
};

// ============================================
// WEEKLY PROGRESS FUNCTIONS
// ============================================

/**
 * Log weekly progress
 * @param {Object} progressData - Progress data
 * @returns {Promise<string>} Progress ID
 */
export const logWeeklyProgress = async (progressData) => {
  try {
    const user = auth.currentUser;
    const weekStart = getWeekStartDate(new Date());

    // Check if entry exists for this week
    const existingQuery = query(
      collection(db, 'weeklyProgress'),
      where('userId', '==', user.uid),
      where('weekStartDate', '==', weekStart)
    );
    const existingSnapshot = await getDocs(existingQuery);

    if (!existingSnapshot.empty) {
      // Update existing entry
      const existingDoc = existingSnapshot.docs[0];
      await updateDoc(existingDoc.ref, {
        earnings: progressData.earnings,
        customers: progressData.customers || 0,
        notes: progressData.notes || '',
        updatedAt: serverTimestamp()
      });
      return existingDoc.id;
    }

    // Create new entry
    const docRef = await addDoc(collection(db, 'weeklyProgress'), {
      userId: user.uid,
      weekStartDate: weekStart,
      skillId: progressData.skillId,
      earnings: progressData.earnings,
      customers: progressData.customers || 0,
      notes: progressData.notes || '',
      createdAt: serverTimestamp()
    });

    console.log('✅ Weekly progress logged:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error logging weekly progress:', error);
    return null;
  }
};

/**
 * Get user's weekly progress history
 * @param {string} userId - User ID
 * @param {number} weeks - Number of weeks to fetch
 * @returns {Promise<Array>}
 */
export const getWeeklyProgress = async (userId, weeks = 12) => {
  try {
    const q = query(
      collection(db, 'weeklyProgress'),
      where('userId', '==', userId),
      orderBy('weekStartDate', 'desc'),
      limit(weeks)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching weekly progress:', error);
    return [];
  }
};

// Helper function to get week start date (Monday)
const getWeekStartDate = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().split('T')[0];
};

// ============================================
// MENTORSHIP FUNCTIONS
// ============================================

/**
 * Request mentorship
 * @param {Object} mentorshipData - { mentorId, skillId, city }
 * @returns {Promise<string>} Mentorship ID
 */
export const requestMentorship = async (mentorshipData) => {
  try {
    const user = auth.currentUser;
    const docRef = await addDoc(collection(db, 'mentorships'), {
      mentorId: mentorshipData.mentorId,
      menteeId: user.uid,
      skillId: mentorshipData.skillId,
      city: mentorshipData.city,
      status: 'pending', // 'pending', 'active', 'completed', 'rejected'
      startedAt: null,
      sessionsCompleted: 0,
      createdAt: serverTimestamp()
    });
    console.log('✅ Mentorship requested:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error requesting mentorship:', error);
    return null;
  }
};

/**
 * Get available mentors for a skill and city
 * @param {string} skillId - Skill ID
 * @param {string} city - City
 * @returns {Promise<Array>}
 */
export const getAvailableMentors = async (skillId, city) => {
  try {
    // Get users who are experienced/expert in this skill and city
    const q = query(
      collection(db, 'users'),
      where('preferredSkill', '==', skillId),
      where('city', '==', city),
      where('experienceLevel', 'in', ['experienced', 'expert']),
      where('isDeleted', '==', false),
      limit(20)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching mentors:', error);
    return [];
  }
};

/**
 * Update mentorship status
 * @param {string} mentorshipId - Mentorship ID
 * @param {string} status - New status
 */
export const updateMentorshipStatus = async (mentorshipId, status) => {
  try {
    const updates = { status };
    if (status === 'active') {
      updates.startedAt = serverTimestamp();
    }
    await updateDoc(doc(db, 'mentorships', mentorshipId), updates);
  } catch (error) {
    console.error('Error updating mentorship:', error);
  }
};

/**
 * Get user's mentorships (as mentor or mentee)
 * @param {string} userId - User ID
 * @returns {Promise<Object>} { asMentor: [], asMentee: [] }
 */
export const getUserMentorships = async (userId) => {
  try {
    const [mentorQuery, menteeQuery] = await Promise.all([
      getDocs(query(collection(db, 'mentorships'), where('mentorId', '==', userId))),
      getDocs(query(collection(db, 'mentorships'), where('menteeId', '==', userId)))
    ]);

    return {
      asMentor: mentorQuery.docs.map(doc => ({ id: doc.id, ...doc.data() })),
      asMentee: menteeQuery.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    };
  } catch (error) {
    console.error('Error fetching mentorships:', error);
    return { asMentor: [], asMentee: [] };
  }
};

// ============================================
// RESOURCES FUNCTIONS
// ============================================

/**
 * Get resources for a skill
 * @param {string} skillId - Skill ID
 * @returns {Promise<Array>}
 */
export const getSkillResources = async (skillId) => {
  try {
    const q = query(
      collection(db, 'resources'),
      where('skillId', '==', skillId),
      orderBy('order', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching resources:', error);
    return [];
  }
};

// ============================================
// BADGES FUNCTIONS
// ============================================

/**
 * Award a badge to user
 * @param {string} userId - User ID
 * @param {Object} badgeData - Badge data
 * @returns {Promise<string>} Badge ID
 */
export const awardBadge = async (userId, badgeData) => {
  try {
    // Check if badge already exists
    const existingQuery = query(
      collection(db, 'badges'),
      where('userId', '==', userId),
      where('type', '==', badgeData.type)
    );
    const existing = await getDocs(existingQuery);
    if (!existing.empty) {
      return existing.docs[0].id; // Already has this badge
    }

    const docRef = await addDoc(collection(db, 'badges'), {
      userId,
      type: badgeData.type,
      skillId: badgeData.skillId || '',
      earnedAt: serverTimestamp(),
      isDisplayed: true
    });
    console.log('✅ Badge awarded:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error awarding badge:', error);
    return null;
  }
};

/**
 * Get user badges
 * @param {string} userId - User ID
 * @returns {Promise<Array>}
 */
export const getUserBadges = async (userId) => {
  try {
    const q = query(
      collection(db, 'badges'),
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      earnedAt: doc.data().earnedAt?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('Error fetching badges:', error);
    return [];
  }
};

/**
 * Check and award badges based on user activity
 * @param {string} userId - User ID
 */
export const checkAndAwardBadges = async (userId) => {
  try {
    const [milestones, progress, mentorships, posts] = await Promise.all([
      getUserMilestones(userId),
      getWeeklyProgress(userId, 4),
      getUserMentorships(userId),
      getCommunityPosts({ userId })
    ]);

    // Check first earning badge
    const hasFirstEarning = milestones.some(m => m.type === 'first_earning');
    if (hasFirstEarning) {
      await awardBadge(userId, { type: 'first_income' });
    }

    // Check verified earner (4+ weeks logged)
    if (progress.length >= 4) {
      await awardBadge(userId, { type: 'verified_earner' });
    }

    // Check mentor badge
    const activeMentorships = mentorships.asMentor.filter(m => m.status === 'active');
    if (activeMentorships.length > 0) {
      await awardBadge(userId, { type: 'mentor' });
    }

    // Check community helper (5+ tips)
    const tips = posts.filter(p => p.type === 'tip' && p.userId === userId);
    if (tips.length >= 5) {
      await awardBadge(userId, { type: 'community_helper' });
    }
  } catch (error) {
    console.error('Error checking badges:', error);
  }
};

// ============================================
// QUERY TRACKING FUNCTIONS
// ============================================

// Save user query to Firestore
export const saveQuery = async (queryData) => {
  try {
    const user = auth.currentUser;
    const docRef = await addDoc(collection(db, 'queries'), {
      ...queryData,
      userId: user?.uid || 'anonymous',
      timestamp: serverTimestamp(),
    });
    console.log('Query saved with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving query:', error);
    return null;
  }
};

// Get previous queries from Firestore
export const getPreviousQueries = async (limitCount = 20) => {
  try {
    const user = auth.currentUser;
    let q;

    if (user) {
      q = query(
        collection(db, 'queries'),
        where('userId', '==', user.uid),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );
    } else {
      q = query(
        collection(db, 'queries'),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('Error fetching queries:', error);
    return [];
  }
};

// Get all queries (for admin/analytics)
export const getAllQueries = async (limitCount = 100) => {
  try {
    const q = query(
      collection(db, 'queries'),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('Error fetching all queries:', error);
    return [];
  }
};

// ============================================
// STATISTICS FUNCTIONS
// ============================================

// Get worker count by skill
export const getWorkerCountBySkill = async (skillId) => {
  try {
    const q = query(
      collection(db, 'workers'),
      where('skillId', '==', skillId),
      where('isActive', '==', true)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting worker count:', error);
    return 0;
  }
};

// Get all district statistics
export const getDistrictStats = async () => {
  try {
    const skills = ['cooking', 'stitching', 'repairing', 'teaching'];
    const stats = {};

    for (const skill of skills) {
      const count = await getWorkerCountBySkill(skill);
      stats[skill] = count;
    }

    return stats;
  } catch (error) {
    console.error('Error getting district stats:', error);
    return {};
  }
};

// ============================================
// MENTORSHIP FUNCTIONS
// ============================================

/**
 * Get mentors - users who have registered as mentors
 * @param {string} skillId - Optional skill filter
 * @param {string} city - Optional city filter
 * @returns {Promise<Array>} List of mentors
 */
export const getMentors = async (skillId = null, city = null) => {
  try {
    let q;

    if (skillId && city) {
      q = query(
        collection(db, 'mentors'),
        where('skillId', '==', skillId),
        where('city', '==', city),
        where('isActive', '==', true),
        limit(20)
      );
    } else if (skillId) {
      q = query(
        collection(db, 'mentors'),
        where('skillId', '==', skillId),
        where('isActive', '==', true),
        limit(20)
      );
    } else if (city) {
      q = query(
        collection(db, 'mentors'),
        where('city', '==', city),
        where('isActive', '==', true),
        limit(20)
      );
    } else {
      q = query(
        collection(db, 'mentors'),
        where('isActive', '==', true),
        limit(20)
      );
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching mentors:', error);
    return [];
  }
};

/**
 * Register as a mentor
 * @param {string} userId - User ID
 * @param {Object} mentorData - Mentor data (name, skillId, city, experienceLevel)
 * @returns {Promise<boolean>}
 */
export const becomeMentor = async (userId, mentorData) => {
  try {
    await setDoc(doc(db, 'mentors', userId), {
      ...mentorData,
      userId,
      isActive: true,
      menteesCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Award mentor badge
    await awardBadge(userId, { type: 'mentor', skillId: mentorData.skillId });

    console.log('✅ User registered as mentor:', userId);
    return true;
  } catch (error) {
    console.error('❌ Error becoming mentor:', error);
    return false;
  }
};

export default app;

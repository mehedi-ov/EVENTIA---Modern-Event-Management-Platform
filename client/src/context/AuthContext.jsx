import { createContext, useContext, useEffect, useState } from 'react';
import { 
  createUserWithEmailAndPassword, signInWithEmailAndPassword, 
  signOut, onAuthStateChanged, updateProfile, signInWithPopup, 
  GoogleAuthProvider, sendPasswordResetEmail 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import toast from 'react-hot-toast';

const AuthContext = createContext();
export function useAuth() { return useContext(AuthContext); }

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const signup = async (email, password, userData) => {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      if (userData.name) await updateProfile(user, { displayName: userData.name });
      
      const userProfile = { 
        uid: user.uid, 
        email: user.email, 
        displayName: userData.name || '', 
        photoURL: '', 
        role: 'user', 
        membershipTier: 'free',
        bio: '',
        phone: '',
        location: { city: '', country: '' },
        stats: { eventsAttended: 0, eventsHosted: 0, totalSpent: 0 },
        createdAt: new Date().toISOString(), 
        ...userData 
      };
      await setDoc(doc(db, 'users', user.uid), userProfile);
      setUserProfile(userProfile);
      toast.success('Account created successfully!');
      return user;
    } catch (error) {
      toast.error(getAuthErrorMessage(error.code));
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      toast.success(`Welcome back, ${user.displayName || 'User'}!`);
      return user;
    } catch (error) {
      toast.error(getAuthErrorMessage(error.code));
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const { user } = await signInWithPopup(auth, provider);
      
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        const userProfile = { 
          uid: user.uid, 
          email: user.email, 
          displayName: user.displayName,
          photoURL: user.photoURL || '', 
          role: 'user', 
          membershipTier: 'free',
          bio: '',
          phone: '',
          location: { city: '', country: '' },
          stats: { eventsAttended: 0, eventsHosted: 0, totalSpent: 0 },
          createdAt: new Date().toISOString() 
        };
        await setDoc(doc(db, 'users', user.uid), userProfile);
        setUserProfile(userProfile);
      }
      toast.success(`Welcome, ${user.displayName}!`);
      return user;
    } catch (error) {
      toast.error(getAuthErrorMessage(error.code));
      throw error;
    }
  };

  const logout = async () => {
    try { 
      await signOut(auth); 
      setUserProfile(null); 
      toast.success('Logged out successfully'); 
    } catch (error) { 
      toast.error('Error signing out'); 
      throw error; 
    }
  };

  const resetPassword = async (email) => {
    try { 
      await sendPasswordResetEmail(auth, email); 
      toast.success('Password reset email sent!'); 
    } catch (error) { 
      toast.error(getAuthErrorMessage(error.code)); 
      throw error; 
    }
  };

  const updateUserProfile = async (updates) => {
    try {
      const user = auth.currentUser;
      if (updates.displayName || updates.photoURL) {
        await updateProfile(user, { 
          displayName: updates.displayName || user.displayName, 
          photoURL: updates.photoURL || user.photoURL 
        });
      }
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, updates, { merge: true });
      setUserProfile(prev => ({ ...prev, ...updates }));
      toast.success('Profile updated successfully!');
    } catch (error) { 
      toast.error('Error updating profile'); 
      throw error; 
    }
  };

  const loadUserProfile = async (user) => {
    if (user) {
      try {
        // TEMPORARY: Hardcode admin access for testing
        if (user.email === 'admin@eventia.com') {
          const adminProfile = {
            uid: user.uid,
            email: user.email,
            displayName: 'Admin User',
            photoURL: '',
            role: 'admin',
            membershipTier: 'vip',
            bio: 'Platform Administrator',
            phone: '',
            location: { city: 'Admin City', country: 'Admin Country' },
            stats: { eventsAttended: 0, eventsHosted: 0, totalSpent: 0 },
            createdAt: new Date().toISOString()
          };
          setUserProfile(adminProfile);
          
          // Also save to Firestore for persistence
          await setDoc(doc(db, 'users', user.uid), adminProfile, { merge: true });
          return;
        }

        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data());
        } else {
          const userProfile = { 
            uid: user.uid, 
            email: user.email, 
            displayName: user.displayName || '', 
            photoURL: user.photoURL || '', 
            role: 'user', 
            membershipTier: 'free',
            bio: '',
            phone: '',
            location: { city: '', country: '' },
            stats: { eventsAttended: 0, eventsHosted: 0, totalSpent: 0 },
            createdAt: new Date().toISOString() 
          };
          await setDoc(doc(db, 'users', user.uid), userProfile);
          setUserProfile(userProfile);
        }
      } catch (error) { 
        console.error('Error loading user profile:', error); 
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) await loadUserProfile(user); 
      else setUserProfile(null);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = { 
    currentUser, 
    userProfile, 
    signup, 
    login, 
    logout, 
    signInWithGoogle, 
    resetPassword, 
    updateUserProfile, 
    loading 
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
}

function getAuthErrorMessage(errorCode) {
  const errorMessages = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/operation-not-allowed': 'Email/password accounts are not enabled.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
  };
  return errorMessages[errorCode] || 'An unexpected error occurred.';
}
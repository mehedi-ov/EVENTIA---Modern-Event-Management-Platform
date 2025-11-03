import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const rtdb = getDatabase(app);

// Initialize Analytics only in production
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Firebase Auth error messages mapping
export const getAuthErrorMessage = (errorCode) => {
  const errorMessages = {
    // Email/Password Errors
    'auth/email-already-in-use': 'This email is already registered. Please try logging in or use a different email.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/operation-not-allowed': 'Email/password accounts are not enabled. Please contact support.',
    'auth/weak-password': 'Password should be at least 6 characters long.',
    'auth/user-disabled': 'This account has been disabled. Please contact support.',
    'auth/user-not-found': 'No account found with this email. Please check your email or sign up.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/too-many-requests': 'Too many unsuccessful attempts. Please try again later or reset your password.',
    
    // Network Errors
    'auth/network-request-failed': 'Network error. Please check your internet connection and try again.',
    'auth/internal-error': 'An internal error occurred. Please try again.',
    
    // Google OAuth Errors
    'auth/popup-closed-by-user': 'Sign-in was cancelled. Please try again.',
    'auth/popup-blocked': 'Sign-in popup was blocked. Please allow popups for this site.',
    'auth/unauthorized-domain': 'This domain is not authorized for OAuth operations.',
    
    // Other Errors
    'auth/requires-recent-login': 'Please log in again to perform this action.',
    'auth/account-exists-with-different-credential': 'An account already exists with the same email but different sign-in method.',
  };

  return errorMessages[errorCode] || 'An unexpected error occurred. Please try again.';
};

// Firebase Firestore collections reference
export const collections = {
  USERS: 'users',
  EVENTS: 'events',
  ORDERS: 'orders',
  TICKETS: 'tickets',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications'
};

export default app;
import { create } from 'zustand';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../context/AuthContext';

export const useMembershipStore = create((set, get) => ({
  membershipTiers: {
    free: {
      name: 'Free',
      price: 0,
      features: [
        'Create up to 3 events per month',
        'Basic event analytics',
        'Standard support',
        'Up to 100 attendees per event'
      ],
      limits: {
        monthlyEvents: 3,
        maxAttendees: 100,
        analytics: 'basic',
        support: 'standard'
      }
    },
    bronze: {
      name: 'Bronze',
      price: 9.99,
      features: [
        'Create up to 10 events per month',
        'Advanced analytics',
        'Priority support',
        'Up to 500 attendees per event',
        'Custom branding',
        'Early access to features'
      ],
      limits: {
        monthlyEvents: 10,
        maxAttendees: 500,
        analytics: 'advanced',
        support: 'priority'
      }
    },
    silver: {
      name: 'Silver',
      price: 24.99,
      features: [
        'Unlimited events',
        'Premium analytics dashboard',
        '24/7 dedicated support',
        'Up to 2000 attendees per event',
        'Advanced custom branding',
        'API access',
        'Team collaboration'
      ],
      limits: {
        monthlyEvents: 999,
        maxAttendees: 2000,
        analytics: 'premium',
        support: 'dedicated'
      }
    },
    gold: {
      name: 'Gold',
      price: 49.99,
      features: [
        'Unlimited everything',
        'Enterprise analytics',
        'Personal account manager',
        'Unlimited attendees',
        'White-label solutions',
        'Custom integrations',
        'Onboarding assistance'
      ],
      limits: {
        monthlyEvents: 9999,
        maxAttendees: 9999,
        analytics: 'enterprise',
        support: 'personal'
      }
    }
  },
  
  currentTier: 'free',
  upgradeLoading: false,
  
  upgradeMembership: async (newTier) => {
    const { currentUser } = useAuth.getState();
    if (!currentUser) throw new Error('User not authenticated');
    
    set({ upgradeLoading: true });
    try {
      // In a real app, this would integrate with Stripe
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, {
        membershipTier: newTier,
        membershipSince: new Date().toISOString()
      });
      
      set({ currentTier: newTier });
      return { success: true };
    } catch (error) {
      throw error;
    } finally {
      set({ upgradeLoading: false });
    }
  },
  
  canCreateEvent: (userEventsThisMonth) => {
    const { currentTier, membershipTiers } = get();
    const tier = membershipTiers[currentTier];
    return userEventsThisMonth < tier.limits.monthlyEvents;
  },
  
  getRemainingEvents: (userEventsThisMonth) => {
    const { currentTier, membershipTiers } = get();
    const tier = membershipTiers[currentTier];
    return Math.max(0, tier.limits.monthlyEvents - userEventsThisMonth);
  }
}));
// src/store/reviewStore.js - COMPLETELY FIXED VERSION
import { create } from 'zustand';
import { reviewsService } from '../lib/firestoreService';
import { useAuth } from '../context/AuthContext';

export const useReviewStore = create((set, get) => ({
  reviews: {},
  loading: false,
  
  fetchReviews: async (eventId) => {
    set({ loading: true });
    try {
      console.log('🔄 Fetching reviews for event:', eventId);
      
      // USE MOCK DATA ONLY - No Firestore during development
      const { data } = await reviewsService.getReviews(eventId);
      
      console.log('✅ Reviews fetched successfully:', data);
      
      set(state => ({
        reviews: { ...state.reviews, [eventId]: data }
      }));
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching reviews:', error);
      
      // Fallback empty data
      const fallbackData = [];
      set(state => ({
        reviews: { ...state.reviews, [eventId]: fallbackData }
      }));
      
      return fallbackData;
    } finally {
      set({ loading: false });
    }
  },
  
  addReview: async (eventId, reviewData) => {
    const { currentUser, userProfile } = useAuth.getState();
    
    if (!currentUser) {
      throw new Error('User must be logged in to submit a review');
    }
    
    try {
      console.log('📝 Adding review for event:', eventId);
      
      const reviewPayload = {
        eventId,
        userId: currentUser.uid,
        userDisplayName: userProfile?.displayName || 'Anonymous User',
        userPhotoURL: userProfile?.photoURL || null,
        rating: reviewData.rating,
        comment: reviewData.comment,
        createdAt: new Date().toISOString(),
        helpful: 0,
        reported: false
      };
      
      // Use mock service only
      const { data } = await reviewsService.addReview(reviewPayload);
      
      console.log('✅ Review added successfully:', data);
      
      // Update local state
      set(state => ({
        reviews: {
          ...state.reviews,
          [eventId]: [data, ...(state.reviews[eventId] || [])]
        }
      }));
      
      return data;
    } catch (error) {
      console.error('❌ Error adding review:', error);
      throw error;
    }
  },
  
  getEventStats: (eventId) => {
    const { reviews } = get();
    const eventReviews = reviews[eventId] || [];
    
    console.log('📊 Calculating stats for event:', eventId, 'Reviews:', eventReviews.length);
    
    if (eventReviews.length === 0) {
      return { 
        averageRating: 0, 
        totalReviews: 0, 
        ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } 
      };
    }
    
    const totalRating = eventReviews.reduce((sum, review) => sum + (review.rating || 0), 0);
    const averageRating = totalRating / eventReviews.length;
    
    const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    eventReviews.forEach(review => {
      const rating = review.rating;
      if (rating >= 1 && rating <= 5) {
        ratingDistribution[rating]++;
      }
    });
    
    const stats = {
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews: eventReviews.length,
      ratingDistribution
    };
    
    console.log('📈 Stats calculated:', stats);
    return stats;
  },
  
  // Helper method to clear reviews for an event (useful for testing)
  clearEventReviews: (eventId) => {
    set(state => {
      const newReviews = { ...state.reviews };
      delete newReviews[eventId];
      return { reviews: newReviews };
    });
  },
  
  // Helper method to get reviews for an event without fetching
  getCachedReviews: (eventId) => {
    return get().reviews[eventId] || [];
  }
}));
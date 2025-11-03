import { useState, useEffect } from 'react';
import { eventsAPI } from '../lib/api';

export const useAIRecommendations = (eventId, limit = 5) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (eventId) {
      fetchRecommendations();
    }
  }, [eventId]);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate AI recommendation API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock recommendations - replace with actual AI API
      const mockRecommendations = [
        {
          _id: 'rec1',
          title: 'Electronic Music Festival',
          description: 'Experience the best electronic music artists',
          category: 'music',
          similarity: 0.87
        },
        {
          _id: 'rec2',
          title: 'DJ Workshop & Masterclass',
          description: 'Learn from professional DJs',
          category: 'workshop',
          similarity: 0.76
        },
        {
          _id: 'rec3',
          title: 'Summer Beach Party',
          description: 'Dance the night away at the beach',
          category: 'music',
          similarity: 0.72
        }
      ];
      
      setRecommendations(mockRecommendations);
    } catch (err) {
      setError('Failed to load recommendations');
      console.error('AI Recommendation Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return { recommendations, loading, error };
};
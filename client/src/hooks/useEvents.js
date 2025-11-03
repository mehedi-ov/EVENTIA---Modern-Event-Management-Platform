import { useQuery } from '@tanstack/react-query';
import { eventsAPI } from '../lib/api';

export const useEvents = (filters = {}) => {
  return useQuery({
    queryKey: ['events', filters],
    queryFn: () => eventsAPI.getEvents(filters),
    staleTime: 5 * 60 * 1000,
    select: (data) => {
      console.log('📦 Raw API data:', data);
      
      // Handle different possible data structures
      if (Array.isArray(data)) {
        return data;
      } else if (data && Array.isArray(data.data)) {
        return data.data;
      } else if (data && data.events) {
        return data.events;
      } else if (data && data.result) {
        return data.result;
      }
      return [];
    }
  });
};

export const useEvent = (id) => {
  return useQuery({
    queryKey: ['events', id],
    queryFn: () => eventsAPI.getEvent(id),
    enabled: !!id,
    select: (data) => {
      if (data && data.data) {
        return data.data;
      }
      return data;
    }
  });
};

export const useFeaturedEvents = () => {
  return useQuery({
    queryKey: ['events', 'featured'],
    queryFn: () => eventsAPI.getFeaturedEvents(),
    select: (data) => {
      if (Array.isArray(data)) {
        return data;
      } else if (data && Array.isArray(data.data)) {
        return data.data;
      }
      return [];
    }
  });
};
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useEventCreation = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    category: '',
    type: 'in-person',
    dateTime: { start: '', end: '' },
    location: {
      venue: '',
      address: { city: '', country: '' },
      onlineUrl: ''
    },
    pricing: {
      type: 'free',
      tickets: []
    },
    images: [],
    tags: [],
    schedule: [],
    features: {
      hasFood: false,
      isAccessible: false,
      parkingAvailable: false,
      ageRestricted: false
    },
    capacity: {
      total: 100,
      available: 100
    }
  });
  
  const [draftId, setDraftId] = useState(null);
  const { userProfile } = useAuth();

  const updateEventData = (updates) => {
    setEventData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const validateEventData = () => {
    const errors = [];
    
    if (!eventData.title.trim()) errors.push('Event title is required');
    if (!eventData.description.trim()) errors.push('Event description is required');
    if (!eventData.category) errors.push('Event category is required');
    if (!eventData.dateTime.start) errors.push('Event start date/time is required');
    if (!eventData.dateTime.end) errors.push('Event end date/time is required');
    
    if (eventData.type !== 'online') {
      if (!eventData.location.venue.trim()) errors.push('Venue name is required for in-person events');
      if (!eventData.location.address.city.trim()) errors.push('City is required');
    }
    
    if (eventData.pricing.tickets.length === 0) {
      errors.push('At least one ticket type is required');
    }
    
    return errors;
  };

  const publishEvent = async () => {
    const errors = validateEventData();
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return { success: false, errors };
    }

    try {
      // This will be handled by the parent component with Firestore
      return { 
        success: true, 
        eventData,
        message: 'Event validated successfully' 
      };
    } catch (error) {
      console.error('Error validating event:', error);
      toast.error('Failed to validate event data');
      return { success: false, error: error.message };
    }
  };

  return { 
    currentStep, 
    eventData, 
    updateEventData, 
    nextStep, 
    prevStep, 
    publishEvent, 
    draftId 
  };
};
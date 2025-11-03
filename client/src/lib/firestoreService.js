// src/lib/firestoreService.js - ENHANCED MOCK DATA
const mockEventsData = {
  '1': {
    id: '1',
    title: 'Electronic Music Festival',
    description: 'Experience the best electronic artists from around the world in an unforgettable night.',
    category: 'music',
    type: 'in-person',
    dateTime: {
      start: '2024-03-15T20:00:00Z',
      end: '2024-03-16T02:00:00Z',
    },
    location: {
      venue: 'Downtown Arena',
      address: { city: 'New York', country: 'USA' },
    },
    pricing: {
      type: 'paid',
      tickets: [{ name: 'General Admission', price: 75, quantity: 100 }],
    },
    capacity: { total: 100, available: 85 },
    stats: { views: 1250, likes: 89, ticketsSold: 15 },
    features: {
      hasFood: true,
      isAccessible: true,
      parkingAvailable: false,
      ageRestricted: true,
    },
    organizer: { displayName: 'Electro Events Inc.' },
  },
  '2': {
    id: '2',
    title: 'Tech Conference 2024',
    description: 'Join industry leaders and innovators for a day of inspiring talks, workshops, and networking.',
    category: 'tech',
    type: 'in-person',
    dateTime: {
      start: '2024-04-20T09:00:00Z',
      end: '2024-04-20T18:00:00Z',
    },
    location: {
      venue: 'Convention Center',
      address: { city: 'San Francisco', country: 'USA' },
    },
    pricing: {
      type: 'paid',
      tickets: [{ name: 'Standard Pass', price: 199, quantity: 200 }],
    },
    capacity: { total: 200, available: 150 },
    stats: { views: 890, likes: 45, ticketsSold: 50 },
    features: { hasFood: true, isAccessible: true, parkingAvailable: true },
    organizer: { displayName: 'Innovate Summit' },
  },
  '3': {
    id: '3',
    title: 'Cooking Masterclass',
    description: 'Learn from world‑renowned chefs in this interactive cooking workshop!',
    category: 'food',
    type: 'in-person',
    dateTime: {
      start: '2024-05-10T14:00:00Z',
      end: '2024-05-10T17:00:00Z',
    },
    location: {
      venue: 'Culinary Institute',
      address: { city: 'Chicago', country: 'USA' },
    },
    pricing: {
      type: 'paid',
      tickets: [{ name: 'Workshop Ticket', price: 120, quantity: 30 }],
    },
    capacity: { total: 30, available: 12 },
    stats: { views: 450, likes: 23, ticketsSold: 18 },
    organizer: { displayName: 'Culinary Experts' },
  },
};

// Enhanced mock reviews with better data
let mockReviews = {
  '1': [
    {
      id: 'r1',
      eventId: '1',
      userId: 'u1',
      userDisplayName: 'Alex Johnson',
      userPhotoURL: null,
      rating: 5,
      comment: 'Absolutely incredible festival! The production quality was top-notch and the artists were amazing.',
      createdAt: new Date('2024-03-16T10:00:00Z').toISOString(),
      helpful: 12,
      reported: false
    },
    {
      id: 'r2',
      eventId: '1',
      userId: 'u2',
      userDisplayName: 'Sarah Miller',
      userPhotoURL: null,
      rating: 4,
      comment: 'Great music and atmosphere! The sound system was fantastic, though the lines for drinks were a bit long.',
      createdAt: new Date('2024-03-16T11:30:00Z').toISOString(),
      helpful: 8,
      reported: false
    },
    {
      id: 'r3',
      eventId: '1',
      userId: 'u3',
      userDisplayName: 'Mike Chen',
      userPhotoURL: null,
      rating: 5,
      comment: 'Best electronic event I have been to this year! Will definitely come back next time.',
      createdAt: new Date('2024-03-17T09:15:00Z').toISOString(),
      helpful: 15,
      reported: false
    }
  ],
  '2': [
    {
      id: 'r4',
      eventId: '2',
      userId: 'u4',
      userDisplayName: 'Dr. Jane Smith',
      userPhotoURL: null,
      rating: 5,
      comment: 'Extremely insightful conference. The AI keynote was particularly groundbreaking.',
      createdAt: new Date('2024-04-21T09:00:00Z').toISOString(),
      helpful: 20,
      reported: false
    },
    {
      id: 'r5',
      eventId: '2',
      userId: 'u5',
      userDisplayName: 'Robert Kim',
      userPhotoURL: null,
      rating: 4,
      comment: 'Great networking opportunities and well-organized sessions. Looking forward to next year!',
      createdAt: new Date('2024-04-21T14:30:00Z').toISOString(),
      helpful: 6,
      reported: false
    }
  ],
  '3': []
};

export const eventsService = {
  getEvent: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const event = mockEventsData[id];
    return event 
      ? { success: true, data: event }
      : { success: false, error: 'Event not found' };
  },

  incrementViews: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 50));
    if (mockEventsData[id]) {
      mockEventsData[id].stats.views = (mockEventsData[id].stats.views || 0) + 1;
    }
    return { success: true };
  },

  getEvents: async () => ({ 
    success: true, 
    data: Object.values(mockEventsData) 
  }),

  createEvent: async (data) => ({
    success: true,
    data: { id: 'new_' + Date.now(), ...data }
  }),
};

export const reviewsService = {
  getReviews: async (eventId) => {
    await new Promise(resolve => setTimeout(resolve, 150));
    const reviews = mockReviews[eventId] || [];
    // Sort by date (newest first)
    const sortedReviews = [...reviews].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    return { success: true, data: sortedReviews };
  },

  addReview: async (reviewData) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    if (!reviewData.eventId) {
      return { success: false, error: 'Missing eventId' };
    }

    const newReview = {
      id: 'r' + Date.now() + Math.random().toString(36).substr(2, 5),
      createdAt: new Date().toISOString(),
      ...reviewData,
      helpful: 0,
      reported: false
    };

    if (!mockReviews[reviewData.eventId]) {
      mockReviews[reviewData.eventId] = [];
    }
    
    mockReviews[reviewData.eventId].unshift(newReview);
    
    return { success: true, data: newReview };
  }
};

export default {
  eventsService,
  reviewsService
};
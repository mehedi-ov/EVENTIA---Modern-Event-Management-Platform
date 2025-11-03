import { eventsService } from '../lib/firestoreService';
import { useAuth } from '../context/AuthContext';

// Sample events data
const sampleEvents = [
  {
    title: "Electronic Music Festival",
    description: "Experience the best electronic music artists from around the world in an unforgettable night of music and lights. Join us for a spectacular show featuring top DJs, stunning visual effects, and an amazing crowd.",
    category: "music",
    type: "in-person",
    dateTime: {
      start: "2024-04-15T20:00:00Z",
      end: "2024-04-16T02:00:00Z"
    },
    location: {
      venue: "Downtown Arena",
      address: {
        city: "New York",
        country: "USA"
      }
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "General Admission",
          price: 75,
          quantity: 500,
          description: "Standard access to the event"
        },
        {
          name: "VIP",
          price: 150,
          quantity: 100,
          description: "VIP access with premium viewing and amenities"
        },
        {
          name: "Early Bird",
          price: 50,
          quantity: 200,
          description: "Limited early bird tickets"
        }
      ]
    },
    capacity: {
      total: 800,
      available: 800
    },
    features: {
      hasFood: true,
      isAccessible: true,
      parkingAvailable: true,
      ageRestricted: true
    },
    schedule: [
      {
        time: "2024-04-15T20:00:00Z",
        title: "Doors Open",
        description: "Venue opens for attendees"
      },
      {
        time: "2024-04-15T21:00:00Z",
        title: "Opening DJ Set",
        description: "Warm-up set by DJ Spark"
      },
      {
        time: "2024-04-15T22:30:00Z",
        title: "Headliner Performance",
        description: "Main performance by Electric Symphony",
        speaker: "Electric Symphony"
      }
    ],
    tags: ["music", "festival", "electronic", "dance"],
    featured: true,
    status: "published"
  },
  {
    title: "Tech Conference 2024",
    description: "Join industry leaders and innovators for a day of inspiring talks, workshops, and networking. Learn about the latest trends in technology and connect with like-minded professionals.",
    category: "conference",
    type: "in-person",
    dateTime: {
      start: "2024-05-10T09:00:00Z",
      end: "2024-05-10T17:00:00Z"
    },
    location: {
      venue: "Convention Center",
      address: {
        city: "San Francisco",
        country: "USA"
      }
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "General Pass",
          price: 199,
          quantity: 300,
          description: "Access to all talks and exhibitions"
        },
        {
          name: "Student Pass",
          price: 99,
          quantity: 100,
          description: "Discounted pass for students"
        }
      ]
    },
    capacity: {
      total: 400,
      available: 400
    },
    features: {
      hasFood: true,
      isAccessible: true,
      parkingAvailable: false,
      ageRestricted: false
    },
    schedule: [
      {
        time: "2024-05-10T09:00:00Z",
        title: "Registration & Breakfast",
        description: "Check-in and networking"
      },
      {
        time: "2024-05-10T10:00:00Z",
        title: "Keynote: Future of AI",
        description: "Opening keynote address",
        speaker: "Dr. Sarah Chen"
      }
    ],
    tags: ["tech", "conference", "innovation", "networking"],
    featured: true,
    status: "published"
  },
  {
    title: "Cooking Masterclass",
    description: "Learn from award-winning chefs in this hands-on cooking workshop. Discover secret techniques and create amazing dishes you can recreate at home.",
    category: "food",
    type: "in-person",
    dateTime: {
      start: "2024-04-20T14:00:00Z",
      end: "2024-04-20T17:00:00Z"
    },
    location: {
      venue: "Culinary Arts Center",
      address: {
        city: "Chicago",
        country: "USA"
      }
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "Workshop Ticket",
          price: 120,
          quantity: 25,
          description: "Full participation in the cooking class"
        }
      ]
    },
    capacity: {
      total: 25,
      available: 25
    },
    features: {
      hasFood: true,
      isAccessible: true,
      parkingAvailable: true,
      ageRestricted: false
    },
    tags: ["cooking", "food", "workshop", "culinary"],
    featured: false,
    status: "published"
  },
  {
    title: "Virtual Design Summit",
    description: "A global online gathering of designers sharing insights, tools, and strategies for modern design challenges. Join from anywhere in the world!",
    category: "workshop",
    type: "online",
    location: {
      onlineUrl: "https://meet.eventia.com/design-summit"
    },
    pricing: {
      type: "free",
      tickets: [
        {
          name: "Free Access",
          price: 0,
          quantity: 1000,
          description: "Free access to all virtual sessions"
        }
      ]
    },
    capacity: {
      total: 1000,
      available: 1000
    },
    dateTime: {
      start: "2024-04-25T10:00:00Z",
      end: "2024-04-25T16:00:00Z"
    },
    tags: ["design", "virtual", "online", "creative"],
    featured: true,
    status: "published"
  }
];

export const seedSampleEvents = async (userId) => {
  try {
    console.log('Starting to seed sample events...');
    
    for (const eventData of sampleEvents) {
      const result = await eventsService.createEvent(eventData, userId);
      if (result.success) {
        console.log(`✅ Created event: ${eventData.title}`);
      } else {
        console.log(`❌ Failed to create event: ${eventData.title}`, result.error);
      }
    }
    
    console.log('🎉 Sample events seeding completed!');
    return { success: true };
  } catch (error) {
    console.error('Error seeding events:', error);
    return { success: false, error: error.message };
  }
};
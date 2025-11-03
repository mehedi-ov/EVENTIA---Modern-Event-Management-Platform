import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from '../models/Event.js';
import User from '../models/User.js';

dotenv.config();

const sampleEvents = [
  {
    title: "Tech Conference 2024",
    description: "Join us for the biggest tech conference of the year featuring industry leaders, workshops, and networking opportunities.",
    shortDescription: "Annual technology conference with industry experts",
    category: "conference",
    type: "in-person",
    dateTime: {
      start: new Date('2024-12-15T09:00:00'),
      end: new Date('2024-12-15T18:00:00')
    },
    location: {
      venue: "Convention Center",
      address: {
        street: "123 Tech Street",
        city: "San Francisco",
        state: "CA",
        country: "USA",
        zipCode: "94105"
      },
      coordinates: {
        lat: 37.7749,
        lng: -122.4194
      }
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "General Admission",
          price: 99,
          quantity: 200,
          description: "Access to all talks and exhibitions",
          benefits: ["Conference Access", "Lunch", "Networking"]
        },
        {
          name: "VIP Pass",
          price: 199,
          quantity: 50,
          description: "VIP access with premium benefits",
          benefits: ["VIP Lounge", "Premium Seating", "Meet & Greet"]
        }
      ]
    },
    capacity: {
      total: 250
    },
    tags: ["technology", "conference", "networking", "workshops"],
    status: "published",
    features: {
      isFeatured: true,
      hasFood: true,
      hasDrinks: true,
      isAccessible: true,
      parkingAvailable: true
    },
    schedule: [
      {
        time: new Date('2024-12-15T09:00:00'),
        title: "Opening Keynote",
        description: "Welcome and opening remarks",
        speaker: "John Doe"
      },
      {
        time: new Date('2024-12-15T11:00:00'),
        title: "AI Workshop",
        description: "Hands-on AI development workshop",
        speaker: "Jane Smith"
      }
    ]
  },
  {
    title: "Summer Music Festival",
    description: "Experience the ultimate summer music festival with top artists, food trucks, and amazing atmosphere.",
    shortDescription: "Outdoor music festival with popular artists",
    category: "music",
    type: "in-person",
    dateTime: {
      start: new Date('2024-07-20T14:00:00'),
      end: new Date('2024-07-20T23:00:00')
    },
    location: {
      venue: "Central Park",
      address: {
        street: "Park Avenue",
        city: "New York",
        state: "NY",
        country: "USA",
        zipCode: "10021"
      },
      coordinates: {
        lat: 40.7829,
        lng: -73.9654
      }
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "GA Ticket",
          price: 75,
          quantity: 1000,
          description: "General admission to the festival",
          benefits: ["Festival Access", "Food Trucks"]
        }
      ]
    },
    capacity: {
      total: 1000
    },
    tags: ["music", "festival", "summer", "outdoor"],
    status: "published",
    features: {
      isFeatured: true,
      hasFood: true,
      hasDrinks: true,
      ageRestricted: true,
      minAge: 18
    }
  },
  {
    title: "React Development Workshop",
    description: "Learn React from scratch with our expert instructors. Hands-on coding and real-world projects.",
    shortDescription: "Beginner to advanced React workshop",
    category: "workshop",
    type: "online",
    dateTime: {
      start: new Date('2024-08-10T10:00:00'),
      end: new Date('2024-08-10T16:00:00')
    },
    location: {
      onlineUrl: "https://meet.google.com/abc-def-ghi"
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "Workshop Access",
          price: 49,
          quantity: 100,
          description: "Full access to the online workshop",
          benefits: ["Live Coding", "Q&A Session", "Resource Materials"]
        }
      ]
    },
    capacity: {
      total: 100
    },
    tags: ["react", "programming", "web development", "javascript"],
    status: "published",
    features: {
      isFeatured: false
    }
  },
  {
    title: "Food & Wine Tasting",
    description: "Indulge in exquisite food and wine pairings from around the world with expert sommeliers.",
    shortDescription: "Gourmet food and wine tasting event",
    category: "food",
    type: "in-person",
    dateTime: {
      start: new Date('2024-09-05T18:00:00'),
      end: new Date('2024-09-05T22:00:00')
    },
    location: {
      venue: "Grand Hotel Ballroom",
      address: {
        street: "456 Gourmet Ave",
        city: "Chicago",
        state: "IL",
        country: "USA",
        zipCode: "60601"
      }
    },
    pricing: {
      type: "paid",
      tickets: [
        {
          name: "Tasting Ticket",
          price: 120,
          quantity: 80,
          description: "Full food and wine tasting experience",
          benefits: ["5-Course Meal", "Wine Pairings", "Expert Guidance"]
        }
      ]
    },
    capacity: {
      total: 80
    },
    tags: ["food", "wine", "tasting", "gourmet"],
    status: "published",
    features: {
      isFeatured: true,
      hasFood: true,
      hasDrinks: true
    }
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'eventia_db' });
    console.log('✅ Connected to MongoDB');

    // Clear existing events
    await Event.deleteMany({});
    console.log('✅ Cleared existing events');

    // Create a sample organizer user
    let organizer = await User.findOne({ email: 'organizer@example.com' });
    if (!organizer) {
      organizer = await User.create({
        uid: 'org-123',
        email: 'organizer@example.com',
        displayName: 'Event Organizer',
        role: 'organizer'
      });
      console.log('✅ Created organizer user');
    }

    // Add organizer to all events
    const eventsWithOrganizer = sampleEvents.map(event => ({
      ...event,
      organizer: organizer._id,
      organizerInfo: {
        name: organizer.displayName,
        email: organizer.email
      }
    }));

    // Insert sample events
    await Event.insertMany(eventsWithOrganizer);
    console.log('✅ Sample events created successfully');

    // Display created events
    const events = await Event.find({}).populate('organizer', 'displayName email');
    console.log(`\n📅 Created ${events.length} events:`);
    events.forEach(event => {
      console.log(`   - ${event.title} (${event.category})`);
    });

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 10000;

// CORS configuration
app.use(cors({
  origin: [
    'https://eventmovi.netlify.app', // Your Netlify frontend
    'http://localhost:5173',
    'http://localhost:3000',
    'https://eventia-modern-event-management-platform.onrender.com'
  ],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));

// ==================== ROUTES ====================

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 EVENTIA Backend API is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    frontend: 'https://eventmovi.netlify.app',
    status: '🟢 Live with Mock Data',
    endpoints: {
      health: '/health',
      api_info: '/api',
      events: '/api/events',
      event_detail: '/api/events/:id',
      featured_events: '/api/events/featured',
      payment: '/api/payment/create-session',
      orders: '/api/orders',
      ai_recommendations: '/api/ai/recommendations'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: '🚀 EVENTIA API is running successfully!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Mock Data Mode',
    version: '1.0.0',
    uptime: process.uptime(),
    frontend: 'https://eventmovi.netlify.app'
  });
});

// API info endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to EVENTIA API',
    version: '1.0.0',
    environment: process.env.NODE_ENV,
    status: 'Live with Mock Data',
    endpoints: {
      health: '/health',
      events: '/api/events',
      featured_events: '/api/events/featured',
      event_detail: '/api/events/:id',
      payment: '/api/payment/create-session',
      orders: '/api/orders',
      ai_recommendations: '/api/ai/recommendations'
    },
    documentation: 'All endpoints return mock data for demonstration'
  });
});

// ==================== EVENTS ROUTES ====================

// Get all events
app.get('/api/events', (req, res) => {
  const mockEvents = [
    {
      _id: '1',
      title: 'Electronic Music Festival',
      description: 'Experience the best electronic music artists from around the world in an unforgettable night of music and lights.',
      category: 'music',
      type: 'in-person',
      dateTime: {
        start: '2024-03-15T20:00:00Z',
        end: '2024-03-16T02:00:00Z'
      },
      location: {
        venue: 'Downtown Arena',
        address: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          country: 'USA',
          zipCode: '10001'
        }
      },
      pricing: {
        type: 'paid',
        tickets: [
          {
            name: 'General Admission',
            price: 75,
            quantity: 200,
            sold: 45
          },
          {
            name: 'VIP',
            price: 150,
            quantity: 50,
            sold: 12
          }
        ]
      },
      capacity: {
        total: 250,
        available: 193
      },
      status: 'published',
      images: [],
      tags: ['music', 'festival', 'electronic'],
      organizer: {
        name: 'Music Events Inc.',
        rating: 4.8
      }
    },
    {
      _id: '2',
      title: 'Tech Innovation Conference',
      description: 'Join industry leaders and innovators for a day of cutting-edge technology discussions and networking.',
      category: 'tech',
      type: 'hybrid',
      dateTime: {
        start: '2024-04-10T09:00:00Z',
        end: '2024-04-10T17:00:00Z'
      },
      location: {
        venue: 'Convention Center',
        address: {
          street: '456 Tech Avenue',
          city: 'San Francisco',
          state: 'CA',
          country: 'USA',
          zipCode: '94105'
        },
        onlineUrl: 'https://meet.tech-conference.com'
      },
      pricing: {
        type: 'paid',
        tickets: [
          {
            name: 'Standard Pass',
            price: 199,
            quantity: 300,
            sold: 150
          },
          {
            name: 'Student Pass',
            price: 99,
            quantity: 100,
            sold: 75
          }
        ]
      },
      capacity: {
        total: 400,
        available: 175
      },
      status: 'published',
      images: [],
      tags: ['tech', 'conference', 'innovation'],
      organizer: {
        name: 'Tech Summit Org',
        rating: 4.9
      }
    },
    {
      _id: '3',
      title: 'Art & Wine Festival',
      description: 'A sophisticated evening of fine art, wine tasting, and live music in a beautiful garden setting.',
      category: 'arts',
      type: 'in-person',
      dateTime: {
        start: '2024-05-20T18:00:00Z',
        end: '2024-05-20T23:00:00Z'
      },
      location: {
        venue: 'Botanical Gardens',
        address: {
          street: '789 Art Boulevard',
          city: 'Los Angeles',
          state: 'CA',
          country: 'USA',
          zipCode: '90210'
        }
      },
      pricing: {
        type: 'paid',
        tickets: [
          {
            name: 'General Admission',
            price: 65,
            quantity: 150,
            sold: 89
          },
          {
            name: 'VIP Experience',
            price: 120,
            quantity: 30,
            sold: 25
          }
        ]
      },
      capacity: {
        total: 180,
        available: 66
      },
      status: 'published',
      images: [],
      tags: ['art', 'wine', 'music', 'networking'],
      organizer: {
        name: 'Cultural Events LA',
        rating: 4.7
      }
    }
  ];
  
  res.json({ 
    success: true, 
    data: mockEvents,
    total: mockEvents.length,
    message: 'Events retrieved successfully'
  });
});

// Get featured events
app.get('/api/events/featured', (req, res) => {
  const featuredEvents = [
    {
      _id: '1',
      title: 'Electronic Music Festival',
      description: 'Experience the best electronic music artists from around the world.',
      category: 'music',
      dateTime: {
        start: '2024-03-15T20:00:00Z'
      },
      location: {
        venue: 'Downtown Arena',
        address: {
          city: 'New York'
        }
      },
      pricing: {
        type: 'paid',
        tickets: [
          {
            name: 'General Admission',
            price: 75
          }
        ]
      },
      images: [],
      isFeatured: true,
      featuredDescription: 'Headline event of the season!'
    },
    {
      _id: '2',
      title: 'Tech Innovation Conference',
      description: 'Join industry leaders and innovators for cutting-edge discussions.',
      category: 'tech',
      dateTime: {
        start: '2024-04-10T09:00:00Z'
      },
      location: {
        venue: 'Convention Center',
        address: {
          city: 'San Francisco'
        }
      },
      pricing: {
        type: 'paid',
        tickets: [
          {
            name: 'Standard Pass',
            price: 199
          }
        ]
      },
      images: [],
      isFeatured: true,
      featuredDescription: 'Network with tech pioneers'
    }
  ];
  
  res.json({ 
    success: true, 
    data: featuredEvents,
    message: 'Featured events retrieved successfully'
  });
});

// Get single event by ID
app.get('/api/events/:id', (req, res) => {
  const eventId = req.params.id;
  
  const mockEvent = {
    _id: eventId,
    title: 'Electronic Music Festival',
    description: 'Experience the best electronic music artists from around the world in an unforgettable night of music and lights. This event features state-of-the-art sound systems, stunning visual effects, and performances by top DJs from around the globe.',
    category: 'music',
    type: 'in-person',
    dateTime: {
      start: '2024-03-15T20:00:00Z',
      end: '2024-03-16T02:00:00Z'
    },
    location: {
      venue: 'Downtown Arena',
      address: {
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipCode: '10001'
      },
      coordinates: {
        lat: 40.7128,
        lng: -74.0060
      }
    },
    pricing: {
      type: 'paid',
      tickets: [
        {
          name: 'General Admission',
          price: 75,
          quantity: 200,
          sold: 45,
          description: 'Standard entry to the festival with access to all main stages'
        },
        {
          name: 'VIP',
          price: 150,
          quantity: 50,
          sold: 12,
          description: 'VIP access with premium viewing area, complimentary drinks, and private lounge'
        },
        {
          name: 'VVIP',
          price: 300,
          quantity: 20,
          sold: 5,
          description: 'Ultimate experience with backstage access, meet & greet with artists'
        }
      ]
    },
    capacity: {
      total: 270,
      available: 208
    },
    status: 'published',
    images: [
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['music', 'festival', 'electronic', 'dance', 'live-performance'],
    schedule: [
      {
        time: '2024-03-15T20:00:00Z',
        title: 'Opening Ceremony',
        description: 'Welcome and opening performances by local artists'
      },
      {
        time: '2024-03-15T21:00:00Z',
        title: 'Main Performances',
        description: 'Featured artists take the stage'
      },
      {
        time: '2024-03-15T23:00:00Z',
        title: 'Headline Act',
        description: 'International DJ performance'
      },
      {
        time: '2024-03-16T01:00:00Z',
        title: 'Closing Set',
        description: 'Final performances and fireworks'
      }
    ],
    features: {
      isFeatured: true,
      hasFood: true,
      hasDrinks: true,
      isAccessible: true,
      parkingAvailable: true,
      ageRestriction: '18+',
      dressCode: 'Casual'
    },
    organizer: {
      name: 'Music Events Inc.',
      email: 'contact@musicevents.com',
      phone: '+1-555-0123',
      rating: 4.8,
      totalEvents: 47
    },
    reviews: [
      {
        user: 'Alex Johnson',
        rating: 5,
        comment: 'Amazing atmosphere and great music! Will definitely come again.',
        date: '2024-02-15T00:00:00Z'
      },
      {
        user: 'Sarah Miller',
        rating: 4,
        comment: 'Well organized event. Sound quality was excellent.',
        date: '2024-02-10T00:00:00Z'
      }
    ]
  };
  
  res.json({ 
    success: true, 
    data: mockEvent,
    message: 'Event details retrieved successfully'
  });
});

// ==================== PAYMENT & ORDERS ROUTES ====================

// Create payment session
app.post('/api/payment/create-session', (req, res) => {
  const { eventId, tickets, totalAmount, customerInfo } = req.body;
  
  // Mock payment session response
  const mockSession = {
    success: true,
    sessionId: 'cs_test_mock_' + Date.now(),
    url: `${process.env.CLIENT_URL || 'https://eventmovi.netlify.app'}/payment/success?session_id=test_${Date.now()}`,
    orderId: 'order_' + Date.now(),
    amount: totalAmount,
    currency: 'usd',
    status: 'pending'
  };
  
  res.json(mockSession);
});

// Create order
app.post('/api/orders', (req, res) => {
  const { eventId, tickets, customerInfo, totalAmount } = req.body;
  
  // Create mock order
  const mockOrder = {
    _id: 'order_' + Date.now(),
    eventId,
    tickets,
    customerInfo,
    totalAmount: totalAmount || tickets.reduce((total, ticket) => total + (ticket.unitPrice * ticket.quantity), 0),
    paymentStatus: 'pending',
    orderStatus: 'confirmed',
    createdAt: new Date().toISOString(),
    orderNumber: 'EVT-' + Math.random().toString(36).substr(2, 9).toUpperCase()
  };
  
  res.status(201).json({ 
    success: true, 
    data: mockOrder,
    message: 'Order created successfully'
  });
});

// ==================== AI RECOMMENDATIONS ROUTE ====================

app.get('/api/ai/recommendations', (req, res) => {
  const { eventId } = req.query;
  
  const mockRecommendations = [
    {
      _id: 'rec1',
      title: 'Summer Music Festival',
      description: 'Outdoor music festival with multiple stages and food trucks',
      category: 'music',
      similarity: 0.87,
      dateTime: { start: '2024-06-15T14:00:00Z' },
      location: { venue: 'Central Park', address: { city: 'New York' } },
      pricing: { tickets: [{ name: 'General Admission', price: 80 }] },
      images: []
    },
    {
      _id: 'rec2',
      title: 'DJ Workshop & Masterclass',
      description: 'Learn mixing techniques from professional DJs with hands-on experience',
      category: 'workshop',
      similarity: 0.76,
      dateTime: { start: '2024-04-05T11:00:00Z' },
      location: { venue: 'Music Academy', address: { city: 'Brooklyn' } },
      pricing: { tickets: [{ name: 'Workshop Pass', price: 45 }] },
      images: []
    },
    {
      _id: 'rec3',
      title: 'Jazz Night Under the Stars',
      description: 'Intimate jazz performance in a rooftop setting with city views',
      category: 'music',
      similarity: 0.69,
      dateTime: { start: '2024-03-25T19:00:00Z' },
      location: { venue: 'Skyline Rooftop', address: { city: 'New York' } },
      pricing: { tickets: [{ name: 'General Admission', price: 60 }] },
      images: []
    }
  ];
  
  res.json({ 
    success: true, 
    data: mockRecommendations,
    message: 'AI recommendations generated successfully'
  });
});

// ==================== ERROR HANDLING ====================

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    suggestion: 'Check the /api endpoint for available routes',
    availableEndpoints: [
      'GET /',
      'GET /health',
      'GET /api',
      'GET /api/events',
      'GET /api/events/featured',
      'GET /api/events/:id',
      'POST /api/payment/create-session',
      'POST /api/orders',
      'GET /api/ai/recommendations'
    ]
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  
  res.status(err.statusCode || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

// ==================== DATABASE & SERVER START ====================

// MongoDB connection with graceful fallback
const connectDB = async () => {
  try {
    if (process.env.MONGO_URI && !process.env.MONGO_URI.includes('localhost')) {
      await mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("✅ MongoDB connected successfully");
      return true;
    } else {
      console.log("🔄 Using mock data mode - MongoDB not configured");
      return false;
    }
  } catch (error) {
    console.log("🔄 Using mock data - MongoDB connection failed:", error.message);
    return false;
  }
};

// Start server
const startServer = async () => {
  const dbConnected = await connectDB();
  
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`
🎪 EVENTIA SERVER STARTED SUCCESSFULLY!
📍 Port: ${PORT}
🌐 Environment: ${process.env.NODE_ENV || 'development'}
🗄️ Database: ${dbConnected ? '✅ Connected' : '🔄 Mock Data Mode'}
🔗 Frontend: https://eventmovi.netlify.app
📊 Health: https://eventia-modern-event-management-platform.onrender.com/health
🚀 Server is ready to handle requests!
    `);
  });
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('🛑 Shutting down server gracefully...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('🛑 Server termination signal received...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed');
  process.exit(0);
});

// Start the server
startServer();

export default app;
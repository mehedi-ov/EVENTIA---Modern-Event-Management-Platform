import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Compression middleware
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  }
});
app.use('/api/', limiter);

// CORS configuration
const allowedOrigins = [
  process.env.CLIENT_URL,
  'https://your-frontend.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000'
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));

// Connect to MongoDB with production optimizations
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/eventia', 
      {
        dbName: 'eventia_db',
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      }
    );
    console.log("✅ MongoDB connected successfully to:", conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

connectDB();

// Enhanced health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: '🚀 EVENTIA API is running successfully!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    version: '1.0.0',
    uptime: process.uptime()
  });
});

// API info endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to EVENTIA API',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    endpoints: {
      health: '/health',
      events: '/api/events',
      featured_events: '/api/events/featured',
      event_detail: '/api/events/:id',
      payment: '/api/payment/create-session',
      orders: '/api/orders',
      ai_recommendations: '/api/ai/recommendations'
    }
  });
});

// Mock events endpoint (keep your existing data)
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
      tags: ['music', 'festival', 'electronic']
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
      tags: ['tech', 'conference', 'innovation']
    }
  ];
  
  res.json({ success: true, data: mockEvents });
});

// Keep all your existing mock endpoints...
// (Your existing /api/events/:id, /api/events/featured, /api/payment/create-session, etc.)

// Mock event detail endpoint
app.get('/api/events/:id', (req, res) => {
  const eventId = req.params.id;
  const mockEvent = {
    _id: eventId,
    title: 'Electronic Music Festival',
    description: 'Experience the best electronic music artists from around the world in an unforgettable night of music and lights. This event features state-of-the-art sound systems, stunning visual effects, and performances by top DJs.',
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
          sold: 45,
          description: 'Standard entry to the festival'
        },
        {
          name: 'VIP',
          price: 150,
          quantity: 50,
          sold: 12,
          description: 'VIP access with premium viewing area and complimentary drinks'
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
    schedule: [
      {
        time: '2024-03-15T20:00:00Z',
        title: 'Opening Ceremony',
        description: 'Welcome and opening performances'
      },
      {
        time: '2024-03-15T21:00:00Z',
        title: 'Main Performances',
        description: 'Featured artists take the stage'
      }
    ],
    features: {
      isFeatured: true,
      hasFood: true,
      hasDrinks: true,
      isAccessible: true,
      parkingAvailable: true
    }
  };
  
  res.json({ success: true, data: mockEvent });
});

// Mock featured events endpoint
app.get('/api/events/featured', (req, res) => {
  const mockEvents = [
    {
      _id: '1',
      title: 'Electronic Music Festival',
      description: 'Experience the best electronic music artists',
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
      }
    },
    {
      _id: '2',
      title: 'Tech Innovation Conference',
      description: 'Join industry leaders and innovators',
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
      }
    }
  ];
  
  res.json({ success: true, data: mockEvents });
});

// Mock payment endpoint
app.post('/api/payment/create-session', (req, res) => {
  const { orderId } = req.body;
  
  // Return mock session for testing
  res.json({
    success: true,
    sessionId: 'cs_test_mock_' + Date.now(),
    url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/payment/success?session_id=test_${Date.now()}`
  });
});

// Mock orders endpoint
app.post('/api/orders', (req, res) => {
  const { eventId, tickets, customerInfo } = req.body;
  
  // Create mock order
  const mockOrder = {
    _id: 'order_' + Date.now(),
    eventId,
    tickets,
    customerInfo,
    totalAmount: tickets.reduce((total, ticket) => total + (ticket.unitPrice * ticket.quantity), 0),
    paymentStatus: 'pending',
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json({ success: true, data: mockOrder });
});

// Mock AI recommendations endpoint
app.get('/api/ai/recommendations', (req, res) => {
  const { eventId } = req.query;
  
  const mockRecommendations = [
    {
      _id: 'rec1',
      title: 'Summer Music Festival',
      description: 'Outdoor music festival with multiple stages',
      category: 'music',
      similarity: 0.87
    },
    {
      _id: 'rec2',
      title: 'DJ Workshop',
      description: 'Learn mixing techniques from professional DJs',
      category: 'workshop',
      similarity: 0.76
    }
  ];
  
  res.json({ success: true, data: mockRecommendations });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    suggestion: 'Check the /api endpoint for available routes'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  // Handle CORS errors
  if (err.message.includes('CORS')) {
    return res.status(403).json({
      success: false,
      message: 'CORS policy violation',
      details: err.message
    });
  }
  
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('🛑 Shutting down server gracefully...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed.');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('🛑 Server termination signal received...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed.');
  process.exit(0);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
  🎪 EVENTIA SERVER STARTED SUCCESSFULLY!
  
  📍 Port: ${PORT}
  🌐 Environment: ${process.env.NODE_ENV || 'development'}
  🗄️ Database: ${mongoose.connection.readyState === 1 ? '✅ Connected' : '❌ Disconnected'}
  🔗 Client URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}
  📊 API Health: https://your-backend.onrender.com/health
  📚 API Info: https://your-backend.onrender.com/api
  
  🚀 Server is ready to handle requests!
  `);
});

export default app;
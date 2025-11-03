import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: true,
    enum: ['music', 'conference', 'workshop', 'sports', 'arts', 'food', 'tech', 'business', 'networking', 'other']
  },
  type: {
    type: String,
    enum: ['online', 'in-person', 'hybrid'],
    default: 'in-person'
  },
  dateTime: {
    start: { type: Date, required: true },
    end: { type: Date, required: true }
  },
  location: {
    venue: String,
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String
    },
    onlineUrl: String
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  pricing: {
    type: {
      type: String,
      enum: ['free', 'paid', 'donation'],
      default: 'free'
    },
    tickets: [{
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      sold: { type: Number, default: 0 }
    }]
  },
  capacity: {
    total: Number,
    available: Number
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled', 'sold-out', 'completed'],
    default: 'draft'
  },
  images: [String],
  tags: [String]
}, {
  timestamps: true
});

export default mongoose.model('Event', eventSchema);
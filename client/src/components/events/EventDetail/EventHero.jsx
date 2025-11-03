import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, Share2, Heart } from 'lucide-react';
import { eventCategories, eventTypes } from '../../../lib/api';

const EventHero = ({ event, onBookTickets }) => {
  // Add safety checks for undefined data
  if (!event) {
    return (
      <div className="relative bg-space-gray rounded-3xl overflow-hidden mb-8 p-12 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-bold text-white mb-4">Event not found</h1>
      </div>
    );
  }

  const category = eventCategories.find(cat => cat.value === event.category) || { label: 'Event', color: 'bg-gray-500' };
  const eventType = eventTypes.find(type => type.value === event.type) || { label: 'Event' };

  // Safe date formatting with fallbacks
  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBA';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return 'Date TBA';
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'Time TBA';
    try {
      return new Date(dateString).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit'
      });
    } catch {
      return 'Time TBA';
    }
  };

  const getPriceDisplay = () => {
    if (!event.pricing) return 'Price TBA';
    if (event.pricing.type === 'free') return 'Free';
    if (event.pricing.tickets?.length > 0) {
      const minPrice = Math.min(...event.pricing.tickets.map(t => t.price));
      return `From $${minPrice}`;
    }
    return 'Paid';
  };

  // Safe data access with fallbacks
  const eventDateTime = event.dateTime || { start: null, end: null };
  const eventLocation = event.location || {};
  const eventCapacity = event.capacity || { total: 0, available: 0 };
  const eventFeatures = event.features || {};

  return (
    <div className="relative bg-space-gray rounded-3xl overflow-hidden mb-8">
      {/* Background Image */}
      <div className="absolute inset-0">
        {event.images?.banner ? (
          <img
            src={event.images.banner}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gold-accent/10 to-neon-cyan/10" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent" />
      </div>

      <div className="relative z-10 p-8 lg:p-12">
        <div className="max-w-4xl">
          {/* Category and Type Badges */}
          <div className="flex flex-wrap gap-3 mb-4">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm ${category.color} text-white`}>
              {category.label}
            </span>
            <span className="px-4 py-2 rounded-full text-sm font-medium bg-dark-bg/80 text-white backdrop-blur-sm">
              {eventType.label}
            </span>
            {eventFeatures.isFeatured && (
              <span className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-gold-accent to-neon-cyan text-dark-bg backdrop-blur-sm">
                ⭐ Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {event.title || 'Untitled Event'}
          </h1>

          {/* Short Description */}
          <p className="text-xl text-gray-300 mb-8 max-w-2xl">
            {event.shortDescription || event.description || 'No description available.'}
          </p>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Date */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gold-accent/20 rounded-xl">
                <Calendar className="w-6 h-6 text-gold-accent" />
              </div>
              <div>
                <div className="text-white font-semibold">{formatDate(eventDateTime.start)}</div>
                <div className="text-gray-400 text-sm">{formatTime(eventDateTime.start)}</div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-neon-cyan/20 rounded-xl">
                <MapPin className="w-6 h-6 text-neon-cyan" />
              </div>
              <div>
                <div className="text-white font-semibold">
                  {event.type === 'online' ? 'Online Event' : eventLocation.venue || 'Venue TBA'}
                </div>
                <div className="text-gray-400 text-sm">
                  {event.type === 'online' 
                    ? (eventLocation.onlineUrl || 'Online') 
                    : `${eventLocation.address?.city || 'City'}, ${eventLocation.address?.country || 'Country'}`}
                </div>
              </div>
            </div>

            {/* Capacity */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-electric-blue/20 rounded-xl">
                <Users className="w-6 h-6 text-electric-blue" />
              </div>
              <div>
                <div className="text-white font-semibold">
                  {eventCapacity.available || eventCapacity.total} / {eventCapacity.total || '?'}
                </div>
                <div className="text-gray-400 text-sm">Spots available</div>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Clock className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <div className="text-white font-semibold">
                  {formatTime(eventDateTime.start)} - {formatTime(eventDateTime.end)}
                </div>
                <div className="text-gray-400 text-sm">Event duration</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBookTickets}
              className="px-8 py-4 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-bold rounded-xl hover:shadow-gold-glow transition-all duration-300"
            >
              Book Tickets - {getPriceDisplay()}
            </motion.button>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 bg-glass-dark border border-white/10 rounded-xl hover:border-gold-accent/50 hover:shadow-glow transition-all duration-300"
              >
                <Heart className="w-5 h-5 text-gray-400 hover:text-red-400 transition-colors" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 bg-glass-dark border border-white/10 rounded-xl hover:border-gold-accent/50 hover:shadow-glow transition-all duration-300"
              >
                <Share2 className="w-5 h-5 text-gray-400 hover:text-gold-accent transition-colors" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventHero;
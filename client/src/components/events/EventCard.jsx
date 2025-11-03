import { motion } from 'framer-motion';
import { Calendar, MapPin, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ event, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(event);
    } else {
      // Use event.id from Firestore
      navigate(`/event/${event.id}`);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      music: '🎵',
      conference: '💼',
      workshop: '🔧',
      sports: '⚽',
      food: '🍕',
      tech: '💻',
      business: '💼',
      arts: '🎨'
    };
    return icons[category] || '🎪';
  };

  // Safe data access with fallbacks
  const eventTitle = event.title || 'Untitled Event';
  const eventDescription = event.description || 'No description available';
  const eventCategory = event.category || 'general';
  const eventStartDate = event.dateTime?.start ? new Date(event.dateTime.start) : new Date();
  const eventVenue = event.location?.venue || (event.type === 'online' ? 'Online Event' : 'Location TBD');
  const eventCapacity = event.capacity?.available || event.capacity?.total || 'Unlimited';
  
  // Calculate minimum price
  const minPrice = event.pricing?.tickets?.length > 0 
    ? Math.min(...event.pricing.tickets.map(t => t.price || 0))
    : 0;

  return (
    <motion.div 
      whileHover={{ y: -8 }} 
      className="bg-glass-dark rounded-2xl p-6 cursor-pointer gold-border h-full flex flex-col"
      onClick={handleClick}
    >
      {/* Event Image/Placeholder */}
      <div className="aspect-video bg-gradient-to-br from-gold-accent/20 to-neon-cyan/10 rounded-xl mb-4 flex items-center justify-center">
        <span className="text-4xl">{getCategoryIcon(eventCategory)}</span>
      </div>
      
      {/* Event Info */}
      <div className="flex-1">
        <h3 className="font-bold text-lg text-white mb-2 line-clamp-2">{eventTitle}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{eventDescription}</p>
        
        {/* Date & Location */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Calendar className="w-4 h-4" />
            {eventStartDate.toLocaleDateString()}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MapPin className="w-4 h-4" />
            {eventVenue}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Users className="w-4 h-4" />
            {eventCapacity} spots left
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-4">
          {event.pricing?.type === 'free' || minPrice === 0 ? (
            <span className="text-green-400 font-semibold">Free</span>
          ) : (
            <div className="text-gold-accent font-bold">
              From ${minPrice}
            </div>
          )}
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full mt-auto py-2 bg-gold-accent text-dark-bg font-semibold rounded-lg hover:shadow-gold-glow transition-all">
        View Details
      </button>
    </motion.div>
  );
};

export default EventCard;
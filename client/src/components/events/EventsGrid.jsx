// src/components/events/EventsGrid.jsx
import { motion } from 'framer-motion';
import EventCard from './EventCard';
import LoadingSpinner from '../ui/LoadingSpinner';

const EventsGrid = ({ events, loading, onEventClick, viewMode = 'grid' }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="xl" />
        <p className="ml-4 text-gray-400">Loading events...</p>
      </div>
    );
  }

  if (!events || !events.length) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg">No events found</div>
      </div>
    );
  }

  const getKey = (event, index) => event._id || event.id || `event_${index}`;

  const Wrapper = viewMode === 'list' ? 'div' : 'div';
  const wrapperProps =
    viewMode === 'list'
      ? { className: 'space-y-4' }
      : { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' };

  return (
    <Wrapper {...wrapperProps}>
      {events.map((event, index) => (
        <motion.div
          key={getKey(event, index)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <EventCard event={event} onClick={onEventClick} />
        </motion.div>
      ))}
    </Wrapper>
  );
};

export default EventsGrid;
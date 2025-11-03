import { useNavigate } from 'react-router-dom';
import { useEvents } from '../../../hooks/useEvents';
import EventsGrid from '../EventsGrid';
import { LoadingSpinner } from '../../ui/LoadingSpinner';

const SimilarEvents = ({ currentEvent }) => {
  const { data: similarEvents, isLoading } = useEvents({
    category: currentEvent?.category,
    limit: 3
  });
  
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Safe data access
  const events = similarEvents?.data
    ?.filter(event => event?._id !== currentEvent?._id)
    ?.slice(0, 3) || [];

  if (events.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-8 text-center">
        Similar <span className="gradient-text">Events</span>
      </h2>
      <EventsGrid
        events={events}
        onEventClick={(event) => {
          navigate(`/event/${event._id}`);
        }}
      />
    </div>
  );
};

export default SimilarEvents;
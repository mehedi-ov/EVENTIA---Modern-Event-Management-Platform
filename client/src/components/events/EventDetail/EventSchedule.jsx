import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const EventSchedule = ({ schedule }) => {
  // Safe data access
  const eventSchedule = schedule || [];

  if (!eventSchedule || eventSchedule.length === 0) {
    return (
      <div className="bg-glass-dark rounded-2xl p-6 gold-border">
        <h2 className="text-2xl font-bold text-white mb-6">Event Schedule</h2>
        <div className="text-center py-8">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-bold text-white mb-2">Schedule Coming Soon</h3>
          <p className="text-gray-400">
            Event schedule will be announced closer to the event date.
          </p>
        </div>
      </div>
    );
  }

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

  return (
    <div className="bg-glass-dark rounded-2xl p-6 gold-border">
      <h2 className="text-2xl font-bold text-white mb-6">Event Schedule</h2>
      
      <div className="space-y-4">
        {eventSchedule.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-4 p-4 rounded-xl bg-dark-bg/30 hover:bg-dark-bg/50 transition-all duration-300"
          >
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gold-accent/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-gold-accent" />
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-white text-lg">
                {item.title || 'Activity'}
              </h3>
              <div className="text-gold-accent font-medium mt-1">
                {formatTime(item.time)}
              </div>
              {item.description && (
                <p className="text-gray-400 mt-2">{item.description}</p>
              )}
              {item.speaker && (
                <div className="text-gray-300 text-sm mt-2">
                  Speaker: <span className="text-gold-accent">{item.speaker}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EventSchedule;
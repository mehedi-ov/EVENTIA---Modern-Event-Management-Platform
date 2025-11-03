import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';

const EventLocation = ({ event }) => {
  // Safe data access with fallbacks
  const eventType = event?.type || 'in-person';
  const eventLocation = event?.location || {};
  const eventAddress = eventLocation?.address || {};
  const eventCoordinates = eventLocation?.coordinates || {};

  if (eventType === 'online') {
    return (
      <div className="bg-glass-dark rounded-2xl p-6 gold-border">
        <h2 className="text-2xl font-bold text-white mb-4">Online Event</h2>
        <div className="flex items-center gap-3 p-4 bg-dark-bg/30 rounded-xl">
          <div className="p-3 bg-neon-cyan/20 rounded-lg">
            <ExternalLink className="w-6 h-6 text-neon-cyan" />
          </div>
          <div className="flex-1">
            <div className="text-white font-semibold">Join Online</div>
            <a 
              href={eventLocation?.onlineUrl || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-cyan hover:text-electric-blue transition-colors break-all"
            >
              {eventLocation?.onlineUrl || 'Online event link will be provided'}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-glass-dark rounded-2xl p-6 gold-border">
      <h2 className="text-2xl font-bold text-white mb-4">Location</h2>
      
      <div className="space-y-4">
        {/* Venue Info */}
        <div className="flex items-start gap-3 p-4 bg-dark-bg/30 rounded-xl">
          <div className="p-3 bg-gold-accent/20 rounded-lg">
            <MapPin className="w-6 h-6 text-gold-accent" />
          </div>
          <div>
            <div className="text-white font-semibold text-lg">
              {eventLocation?.venue || 'Venue information coming soon'}
            </div>
            <div className="text-gray-300 mt-1">
              {eventAddress?.street && <div>{eventAddress.street}</div>}
              <div>
                {eventAddress?.city || 'City'}, {eventAddress?.state || 'State'} {eventAddress?.zipCode || ''}
              </div>
              <div>{eventAddress?.country || 'Country'}</div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="aspect-video bg-gradient-to-br from-gold-accent/10 to-neon-cyan/10 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gold-accent mx-auto mb-2" />
            <div className="text-white font-semibold">Interactive Map</div>
            <div className="text-gray-400 text-sm">Map integration coming soon</div>
          </div>
        </div>

        {/* Coordinates */}
        {eventCoordinates.lat && eventCoordinates.lng && (
          <div className="text-gray-400 text-sm">
            Coordinates: {eventCoordinates.lat.toFixed(6)}, {eventCoordinates.lng.toFixed(6)}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventLocation;
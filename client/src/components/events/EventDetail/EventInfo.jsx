import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const EventInfo = ({ event }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Safe data access with fallbacks
  const eventDescription = event?.description || 'No description available.';
  const eventFeatures = event?.features || {};
  const eventTags = event?.tags || [];

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const shouldShowReadMore = eventDescription.length > 500;

  return (
    <div className="bg-glass-dark rounded-2xl p-6 gold-border">
      <h2 className="text-2xl font-bold text-white mb-4">About This Event</h2>
      
      <div className="prose prose-invert max-w-none">
        <div className={`text-gray-300 leading-relaxed ${
          isExpanded ? '' : 'line-clamp-6'
        }`}>
          {eventDescription}
        </div>
        
        {shouldShowReadMore && (
          <button
            onClick={toggleExpand}
            className="flex items-center gap-2 mt-4 text-gold-accent hover:text-amber-400 transition-colors font-semibold"
          >
            {isExpanded ? (
              <>
                Show Less <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Read More <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </div>

      {/* Event Features */}
      {Object.keys(eventFeatures).length > 0 && (
        <div className="mt-6 pt-6 border-t border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Event Features</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {eventFeatures.hasFood && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-green-400 text-sm">🍕</span>
                </div>
                <span className="text-gray-300">Food Available</span>
              </div>
            )}
            {eventFeatures.hasDrinks && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-blue-400 text-sm">🍹</span>
                </div>
                <span className="text-gray-300">Drinks Available</span>
              </div>
            )}
            {eventFeatures.isAccessible && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-purple-400 text-sm">♿</span>
                </div>
                <span className="text-gray-300">Accessible</span>
              </div>
            )}
            {eventFeatures.parkingAvailable && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-yellow-400 text-sm">🅿️</span>
                </div>
                <span className="text-gray-300">Parking Available</span>
              </div>
            )}
            {eventFeatures.ageRestricted && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-red-400 text-sm">🔞</span>
                </div>
                <span className="text-gray-300">
                  Age Restricted ({eventFeatures.minAge || 18}+)
                </span>
              </div>
            )}
            {eventFeatures.isFeatured && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gold-accent/20 rounded-lg flex items-center justify-center">
                  <span className="text-gold-accent text-sm">⭐</span>
                </div>
                <span className="text-gray-300">Featured Event</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tags */}
      {eventTags.length > 0 && (
        <div className="mt-6 pt-6 border-t border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {eventTags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-dark-bg/50 text-gray-300 rounded-full text-sm border border-white/10"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EventInfo;
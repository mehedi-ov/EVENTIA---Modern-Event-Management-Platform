import { motion } from 'framer-motion';
import { useAIRecommendations } from '../../../hooks/useAIRecommendations';
import { Sparkles, Calendar, MapPin } from 'lucide-react';

const AIRecommendations = ({ eventId, currentEvent }) => {
  const { recommendations, loading, error } = useAIRecommendations(eventId);

  if (loading) {
    return (
      <div className="bg-glass-dark rounded-2xl p-6 gold-border">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-gold-accent" />
          <h2 className="text-2xl font-bold text-white">You Might Also Like</h2>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse flex gap-4 p-4 border border-white/10 rounded-xl">
              <div className="w-20 h-20 bg-gray-700 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-700 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !recommendations.length) {
    return null; // Don't show section if no recommendations
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-glass-dark rounded-2xl p-6 gold-border"
    >
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-6 h-6 text-gold-accent" />
        <h2 className="text-2xl font-bold text-white">You Might Also Like</h2>
      </div>

      <div className="space-y-4">
        {recommendations.map((event, index) => (
          <motion.div
            key={event._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-4 p-4 border border-white/10 rounded-xl hover:border-gold-accent/30 cursor-pointer group"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-gold-accent/20 to-neon-cyan/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-8 h-8 text-gold-accent" />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-white group-hover:text-gold-accent mb-1">
                {event.title}
              </h3>
              <p className="text-gray-400 text-sm mb-2 line-clamp-2">
                {event.description}
              </p>
              
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="capitalize">{event.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-gold-accent" />
                  {Math.round(event.similarity * 100)}% match
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AIRecommendations;
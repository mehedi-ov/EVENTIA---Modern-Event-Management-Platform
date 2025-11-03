import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown } from 'lucide-react';
import { eventCategories, eventTypes } from '../../lib/api';

const EventFilters = ({ filters, onFiltersChange, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const updateFilter = (key, value) => {
    onFiltersChange(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    onFiltersChange({});
    setIsOpen(false);
  };

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== undefined && value !== '' && value !== null
  );

  return (
    <div className={`relative ${className}`}>
      {/* Filter Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
          hasActiveFilters 
            ? 'bg-gold-accent text-dark-bg shadow-gold-glow' 
            : 'bg-glass-dark text-white border border-white/10 hover:border-gold-accent/50'
        }`}
      >
        <Filter className="w-4 h-4" />
        Filters
        {hasActiveFilters && (
          <span className="w-2 h-2 bg-dark-bg rounded-full"></span>
        )}
        <ChevronDown 
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </motion.button>

      {/* Filter Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-0 mt-2 w-80 bg-glass-dark backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl z-50"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">Filters</h3>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-6">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Category
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {eventCategories.map(category => (
                    <button
                      key={category.value}
                      onClick={() => updateFilter('category', 
                        filters.category === category.value ? undefined : category.value
                      )}
                      className={`p-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        filters.category === category.value
                          ? 'bg-gold-accent text-dark-bg shadow-glow'
                          : 'bg-dark-bg/50 text-gray-300 hover:bg-dark-bg/80 hover:text-white'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Event Type
                </label>
                <div className="space-y-2">
                  {eventTypes.map(type => (
                    <label key={type.value} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="eventType"
                        value={type.value}
                        checked={filters.type === type.value}
                        onChange={(e) => updateFilter('type', e.target.checked ? type.value : undefined)}
                        className="hidden"
                      />
                      <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        filters.type === type.value
                          ? 'border-gold-accent bg-gold-accent'
                          : 'border-gray-500 group-hover:border-gold-accent'
                      }`}></div>
                      <span className="text-gray-300 group-hover:text-white transition-colors">
                        {type.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Price Range
                </label>
                <div className="flex gap-4">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceMin || ''}
                    onChange={(e) => updateFilter('priceMin', e.target.value || undefined)}
                    className="flex-1 px-3 py-2 bg-dark-bg/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent/50"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceMax || ''}
                    onChange={(e) => updateFilter('priceMax', e.target.value || undefined)}
                    className="flex-1 px-3 py-2 bg-dark-bg/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent/50"
                  />
                </div>
              </div>

              {/* City Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  City
                </label>
                <input
                  type="text"
                  placeholder="Enter city..."
                  value={filters.city || ''}
                  onChange={(e) => updateFilter('city', e.target.value || undefined)}
                  className="w-full px-3 py-2 bg-dark-bg/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent/50"
                />
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {Object.entries(filters).map(([key, value]) => {
                    if (!value) return null;
                    
                    let displayValue = value;
                    if (key === 'category') {
                      displayValue = eventCategories.find(cat => cat.value === value)?.label || value;
                    } else if (key === 'type') {
                      displayValue = eventTypes.find(type => type.value === value)?.label || value;
                    }

                    return (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-gold-accent/20 text-gold-accent rounded-full text-xs"
                      >
                        {displayValue}
                        <button
                          onClick={() => updateFilter(key, undefined)}
                          className="hover:text-white transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default EventFilters;
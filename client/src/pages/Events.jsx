import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { eventsService } from '../lib/firestoreService';
import EventSearch from '../components/events/EventSearch';
import EventsGrid from '../components/events/EventsGrid';
import { Grid, List } from 'lucide-react';

const Events = () => {
  const [filters, setFilters] = useState({});
  const [viewMode, setViewMode] = useState('grid');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch events from Firestore
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const result = await eventsService.getEvents(filters);
        
        if (result.success) {
          setEvents(result.data);
        } else {
          setEvents([]);
        }
      } catch (error) {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [filters]);

  // Handle search
  const handleSearch = (search) => {
    setSearchTerm(search);
    
    if (search.trim()) {
      setFilters(prev => ({ ...prev, search }));
    } else {
      setFilters(prev => {
        const newFilters = { ...prev };
        delete newFilters.search;
        return newFilters;
      });
    }
  };

  // Filter events based on search term
  const filteredEvents = searchTerm 
    ? events.filter(event => 
        event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location?.venue?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : events;

  const categories = [
    { value: 'music', label: '🎵 Music' },
    { value: 'conference', label: '💼 Conference' },
    { value: 'workshop', label: '🔧 Workshop' },
    { value: 'sports', label: '⚽ Sports' },
    { value: 'food', label: '🍕 Food' },
    { value: 'tech', label: '💻 Tech' }
  ];

  const eventTypes = [
    { value: 'in-person', label: '📍 In-Person' },
    { value: 'online', label: '🌐 Online' },
    { value: 'hybrid', label: '🔀 Hybrid' }
  ];

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Discover Amazing Events</h1>
          <p className="text-gray-400 text-lg">Find your next unforgettable experience</p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <EventSearch
            onSearch={handleSearch}
            className="w-full"
          />

          {/* Filters Row */}
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-wrap gap-4">
              {/* Category Filter */}
              <select
                onChange={(e) => {
                  const value = e.target.value;
                  setFilters(prev => value ? { ...prev, category: value } : { ...prev });
                }}
                className="px-4 py-2 bg-glass-dark border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>

              {/* Type Filter */}
              <select
                onChange={(e) => {
                  const value = e.target.value;
                  setFilters(prev => value ? { ...prev, type: value } : { ...prev });
                }}
                className="px-4 py-2 bg-glass-dark border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
              >
                <option value="">All Types</option>
                {eventTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>

              {/* City Filter */}
              <input
                type="text"
                placeholder="City"
                onChange={(e) => {
                  const value = e.target.value;
                  setFilters(prev => value ? { ...prev, city: value } : { ...prev });
                }}
                className="px-4 py-2 bg-glass-dark border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-glass-dark rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-gold-accent text-dark-bg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'list' 
                    ? 'bg-gold-accent text-dark-bg' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Events Count */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6"
          >
            <p className="text-gray-400">
              Found <span className="text-gold-accent font-semibold">{filteredEvents.length}</span> events
              {searchTerm && ` for "${searchTerm}"`}
              {filters.category && ` in ${categories.find(c => c.value === filters.category)?.label}`}
            </p>
          </motion.div>
        )}

        {/* Events Grid */}
        <EventsGrid 
          events={filteredEvents} 
          loading={loading}
          viewMode={viewMode}
        />

        {/* Empty State */}
        {!loading && filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No events found</h3>
            <p className="text-gray-400 mb-6">
              {searchTerm || filters.category || filters.type || filters.city 
                ? "Try adjusting your search criteria or browse all events."
                : "No events available yet. Check back later!"
              }
            </p>
            {(searchTerm || filters.category || filters.type || filters.city) && (
              <button
                onClick={() => {
                  setFilters({});
                  setSearchTerm('');
                }}
                className="px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl"
              >
                Clear Filters
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Events;
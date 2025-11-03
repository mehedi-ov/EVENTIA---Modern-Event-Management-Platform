
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MoreVertical, Eye, Edit, Trash2, Calendar, MapPin } from 'lucide-react';

const AdminEventsTable = () => {
  const [events, setEvents] = useState([
    {
      _id: '1',
      title: 'Electronic Music Festival',
      organizer: { displayName: 'John Doe' },
      category: 'music',
      status: 'published',
      dateTime: { start: '2024-03-15T20:00:00Z' },
      location: { venue: 'Downtown Arena', address: { city: 'New York' } },
      stats: { views: 1250, likes: 89 },
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      _id: '2',
      title: 'Tech Conference 2024',
      organizer: { displayName: 'Sarah Wilson' },
      category: 'conference',
      status: 'draft',
      dateTime: { start: '2024-04-20T09:00:00Z' },
      location: { venue: 'Convention Center', address: { city: 'San Francisco' } },
      stats: { views: 890, likes: 45 },
      createdAt: '2024-01-20T14:30:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.organizer.displayName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      published: 'bg-green-500/20 text-green-400',
      draft: 'bg-yellow-500/20 text-yellow-400',
      cancelled: 'bg-red-500/20 text-red-400',
      'sold-out': 'bg-purple-500/20 text-purple-400'
    };
    return colors[status] || 'bg-gray-500/20 text-gray-400';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      music: '🎵',
      conference: '💼',
      workshop: '🔧',
      sports: '⚽',
      food: '🍕',
      tech: '💻'
    };
    return icons[category] || '🎪';
  };

  return (
    <div className="bg-glass-dark rounded-2xl p-6 neon-border">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white">Event Management</h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan w-full sm:w-64"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-neon-cyan"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Event</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Organizer</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Date & Location</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Status</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Stats</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.map((event, index) => (
              <motion.tr
                key={event._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gold-accent/20 to-neon-cyan/10 rounded-lg flex items-center justify-center">
                      <span className="text-lg">{getCategoryIcon(event.category)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">{event.title}</div>
                      <div className="text-gray-400 text-sm capitalize">{event.category}</div>
                    </div>
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="text-white">{event.organizer.displayName}</div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <Calendar className="w-3 h-3" />
                      {new Date(event.dateTime.start).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="w-3 h-3" />
                      {event.location.address.city}
                    </div>
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(event.status)}`}>
                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                  </span>
                </td>
                
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-400">
                    <div>👁️ {event.stats.views} views</div>
                    <div>❤️ {event.stats.likes} likes</div>
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-yellow-400 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-4">No events found</div>
          <div className="text-gray-500 text-sm">Try adjusting your search or filters</div>
        </div>
      )}
    </div>
  );
};

export default AdminEventsTable;
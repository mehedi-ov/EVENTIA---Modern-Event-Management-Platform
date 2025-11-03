import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Calendar, DollarSign, Eye, Heart } from 'lucide-react';

const AdminAnalytics = () => {
  const analyticsData = {
    overview: [
      { label: 'Total Revenue', value: '$24,832', change: '+12.5%', icon: DollarSign, color: 'text-green-400' },
      { label: 'Active Users', value: '2,415', change: '+8.2%', icon: Users, color: 'text-blue-400' },
      { label: 'Events Created', value: '156', change: '+15.3%', icon: Calendar, color: 'text-purple-400' },
      { label: 'Platform Growth', value: '84.7%', change: '+5.1%', icon: TrendingUp, color: 'text-gold-accent' }
    ],
    topEvents: [
      { title: 'Electronic Music Festival', views: 1250, likes: 89, revenue: '$8,450' },
      { title: 'Tech Conference 2024', views: 980, likes: 67, revenue: '$6,120' },
      { title: 'Food & Wine Expo', views: 845, likes: 54, revenue: '$5,230' },
      { title: 'Startup Networking', views: 720, likes: 42, revenue: '$3,980' }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsData.overview.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-glass-dark rounded-2xl p-6 neon-border"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Top Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-glass-dark rounded-2xl p-6 gold-border"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Top Performing Events</h2>
        
        <div className="space-y-4">
          {analyticsData.topEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-white/10 rounded-xl hover:border-gold-accent/30 transition-colors">
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-2">{event.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {event.views} views
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {event.likes} likes
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-gold-accent font-bold text-lg">{event.revenue}</div>
                <div className="text-green-400 text-sm">Revenue</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-glass-dark rounded-2xl p-6 text-center neon-border">
          <div className="text-3xl font-bold text-white mb-2">92%</div>
          <div className="text-gray-400">User Satisfaction</div>
        </div>
        
        <div className="bg-glass-dark rounded-2xl p-6 text-center neon-border">
          <div className="text-3xl font-bold text-white mb-2">4.8</div>
          <div className="text-gray-400">Average Rating</div>
        </div>
        
        <div className="bg-glass-dark rounded-2xl p-6 text-center neon-border">
          <div className="text-3xl font-bold text-white mb-2">98.7%</div>
          <div className="text-gray-400">Uptime</div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminAnalytics;
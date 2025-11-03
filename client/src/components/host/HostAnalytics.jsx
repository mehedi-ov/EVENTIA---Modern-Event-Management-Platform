import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Calendar, DollarSign } from 'lucide-react';

const HostAnalytics = () => {
  const stats = [
    { label: 'Total Events', value: '12', change: '+2', icon: Calendar, color: 'text-blue-400' },
    { label: 'Total Attendees', value: '1.2K', change: '+15%', icon: Users, color: 'text-green-400' },
    { label: 'Total Revenue', value: '$8.4K', change: '+12%', icon: DollarSign, color: 'text-gold-accent' },
    { label: 'Engagement Rate', value: '84%', change: '+5%', icon: TrendingUp, color: 'text-purple-400' }
  ];

  return (
    <div className="bg-glass-dark rounded-2xl p-6 gold-border">
      <h2 className="text-2xl font-bold text-white mb-6">Your Event Performance</h2>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-gray-400 text-sm mb-1">{stat.label}</div>
            <div className="text-green-400 text-xs font-semibold">{stat.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Simple event performance */}
      <div className="border-t border-white/10 pt-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Event Performance</h3>
        <div className="space-y-3">
          {[
            { name: 'Music Festival', attendees: 450, revenue: '$3,200' },
            { name: 'Tech Workshop', attendees: 120, revenue: '$1,800' },
            { name: 'Networking Event', attendees: 85, revenue: '$1,200' }
          ].map((event, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
              <div>
                <div className="text-white font-medium">{event.name}</div>
                <div className="text-gray-400 text-sm">{event.attendees} attendees</div>
              </div>
              <div className="text-gold-accent font-semibold">{event.revenue}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HostAnalytics;
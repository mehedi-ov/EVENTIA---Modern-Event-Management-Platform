import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Users, DollarSign, Ticket, Calendar, 
  MapPin, Eye, Heart, Share2, Download 
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const OrganizerAnalytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [activeTab, setActiveTab] = useState('overview');

  // Mock analytics data
  const analyticsData = {
    overview: {
      revenue: { current: 8450, previous: 7200, change: 17.4 },
      attendees: { current: 324, previous: 280, change: 15.7 },
      ticketsSold: { current: 356, previous: 295, change: 20.7 },
      conversionRate: { current: 12.4, previous: 10.8, change: 14.8 }
    },
    revenueData: [
      { date: 'Jan 1', revenue: 1200, tickets: 45 },
      { date: 'Jan 2', revenue: 1800, tickets: 62 },
      { date: 'Jan 3', revenue: 1500, tickets: 55 },
      { date: 'Jan 4', revenue: 2200, tickets: 78 },
      { date: 'Jan 5', revenue: 1900, tickets: 68 },
      { date: 'Jan 6', revenue: 2100, tickets: 72 },
      { date: 'Jan 7', revenue: 2450, tickets: 85 }
    ],
    ticketTypeData: [
      { name: 'VIP', value: 45, color: '#C9A36E' },
      { name: 'Premium', value: 30, color: '#00E1D9' },
      { name: 'General', value: 25, color: '#4F46E5' }
    ],
    trafficSources: [
      { source: 'Social Media', visitors: 1245, conversion: 8.2 },
      { source: 'Email', visitors: 856, conversion: 12.4 },
      { source: 'Direct', visitors: 567, conversion: 15.8 },
      { source: 'Referral', visitors: 324, conversion: 10.3 }
    ],
    events: [
      { name: 'Tech Conference', revenue: 8450, attendees: 324, ticketsSold: 356 },
      { name: 'Music Festival', revenue: 12300, attendees: 512, ticketsSold: 545 },
      { name: 'Workshop', revenue: 3200, attendees: 85, ticketsSold: 89 }
    ]
  };

  const StatCard = ({ title, value, change, icon: Icon, format = 'number' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-glass-dark rounded-2xl p-6 gold-border"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">
            {format === 'currency' ? `$${value.toLocaleString()}` : value.toLocaleString()}
            {format === 'percentage' && '%'}
          </p>
        </div>
        <div className="p-3 bg-gold-accent/20 rounded-xl">
          <Icon className="w-6 h-6 text-gold-accent" />
        </div>
      </div>
      <div className={`flex items-center gap-1 text-sm ${
        change >= 0 ? 'text-green-400' : 'text-red-400'
      }`}>
        <TrendingUp className={`w-4 h-4 ${change < 0 ? 'rotate-180' : ''}`} />
        <span>{Math.abs(change)}% from previous period</span>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Event Analytics</h1>
          <p className="text-gray-400">Track your event performance and audience engagement</p>
        </div>
        
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={analyticsData.overview.revenue.current}
          change={analyticsData.overview.revenue.change}
          icon={DollarSign}
          format="currency"
        />
        <StatCard
          title="Total Attendees"
          value={analyticsData.overview.attendees.current}
          change={analyticsData.overview.attendees.change}
          icon={Users}
        />
        <StatCard
          title="Tickets Sold"
          value={analyticsData.overview.ticketsSold.current}
          change={analyticsData.overview.ticketsSold.change}
          icon={Ticket}
        />
        <StatCard
          title="Conversion Rate"
          value={analyticsData.overview.conversionRate.current}
          change={analyticsData.overview.conversionRate.change}
          icon={TrendingUp}
          format="percentage"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-glass-dark rounded-2xl p-6 neon-border"
        >
          <h3 className="text-xl font-bold text-white mb-6">Revenue & Ticket Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1A1A2E', 
                  border: '1px solid rgba(201, 163, 110, 0.3)',
                  borderRadius: '12px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#C9A36E" 
                strokeWidth={3}
                dot={{ fill: '#C9A36E' }}
                name="Revenue ($)"
              />
              <Line 
                type="monotone" 
                dataKey="tickets" 
                stroke="#00E1D9" 
                strokeWidth={3}
                dot={{ fill: '#00E1D9' }}
                name="Tickets Sold"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Ticket Type Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-glass-dark rounded-2xl p-6 gold-border"
        >
          <h3 className="text-xl font-bold text-white mb-6">Ticket Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.ticketTypeData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {analyticsData.ticketTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1A1A2E', 
                  border: '1px solid rgba(201, 163, 110, 0.3)',
                  borderRadius: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Traffic Sources & Events Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Sources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-glass-dark rounded-2xl p-6 neon-border"
        >
          <h3 className="text-xl font-bold text-white mb-6">Traffic Sources</h3>
          <div className="space-y-4">
            {analyticsData.trafficSources.map((source, index) => (
              <div key={index} className="flex justify-between items-center p-4 bg-dark-bg rounded-xl">
                <div>
                  <div className="font-semibold text-white">{source.source}</div>
                  <div className="text-gray-400 text-sm">{source.visitors.toLocaleString()} visitors</div>
                </div>
                <div className="text-right">
                  <div className="text-gold-accent font-semibold">{source.conversion}%</div>
                  <div className="text-gray-400 text-sm">Conversion</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Events Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-glass-dark rounded-2xl p-6 gold-border"
        >
          <h3 className="text-xl font-bold text-white mb-6">Events Performance</h3>
          <div className="space-y-4">
            {analyticsData.events.map((event, index) => (
              <div key={index} className="p-4 bg-dark-bg rounded-xl">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-white">{event.name}</h4>
                  <div className="text-gold-accent font-bold">${event.revenue.toLocaleString()}</div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
                  <div>Attendees: {event.attendees}</div>
                  <div>Tickets Sold: {event.ticketsSold}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Engagement Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-glass-dark rounded-2xl p-6 neon-border"
      >
        <h3 className="text-xl font-bold text-white mb-6">Audience Engagement</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-dark-bg rounded-xl">
            <Eye className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">12.4K</div>
            <div className="text-gray-400">Total Views</div>
          </div>
          <div className="text-center p-6 bg-dark-bg rounded-xl">
            <Heart className="w-8 h-8 text-red-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">856</div>
            <div className="text-gray-400">Likes</div>
          </div>
          <div className="text-center p-6 bg-dark-bg rounded-xl">
            <Share2 className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">324</div>
            <div className="text-gray-400">Shares</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OrganizerAnalytics;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, DollarSign, Shield } from 'lucide-react';
import AdminUsersTable from '../components/admin/AdminUsersTable';
import AdminEventsTable from '../components/admin/AdminEventsTable';
import AdminAnalytics from '../components/admin/AdminAnalytics';
import { useAuth } from '../context/AuthContext';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { userProfile } = useAuth();

  const adminStats = [
    { icon: Users, label: 'Total Users', value: '2.4K', change: '+12%' },
    { icon: Calendar, label: 'Active Events', value: '156', change: '+8%' },
    { icon: DollarSign, label: 'Platform Revenue', value: '$24.8K', change: '+15%' },
    { icon: Shield, label: 'Moderation', value: '23', change: '-5%' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'users', label: 'User Management' },
    { id: 'events', label: 'Event Moderation' },
    { id: 'analytics', label: 'Analytics' }
  ];

  // TEMPORARY: Allow access for testing - change to userProfile?.role === 'admin' for production
  const isAdmin = userProfile?.role === 'admin' || userProfile?.email === 'admin@eventia.com';

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-3xl font-bold text-white mb-4">Admin Access Required</h1>
          <p className="text-gray-400 mb-6 max-w-md">
            You need administrator privileges to access this page. 
            {userProfile?.email === 'admin@eventia.com' && (
              <span className="block mt-2 text-gold-accent">
                Please log out and log back in to refresh your permissions.
              </span>
            )}
          </p>
          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/'}
              className="block w-full px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl"
            >
              Return to Home
            </button>
            <button
              onClick={() => window.location.href = '/login'}
              className="block w-full px-6 py-3 border border-gold-accent text-gold-accent rounded-xl"
            >
              Login as Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Admin Console</h1>
              <p className="text-gray-400">Manage platform operations and users</p>
            </div>
            <div className="bg-gold-accent/20 text-gold-accent px-4 py-2 rounded-xl font-semibold">
              Welcome, {userProfile?.displayName || 'Admin'}!
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {adminStats.map((stat, index) => (
            <motion.div 
              key={stat.label} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.1 }} 
              className="bg-glass-dark rounded-2xl p-6 neon-border"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-neon-cyan" />
                <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 p-2 bg-glass-dark rounded-2xl w-fit">
          {tabs.map(tab => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)} 
              className={`px-6 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-neon-cyan text-dark-bg font-semibold' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div 
          key={activeTab} 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="min-h-96"
        >
          {activeTab === 'overview' && <AdminAnalytics />}
          {activeTab === 'users' && <AdminUsersTable />}
          {activeTab === 'events' && <AdminEventsTable />}
          {activeTab === 'analytics' && (
            <div className="bg-glass-dark rounded-2xl p-6 gold-border">
              <h2 className="text-2xl font-bold text-white mb-4">Advanced Analytics</h2>
              <p className="text-gray-400">Detailed analytics and reporting coming soon...</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
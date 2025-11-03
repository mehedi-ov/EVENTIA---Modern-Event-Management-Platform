import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mail, Calendar, Shield, MoreVertical, Edit, Trash2 } from 'lucide-react';

const AdminUsersTable = () => {
  const [users, setUsers] = useState([
    {
      _id: '1',
      displayName: 'John Doe',
      email: 'john@example.com',
      role: 'user',
      membershipTier: 'premium',
      createdAt: '2024-01-15T10:00:00Z',
      stats: { eventsAttended: 5, eventsHosted: 2, totalSpent: 450 }
    },
    {
      _id: '2',
      displayName: 'Sarah Wilson',
      email: 'sarah@example.com',
      role: 'organizer',
      membershipTier: 'vip',
      createdAt: '2024-01-10T14:30:00Z',
      stats: { eventsAttended: 12, eventsHosted: 8, totalSpent: 1200 }
    },
    {
      _id: '3',
      displayName: 'Admin User',
      email: 'admin@eventia.com',
      role: 'admin',
      membershipTier: 'vip',
      createdAt: '2024-01-01T09:00:00Z',
      stats: { eventsAttended: 25, eventsHosted: 15, totalSpent: 2500 }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleColor = (role) => {
    const colors = {
      admin: 'bg-red-500/20 text-red-400',
      organizer: 'bg-blue-500/20 text-blue-400',
      user: 'bg-green-500/20 text-green-400'
    };
    return colors[role] || 'bg-gray-500/20 text-gray-400';
  };

  const getTierColor = (tier) => {
    const colors = {
      vip: 'bg-purple-500/20 text-purple-400',
      premium: 'bg-gold-accent/20 text-gold-accent',
      free: 'bg-gray-500/20 text-gray-400'
    };
    return colors[tier] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <div className="bg-glass-dark rounded-2xl p-6 neon-border">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white">User Management</h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan w-full sm:w-64"
            />
          </div>
          
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-neon-cyan"
          >
            <option value="all">All Roles</option>
            <option value="user">Users</option>
            <option value="organizer">Organizers</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">User</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Role & Tier</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Activity</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Joined</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <motion.tr
                key={user._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gold-accent/20 to-neon-cyan/10 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {user.displayName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">{user.displayName}</div>
                      <div className="flex items-center gap-1 text-gray-400 text-sm">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="space-y-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleColor(user.role)}`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getTierColor(user.membershipTier)}`}>
                      {user.membershipTier.charAt(0).toUpperCase() + user.membershipTier.slice(1)}
                    </span>
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-400 space-y-1">
                    <div>🎫 {user.stats.eventsAttended} attended</div>
                    <div>🏠 {user.stats.eventsHosted} hosted</div>
                    <div>💰 ${user.stats.totalSpent} spent</div>
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="w-3 h-3" />
                    {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                </td>
                
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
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

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-4">No users found</div>
          <div className="text-gray-500 text-sm">Try adjusting your search or filters</div>
        </div>
      )}
    </div>
  );
};

export default AdminUsersTable;
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, MapPin, Edit3, Save, X } from 'lucide-react';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const Profile = () => {
  const { userProfile, updateUserProfile, currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
    phone: '',
    location: { city: '', country: '' }
  });

  useEffect(() => {
    if (userProfile) {
      setFormData({
        displayName: userProfile.displayName || '',
        bio: userProfile.bio || '',
        phone: userProfile.phone || '',
        location: userProfile.location || { city: '', country: '' }
      });
    }
  }, [userProfile]);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateUserProfile(formData);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      displayName: userProfile.displayName || '',
      bio: userProfile.bio || '',
      phone: userProfile.phone || '',
      location: userProfile.location || { city: '', country: '' }
    });
    setIsEditing(false);
  };

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-gray-400">Manage your account information and preferences</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-glass-dark rounded-2xl p-6 gold-border text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-gold-accent to-neon-cyan rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-12 h-12 text-dark-bg" />
              </div>
              
              <h2 className="text-xl font-bold text-white mb-2">
                {userProfile.displayName || 'User'}
              </h2>
              <p className="text-gray-400 mb-4">{userProfile.email}</p>
              
              <div className="bg-dark-bg rounded-xl p-4 mb-4">
                <div className="text-gold-accent font-semibold text-sm mb-1 uppercase">
                  {userProfile.role}
                </div>
                <div className="text-gray-400 text-sm">
                  {userProfile.membershipTier} Member
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(userProfile.createdAt).toLocaleDateString()}
                </div>
                {userProfile.location?.city && (
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {userProfile.location.city}, {userProfile.location.country}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-glass-dark rounded-2xl p-6 gold-border">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Profile Information</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-500 text-gray-400 rounded-xl hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="flex items-center gap-2 px-4 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Display Name */}
                <div>
                  <label className="block text-white font-semibold mb-2">Display Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.displayName}
                      onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                      className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
                    />
                  ) : (
                    <div className="p-3 bg-dark-bg border border-white/20 rounded-xl text-white">
                      {userProfile.displayName || 'Not set'}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white font-semibold mb-2">Email Address</label>
                  <div className="flex items-center gap-2 p-3 bg-dark-bg border border-white/20 rounded-xl text-white">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {userProfile.email}
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-white font-semibold mb-2">Bio</label>
                  {isEditing ? (
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      rows="4"
                      placeholder="Tell us about yourself..."
                      className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent resize-none"
                    />
                  ) : (
                    <div className="p-3 bg-dark-bg border border-white/20 rounded-xl text-white min-h-[100px]">
                      {userProfile.bio || 'No bio added yet.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
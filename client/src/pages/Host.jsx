import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { eventsService } from '../lib/firestoreService';
import { useEventCreation } from '../hooks/useEventCreation';
import { useAuth } from '../context/AuthContext';
import EventWizard from '../components/host/EventWizard';
import OrganizerAnalytics from '../components/analytics/OrganizerAnalytics';
import MembershipUpgrade from '../components/membership/MembershipUpgrade';
import { Calendar, Users, DollarSign, TrendingUp, Plus, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const Host = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userEvents, setUserEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalAttendees: 0,
    totalRevenue: 0,
    engagementRate: 0
  });
  
  const eventCreation = useEventCreation();
  const { currentUser, userProfile } = useAuth();

  // Fetch user's events
  useEffect(() => {
    const fetchUserEvents = async () => {
      if (!currentUser) return;
      
      try {
        setEventsLoading(true);
        const result = await eventsService.getEvents({ organizerId: currentUser.uid });
        
        if (result.success) {
          setUserEvents(result.data);
          calculateStats(result.data);
        } else {
          toast.error('Failed to load your events');
        }
      } catch (error) {
        console.error('Error fetching user events:', error);
        toast.error('Error loading events');
      } finally {
        setEventsLoading(false);
      }
    };

    fetchUserEvents();
  }, [currentUser]);

  const calculateStats = (events) => {
    const totalEvents = events.length;
    const totalAttendees = events.reduce((sum, event) => sum + (event.stats?.ticketsSold || 0), 0);
    const totalRevenue = events.reduce((sum, event) => {
      const eventRevenue = event.pricing?.tickets?.reduce((ticketSum, ticket) => 
        ticketSum + (ticket.price * (ticket.sold || 0)), 0) || 0;
      return sum + eventRevenue;
    }, 0);
    
    const engagementRate = totalEvents > 0 
      ? (events.reduce((sum, event) => sum + (event.stats?.likes || 0), 0) / totalEvents) 
      : 0;

    setStats({
      totalEvents,
      totalAttendees,
      totalRevenue,
      engagementRate: Math.round(engagementRate)
    });
  };

  const handleEventPublished = async (eventData) => {
    try {
      if (!currentUser) {
        toast.error('Please log in to create events');
        return;
      }

      const result = await eventsService.createEvent(eventData, currentUser.uid);
      
      if (result.success) {
        toast.success('Event published successfully!');
        
        // Refresh events list
        const eventsResult = await eventsService.getEvents({ organizerId: currentUser.uid });
        if (eventsResult.success) {
          setUserEvents(eventsResult.data);
          calculateStats(eventsResult.data);
        }
        
        setActiveTab('dashboard');
      } else {
        toast.error(result.error || 'Failed to publish event');
      }
    } catch (error) {
      console.error('Error publishing event:', error);
      toast.error('Failed to publish event');
    }
  };

  const statCards = [
    { 
      icon: Calendar, 
      label: 'Total Events', 
      value: stats.totalEvents, 
      change: '+2',
      description: 'Events created'
    },
    { 
      icon: Users, 
      label: 'Total Attendees', 
      value: stats.totalAttendees.toLocaleString(), 
      change: '+15%',
      description: 'People attended'
    },
    { 
      icon: DollarSign, 
      label: 'Total Revenue', 
      value: `$${stats.totalRevenue.toLocaleString()}`, 
      change: '+12%',
      description: 'Total earnings'
    },
    { 
      icon: TrendingUp, 
      label: 'Engagement', 
      value: `${stats.engagementRate}%`, 
      change: '+5%',
      description: 'Average engagement'
    }
  ];

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'create', label: 'Create Event', icon: Plus },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'membership', label: 'Membership', icon: Users },
    { id: 'events', label: 'My Events', icon: Calendar }
  ];

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Host Dashboard</h1>
              <p className="text-gray-400">
                Welcome back, {userProfile?.displayName || 'Host'}! Manage your events and track performance.
              </p>
            </div>
            
            {/* Quick Action Button */}
            <button
              onClick={() => setActiveTab('create')}
              className="flex items-center gap-2 px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl hover:shadow-gold-glow transition-all"
            >
              <Plus className="w-5 h-5" />
              Create New Event
            </button>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 p-2 bg-glass-dark rounded-2xl w-fit">
          {tabs.map(tab => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)} 
              className={`flex items-center gap-2 px-6 py-3 rounded-xl capitalize transition-all ${
                activeTab === tab.id 
                  ? 'bg-gold-accent text-dark-bg font-semibold' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'dashboard' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statCards.map((stat, index) => (
                <motion.div 
                  key={stat.label} 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ delay: index * 0.1 }} 
                  className="bg-glass-dark rounded-2xl p-6 gold-border"
                >
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className="w-8 h-8 text-gold-accent" />
                    <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-gray-500 text-xs">{stat.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Events & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Events */}
              <div className="lg:col-span-2 bg-glass-dark rounded-2xl p-6 neon-border">
                <h2 className="text-2xl font-bold text-white mb-6">Recent Events</h2>
                
                {eventsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-accent mx-auto"></div>
                    <p className="text-gray-400 mt-2">Loading events...</p>
                  </div>
                ) : userEvents.length > 0 ? (
                  <div className="space-y-4">
                    {userEvents.slice(0, 5).map((event, index) => (
                      <div key={event.id} className="flex items-center justify-between p-4 border border-white/10 rounded-xl hover:border-gold-accent/30 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-gold-accent/20 to-neon-cyan/10 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-gold-accent" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{event.title}</h3>
                            <p className="text-gray-400 text-sm">
                              {new Date(event.dateTime?.start).toLocaleDateString()} • {event.status}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-gold-accent font-semibold">
                            {event.stats?.ticketsSold || 0} tickets
                          </div>
                          <div className="text-gray-400 text-sm">
                            ${event.pricing?.tickets?.reduce((sum, ticket) => sum + (ticket.price * (ticket.sold || 0)), 0) || 0}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-400 mb-4">No events created yet</p>
                    <button
                      onClick={() => setActiveTab('create')}
                      className="px-6 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl"
                    >
                      Create Your First Event
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <div className="bg-glass-dark rounded-2xl p-6 gold-border">
                  <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => setActiveTab('create')}
                      className="w-full p-4 bg-gold-accent text-dark-bg font-semibold rounded-xl text-center hover:shadow-gold-glow transition-all"
                    >
                      Create New Event
                    </button>
                    <button 
                      onClick={() => setActiveTab('analytics')}
                      className="w-full p-4 border border-gold-accent/50 text-gold-accent rounded-xl text-center hover:bg-gold-accent/10 transition-all"
                    >
                      View Analytics
                    </button>
                    <button 
                      onClick={() => setActiveTab('membership')}
                      className="w-full p-4 border border-neon-cyan/50 text-neon-cyan rounded-xl text-center hover:bg-neon-cyan/10 transition-all"
                    >
                      Upgrade Membership
                    </button>
                  </div>
                </div>

                {/* Performance Tips */}
                <div className="bg-glass-dark rounded-2xl p-6 neon-border">
                  <h3 className="text-xl font-bold text-white mb-4">Performance Tips</h3>
                  <div className="space-y-3 text-sm text-gray-300">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                      <p>Add high-quality images to increase engagement by 40%</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                      <p>Early bird pricing can boost ticket sales by 25%</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <p>Social media promotion increases visibility by 60%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'create' && (
          <EventWizard 
            {...eventCreation} 
            onEventPublished={handleEventPublished}
          />
        )}
        
        {activeTab === 'analytics' && <OrganizerAnalytics />}
        
        {activeTab === 'membership' && <MembershipUpgrade />}
        
        {activeTab === 'events' && (
          <div className="bg-glass-dark rounded-2xl p-6 gold-border">
            <h2 className="text-2xl font-bold text-white mb-6">Your Events</h2>
            
            {eventsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-accent mx-auto"></div>
                <p className="text-gray-400 mt-2">Loading events...</p>
              </div>
            ) : userEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userEvents.map((event) => (
                  <div key={event.id} className="bg-dark-bg rounded-2xl p-6 border border-white/10 hover:border-gold-accent/30 transition-colors">
                    <h3 className="font-bold text-white mb-2 line-clamp-2">{event.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-400 mb-4">
                      <div className="flex justify-between">
                        <span>Date:</span>
                        <span>{new Date(event.dateTime?.start).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tickets Sold:</span>
                        <span className="text-gold-accent">{event.stats?.ticketsSold || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          event.status === 'published' ? 'bg-green-500/20 text-green-400' :
                          event.status === 'draft' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl text-sm">
                        Manage
                      </button>
                      <button className="flex-1 py-2 border border-white/20 text-gray-400 rounded-xl text-sm hover:text-white transition-colors">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No Events Yet</h3>
                <p className="text-gray-400 mb-6">Start creating amazing events for your audience</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl"
                >
                  Create Your First Event
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Host;
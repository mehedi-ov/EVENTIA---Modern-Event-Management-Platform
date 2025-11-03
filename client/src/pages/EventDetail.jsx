import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { eventsService, reviewsService } from '../lib/firestoreService';
import { useBooking } from '../hooks/useBooking';
import { useAuth } from '../context/AuthContext';
import EventHero from '../components/events/EventDetail/EventHero';
import TicketSelector from '../components/events/EventDetail/TicketSelector';
import AIRecommendations from '../components/events/EventDetail/AIRecommendations';
import ReviewSection from '../components/reviews/ReviewSection';
import VenueMap3D from '../components/venue/VenueMap3D';
import AIEventPlanner from '../components/ai/AIEventPlanner';
import Modal from '../components/ui/Modal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const { createOrder, loading: bookingLoading } = useBooking();
  const { currentUser, userProfile } = useAuth();

  // Fetch event data
  useEffect(() => {
    const fetchEventData = async () => {
      try {
        setLoading(true);
        console.log('Fetching event with ID:', id);
        
        const result = await eventsService.getEvent(id);
        console.log('Event fetch result:', result);
        
        if (result.success) {
          setEvent(result.data);
          console.log('Event data set:', result.data);
          
          // Increment view count
          await eventsService.incrementViews(id);
          
          // Fetch reviews for this event
          const reviewsResult = await reviewsService.getReviews(id);
          if (reviewsResult.success) {
            setReviews(reviewsResult.data);
          }
        } else {
          console.log('Event not found error:', result.error);
          toast.error(result.error || 'Event not found');
        }
      } catch (error) {
        console.error('Error fetching event:', error);
        toast.error('Failed to load event');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEventData();
    }
  }, [id]);

  const handleBookTickets = () => {
    if (!currentUser) {
      toast.error('Please log in to book tickets');
      navigate('/login', { state: { from: `/event/${id}` } });
      return;
    }
    
    if (selectedTickets.length === 0) {
      toast.error('Please select at least one ticket');
      return;
    }
    
    setShowBookingModal(true);
  };

  const handleConfirmBooking = async () => {
    try {
      const orderData = {
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.dateTime.start,
        tickets: selectedTickets,
        totalAmount: selectedTickets.reduce((total, ticket) => total + (ticket.unitPrice * ticket.quantity), 0),
        userId: currentUser.uid,
        userEmail: userProfile?.email,
        userName: userProfile?.displayName,
        status: 'pending'
      };
      
      await createOrder(orderData);
      setShowBookingModal(false);
      
      // Navigate to checkout with order data
      navigate('/checkout', { 
        state: { 
          order: {
            event: event,
            tickets: selectedTickets,
            totalAmount: orderData.totalAmount
          }
        } 
      });
    } catch (error) {
      console.error('Booking error:', error);
      // Error is handled in the useBooking hook
    }
  };

  const handleReviewAdded = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-3xl font-bold text-white mb-4">Event Not Found</h1>
          <p className="text-gray-400 mb-6">The event you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/events')}
            className="px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl"
          >
            Browse Events
          </button>
        </div>
      </div>
    );
  }

  // Safe data access with fallbacks
  const eventTitle = event.title || 'Untitled Event';
  const eventDescription = event.description || 'No description available';
  const eventCategory = event.category || 'general';
  const eventType = event.type || 'in-person';
  const eventStartDate = event.dateTime?.start ? new Date(event.dateTime.start) : new Date();
  const eventVenue = event.location?.venue || (eventType === 'online' ? 'Online Event' : 'Location TBD');
  const eventStats = event.stats || { views: 0, likes: 0, shares: 0, ticketsSold: 0 };
  const eventFeatures = event.features || {};
  const eventSchedule = event.schedule || [];
  const eventPricing = event.pricing || { type: 'free', tickets: [] };

  const totalAmount = selectedTickets.reduce((total, ticket) => total + (ticket.unitPrice * ticket.quantity), 0);

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4">
        <EventHero 
          event={{
            ...event,
            title: eventTitle,
            description: eventDescription,
            category: eventCategory,
            type: eventType,
            dateTime: { start: eventStartDate.toISOString() },
            location: { venue: eventVenue },
            stats: eventStats,
            capacity: event.capacity || { total: 100, available: 100 }
          }} 
          onBookTickets={handleBookTickets} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-glass-dark rounded-2xl p-6 gold-border"
            >
              <h2 className="text-2xl font-bold text-white mb-4">About This Event</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{eventDescription}</p>
              
              {/* Event Features */}
              {(eventFeatures.hasFood || eventFeatures.isAccessible || eventFeatures.parkingAvailable || eventFeatures.ageRestricted) && (
                <div className="mt-6 pt-6 border-t border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-3">Event Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {eventFeatures.hasFood && (
                      <div className="flex items-center gap-2 text-green-400">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        Food & Drinks Available
                      </div>
                    )}
                    {eventFeatures.isAccessible && (
                      <div className="flex items-center gap-2 text-blue-400">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        Wheelchair Accessible
                      </div>
                    )}
                    {eventFeatures.parkingAvailable && (
                      <div className="flex items-center gap-2 text-yellow-400">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        Parking Available
                      </div>
                    )}
                    {eventFeatures.ageRestricted && (
                      <div className="flex items-center gap-2 text-red-400">
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        18+ Age Restricted
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Schedule Section */}
            {eventSchedule.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-glass-dark rounded-2xl p-6 neon-border"
              >
                <h2 className="text-2xl font-bold text-white mb-4">Event Schedule</h2>
                <div className="space-y-4">
                  {eventSchedule.map((item, index) => (
                    <div key={index} className="flex gap-4 p-4 border border-white/10 rounded-xl hover:border-gold-accent/30 transition-colors">
                      <div className="text-gold-accent font-semibold text-sm min-w-20">
                        {item.time ? new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'TBD'}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{item.title || 'Activity'}</h3>
                        {item.description && (
                          <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                        )}
                        {item.speaker && (
                          <p className="text-gold-accent text-sm mt-2">Speaker: {item.speaker}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3D Venue Map */}
            {event.location && eventType !== 'online' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <VenueMap3D 
                  venueData={event.location} 
                  onSectionSelect={(section) => {
                    toast.success(`Selected ${section.name} section`);
                  }}
                />
              </motion.div>
            )}

            {/* Reviews Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <ReviewSection 
                eventId={event.id} 
                reviews={reviews}
                onReviewAdded={handleReviewAdded}
              />
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AIRecommendations eventId={event.id} currentEvent={event} />
            </motion.div>

            {/* AI Event Planner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <AIEventPlanner />
            </motion.div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <TicketSelector 
              event={{
                ...event,
                pricing: eventPricing
              }} 
              onTicketsChange={setSelectedTickets} 
            />
            
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-glass-dark rounded-2xl p-6 gold-border"
            >
              <h3 className="text-xl font-bold text-white mb-4">Event Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Category:</span>
                  <span className="text-white capitalize">{eventCategory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white capitalize">{eventType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Capacity:</span>
                  <span className="text-white">
                    {event.capacity?.total ? 
                      `${event.capacity.available || event.capacity.total} / ${event.capacity.total}` 
                      : 'Unlimited'
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Organizer:</span>
                  <span className="text-gold-accent">{event.organizer?.displayName || 'Eventia Team'}</span>
                </div>
                
                {/* Event Stats */}
                <div className="border-t border-white/10 pt-3 mt-3">
                  <h4 className="text-gray-400 mb-2">Event Stats</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Views:</span>
                      <span className="text-white">{eventStats.views || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Likes:</span>
                      <span className="text-white">{eventStats.likes || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tickets Sold:</span>
                      <span className="text-white">{eventStats.ticketsSold || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Share Event */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-glass-dark rounded-2xl p-6 neon-border"
            >
              <h3 className="text-xl font-bold text-white mb-4">Share This Event</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast.success('Event link copied to clipboard!');
                  }}
                  className="flex-1 py-2 bg-gold-accent text-dark-bg font-semibold rounded-xl text-sm"
                >
                  Copy Link
                </button>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: eventTitle,
                        text: eventDescription,
                        url: window.location.href,
                      });
                    } else {
                      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out ${eventTitle} on Eventia!`)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
                    }
                  }}
                  className="flex-1 py-2 border border-gold-accent text-gold-accent font-semibold rounded-xl text-sm"
                >
                  Share
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal isOpen={showBookingModal} onClose={() => setShowBookingModal(false)} title="Confirm Booking">
        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-white mb-2">{eventTitle}</h3>
            <p className="text-gray-400 text-sm">
              {eventStartDate.toLocaleDateString()} • {eventVenue}
            </p>
          </div>

          {selectedTickets.length > 0 ? (
            <div className="space-y-3">
              <h4 className="font-semibold text-white">Selected Tickets:</h4>
              {selectedTickets.map((ticket, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
                  <div>
                    <div className="text-white font-medium">{ticket.ticketType}</div>
                    <div className="text-gray-400 text-sm">{ticket.quantity} x ${ticket.unitPrice}</div>
                  </div>
                  <div className="text-gold-accent font-semibold">
                    ${(ticket.unitPrice * ticket.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
              <div className="border-t border-white/10 pt-3 flex justify-between text-lg font-bold">
                <span className="text-white">Total:</span>
                <span className="text-gold-accent">${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 text-gray-400">
              Please select at least one ticket to continue.
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setShowBookingModal(false)}
              className="flex-1 py-3 border border-gray-500 text-gray-400 rounded-xl hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmBooking}
              disabled={selectedTickets.length === 0 || bookingLoading}
              className="flex-1 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl disabled:opacity-50"
            >
              {bookingLoading ? 'Processing...' : 'Continue to Payment'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EventDetail;
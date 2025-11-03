import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Calendar, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    if (!sessionId) {
      toast.error('Invalid payment session');
      navigate('/events');
      return;
    }
    fetchOrderDetails(sessionId);
  }, [searchParams, navigate]);

  const fetchOrderDetails = async (sessionId) => {
    try {
      // Simulate API call to verify payment
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockOrder = {
        _id: 'order_' + sessionId,
        orderId: 'EVT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        event: {
          title: 'Electronic Music Festival',
          dateTime: { start: '2024-03-15T20:00:00Z' },
          location: { venue: 'Downtown Arena', address: { city: 'New York', country: 'USA' } }
        },
        tickets: [
          { ticketType: 'General Admission', quantity: 2, unitPrice: 75, totalPrice: 150 }
        ],
        totalAmount: 150,
        customerInfo: {
          name: userProfile?.displayName || 'Customer',
          email: userProfile?.email || 'customer@example.com'
        },
        ticketsInfo: [
          { ticketId: 'TKT-' + Math.random().toString(36).substr(2, 8).toUpperCase(), ticketType: 'General Admission' },
          { ticketId: 'TKT-' + Math.random().toString(36).substr(2, 8).toUpperCase(), ticketType: 'General Admission' }
        ]
      };
      
      setOrder(mockOrder);
      toast.success('Payment confirmed! Tickets issued.');
    } catch (error) {
      toast.error('Failed to verify payment');
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadTickets = () => {
    toast.success('Tickets downloaded successfully!');
    // In a real app, this would generate PDF tickets
  };

  const viewMyTickets = () => {
    navigate('/profile/tickets');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gold-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">Unable to load order details</p>
          <button onClick={() => navigate('/events')} className="px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl">
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <CheckCircle className="w-24 h-24 text-green-400 mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-white mb-4">Payment Successful!</h1>
          <p className="text-xl text-gray-300 mb-2">Your tickets have been confirmed</p>
          <p className="text-gray-400">Order ID: {order.orderId}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-glass-dark rounded-2xl p-6 gold-border">
            <h2 className="text-2xl font-bold text-white mb-6">Order Details</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">{order.event.title}</h3>
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(order.event.dateTime.start).toLocaleDateString('en-US', { 
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                  })}
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  {order.event.location.venue}, {order.event.location.address.city}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="font-semibold text-white mb-3">Tickets</h4>
                {order.tickets.map((ticket, index) => (
                  <div key={index} className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">
                      {ticket.quantity}x {ticket.ticketType}
                    </span>
                    <span className="text-gold-accent font-semibold">
                      ${ticket.totalPrice}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 flex justify-between text-lg font-bold">
                <span className="text-white">Total Paid</span>
                <span className="text-gold-accent">${order.totalAmount}</span>
              </div>
            </div>
          </motion.div>

          {/* Ticket Actions */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-6">
            <div className="bg-glass-dark rounded-2xl p-6 neon-border">
              <h3 className="text-xl font-bold text-white mb-4">Your Tickets</h3>
              <div className="space-y-3 mb-6">
                {order.ticketsInfo.map((ticket, index) => (
                  <div key={ticket.ticketId} className="flex justify-between items-center p-3 border border-white/10 rounded-lg">
                    <div>
                      <div className="text-white font-semibold">Ticket {index + 1}</div>
                      <div className="text-gray-400 text-sm">{ticket.ticketId}</div>
                    </div>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-semibold">
                      Confirmed
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <button onClick={downloadTickets} className="w-full flex items-center justify-center gap-2 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl">
                  <Download className="w-5 h-5" />
                  Download All Tickets
                </button>
                <button onClick={viewMyTickets} className="w-full py-3 border border-gold-accent text-gold-accent font-semibold rounded-xl">
                  View in My Tickets
                </button>
                <button onClick={() => navigate('/events')} className="w-full py-3 border border-white/20 text-gray-400 rounded-xl hover:text-white transition-colors">
                  Browse More Events
                </button>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-glass-dark rounded-2xl p-6 gold-border">
              <h3 className="text-xl font-bold text-white mb-4">What's Next?</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gold-accent rounded-full flex items-center justify-center text-dark-bg text-sm font-bold">1</div>
                  Tickets are available in your account
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gold-accent rounded-full flex items-center justify-center text-dark-bg text-sm font-bold">2</div>
                  You'll receive a confirmation email
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gold-accent rounded-full flex items-center justify-center text-dark-bg text-sm font-bold">3</div>
                  Bring your tickets and ID to the event
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, QrCode, Calendar, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

const UserTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userProfile } = useAuth();

  useEffect(() => {
    fetchUserTickets();
  }, []);

  const fetchUserTickets = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - replace with actual API
      const mockTickets = [
        {
          _id: '1',
          event: {
            title: 'Electronic Music Festival',
            dateTime: { start: '2024-03-15T20:00:00Z' },
            location: { venue: 'Downtown Arena', address: { city: 'New York' } }
          },
          ticketsInfo: [
            {
              ticketId: 'TKT-123456',
              ticketType: 'General Admission',
              qrCode: 'data:image/svg+xml,...',
              isUsed: false
            }
          ],
          totalAmount: 75,
          bookingDate: '2024-02-01T10:30:00Z'
        }
      ];
      
      setTickets(mockTickets);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadTicket = (ticket) => {
    // Implement ticket download logic
    console.log('Downloading ticket:', ticket.ticketId);
  };

  if (loading) return <LoadingSpinner size="xl" />;

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">My Tickets</h1>
          <p className="text-gray-400">Manage and access your event tickets</p>
        </motion.div>

        {tickets.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-4">No tickets yet</div>
            <button 
              onClick={() => window.location.href = '/events'}
              className="px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl"
            >
              Browse Events
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {tickets.map((order) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-glass-dark rounded-2xl p-6 gold-border"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {order.event.title}
                    </h3>
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(order.event.dateTime.start).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {order.event.location.venue}, {order.event.location.address.city}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-gold-accent font-bold text-lg">
                      ${order.totalAmount}
                    </div>
                    <div className="text-gray-400 text-sm">
                      Booked {new Date(order.bookingDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {order.ticketsInfo.map((ticket) => (
                    <div
                      key={ticket.ticketId}
                      className="border border-white/20 rounded-xl p-4"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-white">{ticket.ticketType}</h4>
                          <p className="text-gray-400 text-sm">{ticket.ticketId}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          ticket.isUsed 
                            ? 'bg-red-500/20 text-red-400' 
                            : 'bg-green-500/20 text-green-400'
                        }`}>
                          {ticket.isUsed ? 'Used' : 'Active'}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => downloadTicket(ticket)}
                          className="flex-1 flex items-center justify-center gap-2 py-2 border border-gold-accent/50 text-gold-accent rounded-lg text-sm"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-gold-accent text-dark-bg rounded-lg text-sm">
                          <QrCode className="w-4 h-4" />
                          Show QR
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTickets;
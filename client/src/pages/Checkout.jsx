import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../hooks/useBooking';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const { createOrder, loading } = useBooking();

  const [order, setOrder] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!location.state?.order) {
      toast.error('No order found');
      navigate('/events');
      return;
    }
    setOrder(location.state.order);
  }, [location, navigate]);

  const handlePayment = async () => {
    if (!order) return;

    setProcessing(true);
    try {
      // Create the order first
      const result = await createOrder(
        order.event, 
        order.tickets, 
        { 
          name: userProfile?.displayName || 'Customer',
          email: userProfile?.email || 'customer@example.com'
        }
      );

      if (result.success) {
        // Redirect to success page with session ID
        navigate(`/payment-success?session_id=${result.sessionId}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      navigate('/payment-cancel');
    } finally {
      setProcessing(false);
    }
  };

  const handleMockStripePayment = async () => {
    if (!order) return;

    setProcessing(true);
    try {
      // Simulate Stripe payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create the order
      const result = await createOrder(
        order.event, 
        order.tickets, 
        { 
          name: userProfile?.displayName || 'Customer',
          email: userProfile?.email || 'customer@example.com'
        }
      );

      if (result.success) {
        // For demo purposes, simulate success 80% of the time
        const isSuccess = Math.random() > 0.2;
        if (isSuccess) {
          navigate(`/payment-success?session_id=${result.sessionId}`);
        } else {
          navigate('/payment-cancel');
        }
      }
    } catch (error) {
      toast.error('Payment processing error');
      navigate('/payment-cancel');
    } finally {
      setProcessing(false);
    }
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-dark-bg pt-20 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Complete Your Purchase</h1>
          <p className="text-gray-400">Secure payment processing</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-glass-dark rounded-2xl p-6 gold-border">
            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">Event</span>
                <span className="text-white font-semibold">{order.event.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Date</span>
                <span className="text-white">
                  {new Date(order.event.dateTime.start).toLocaleDateString()}
                </span>
              </div>
              <div className="border-t border-white/10 pt-4">
                {order.tickets.map((ticket, index) => (
                  <div key={index} className="flex justify-between mb-2">
                    <span className="text-gray-400">
                      {ticket.quantity}x {ticket.ticketType}
                    </span>
                    <span className="text-white">
                      ${(ticket.unitPrice * ticket.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between text-lg font-bold">
                <span className="text-white">Total</span>
                <span className="text-gold-accent">${order.totalAmount}</span>
              </div>
            </div>

            {/* Customer Info */}
            <div className="border-t border-white/10 pt-4">
              <h3 className="font-semibold text-white mb-3">Customer Information</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Name:</span>
                  <span>{userProfile?.displayName || 'Customer'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Email:</span>
                  <span>{userProfile?.email || 'customer@example.com'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-glass-dark rounded-2xl p-6 neon-border">
            <h2 className="text-2xl font-bold text-white mb-6">Payment Options</h2>
            <div className="space-y-4">
              {/* Demo Payment Option */}
              <div className="border border-white/20 rounded-xl p-4 hover:border-gold-accent/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-white">Demo Payment</h3>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">Recommended</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Test the payment flow without real money. Simulates both success and failure scenarios.
                </p>
                <button
                  onClick={handleMockStripePayment}
                  disabled={processing || loading}
                  className="w-full py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl disabled:opacity-50"
                >
                  {(processing || loading) ? 'Processing...' : `Pay $${order.totalAmount}`}
                </button>
              </div>

              {/* Simple Payment Option */}
              <div className="border border-white/20 rounded-xl p-4">
                <h3 className="font-semibold text-white mb-2">Simple Payment</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Direct payment simulation with immediate success.
                </p>
                <button
                  onClick={handlePayment}
                  disabled={processing || loading}
                  className="w-full py-3 border border-gold-accent text-gold-accent font-semibold rounded-xl disabled:opacity-50 hover:bg-gold-accent hover:text-dark-bg transition-colors"
                >
                  {(processing || loading) ? 'Processing...' : 'Pay Now'}
                </button>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs mt-0.5">ℹ</div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">Demo Mode</h4>
                  <p className="text-blue-300 text-xs">
                    This is a demonstration. No real payments will be processed.
                    Use the demo payment option to test the complete flow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Protection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-glass-dark rounded-2xl p-6 gold-border"
        >
          <h3 className="text-xl font-bold text-white mb-4">🎪 Eventia Guarantee</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-green-400 text-lg">✓</span>
              </div>
              <h4 className="font-semibold text-white mb-1">Secure Booking</h4>
              <p className="text-gray-400">Your payment and data are protected</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-400 text-lg">🔄</span>
              </div>
              <h4 className="font-semibold text-white mb-1">Easy Refunds</h4>
              <p className="text-gray-400">Full refund up to 48 hours before event</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-purple-400 text-lg">🎫</span>
              </div>
              <h4 className="font-semibold text-white mb-1">Instant Tickets</h4>
              <p className="text-gray-400">Receive tickets immediately after payment</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;
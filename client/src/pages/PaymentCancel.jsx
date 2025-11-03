import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PaymentCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <XCircle className="w-24 h-24 text-red-400 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">Payment Cancelled</h1>
          <p className="text-xl text-gray-300 mb-8">
            Your payment was not completed. No charges have been made to your account.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-glass-dark rounded-2xl p-8 gold-border text-center">
          <h2 className="text-2xl font-bold text-white mb-4">What happened?</h2>
          <div className="space-y-4 text-gray-300 mb-8">
            <p>You cancelled the payment process before it was completed.</p>
            <p>Your ticket reservation has been released and you can try again anytime.</p>
            <p>If this was a mistake, you can return to checkout and complete your purchase.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center gap-2 px-6 py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl">
              <ArrowLeft className="w-5 h-5" />
              Back to Checkout
            </button>
            <button onClick={() => navigate('/events')} className="flex items-center justify-center gap-2 px-6 py-3 border border-gold-accent text-gold-accent font-semibold rounded-xl">
              <ShoppingCart className="w-5 h-5" />
              Browse Events
            </button>
          </div>
        </motion.div>

        {/* Help Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 bg-glass-dark rounded-2xl p-6 neon-border">
          <h3 className="text-xl font-bold text-white mb-4">Need Help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <h4 className="font-semibold text-white mb-2">Payment Issues</h4>
              <ul className="space-y-1 text-sm">
                <li>• Check your card details</li>
                <li>• Ensure sufficient funds</li>
                <li>• Try a different payment method</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Contact Support</h4>
              <ul className="space-y-1 text-sm">
                <li>• Email: support@eventia.com</li>
                <li>• Phone: +1 (555) 123-4567</li>
                <li>• Live Chat available 24/7</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentCancel;
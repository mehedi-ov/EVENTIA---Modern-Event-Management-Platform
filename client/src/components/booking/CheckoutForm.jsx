import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import { formatPrice, validateEmail } from '../../lib/stripe';
import Stepper from '../ui/Stepper';

const CheckoutForm = ({ event, selectedTickets, totalPrice, onConfirm, onBack }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { currentUser, userProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 'attendee', label: 'Attendee Info' },
    { id: 'payment', label: 'Payment' },
    { id: 'confirmation', label: 'Confirm' }
  ];

  const onSubmit = async (data) => {
    try {
      const customerInfo = {
        name: data.name,
        email: data.email,
        phone: data.phone
      };

      await onConfirm(customerInfo);
      setCurrentStep(2);
    } catch (error) {
      // Error handling is done in parent component
    }
  };

  const getTotalTickets = () => {
    return selectedTickets.reduce((total, ticket) => total + ticket.quantity, 0);
  };

  return (
    <div className="p-6">
      {/* Stepper */}
      <Stepper steps={steps} currentStep={currentStep} className="mb-8" />

      {/* Order Summary */}
      <div className="bg-dark-bg/30 rounded-xl p-4 mb-6">
        <h3 className="font-semibold text-white mb-3">Order Summary</h3>
        <div className="space-y-2 text-sm">
          {selectedTickets.map((ticket, index) => {
            const ticketInfo = event.pricing.tickets.find(t => t.name === ticket.ticketType);
            return (
              <div key={index} className="flex justify-between">
                <span className="text-gray-300">
                  {ticket.quantity}x {ticket.ticketType}
                </span>
                <span className="text-white font-medium">
                  {formatPrice(ticketInfo.price * ticket.quantity)}
                </span>
              </div>
            );
          })}
          <div className="border-t border-white/10 pt-2 flex justify-between font-semibold">
            <span className="text-white">Total</span>
            <span className="text-gold-accent">{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </div>

      {/* Attendee Information Form */}
      {currentStep === 0 && (
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold text-white mb-4">Attendee Information</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              defaultValue={userProfile?.displayName || currentUser?.displayName || ''}
              {...register('name', { required: 'Name is required' })}
              className="w-full px-4 py-3 bg-dark-bg/50 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent/50 transition-colors"
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              defaultValue={userProfile?.email || currentUser?.email || ''}
              {...register('email', { 
                required: 'Email is required',
                validate: value => validateEmail(value) || 'Please enter a valid email'
              })}
              className="w-full px-4 py-3 bg-dark-bg/50 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent/50 transition-colors"
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              {...register('phone')}
              className="w-full px-4 py-3 bg-dark-bg/50 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent/50 transition-colors"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-glass-dark border border-white/10 text-white rounded-xl hover:border-gold-accent/50 transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-xl hover:shadow-gold-glow transition-all"
            >
              Continue to Payment
            </button>
          </div>
        </motion.form>
      )}

      {/* Payment Method Selection */}
      {currentStep === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center py-8"
        >
          <div className="text-6xl mb-4">💳</div>
          <h3 className="text-xl font-bold text-white mb-2">Payment Method</h3>
          <p className="text-gray-400 mb-6">
            Stripe payment integration will be implemented here
          </p>
          <button
            onClick={() => setCurrentStep(2)}
            className="px-8 py-3 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-xl hover:shadow-gold-glow transition-all"
          >
            Simulate Payment (Development)
          </button>
        </motion.div>
      )}

      {/* Confirmation */}
      {currentStep === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center py-8"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-xl font-bold text-white mb-2">Ready to Complete!</h3>
          <p className="text-gray-400 mb-6">
            Your order is ready to be processed
          </p>
          <div className="bg-gradient-to-r from-gold-accent/10 to-neon-cyan/10 rounded-xl p-4 border border-gold-accent/30">
            <div className="text-gold-accent font-semibold">
              {getTotalTickets()} {getTotalTickets() === 1 ? 'ticket' : 'tickets'} for {event.title}
            </div>
            <div className="text-2xl font-bold gradient-text-gold mt-2">
              {formatPrice(totalPrice)}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CheckoutForm;
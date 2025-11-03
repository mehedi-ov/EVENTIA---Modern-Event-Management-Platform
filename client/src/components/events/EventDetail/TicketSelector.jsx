import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { formatPrice } from '../../../lib/stripe';

const TicketSelector = ({ event, onTicketsChange }) => {
  const [selectedTickets, setSelectedTickets] = useState({});

  // Safe data access
  const eventPricing = event?.pricing || { type: 'free', tickets: [] };
  const tickets = eventPricing.tickets || [];

  const updateTicketQuantity = (ticketName, quantity) => {
    const newSelectedTickets = {
      ...selectedTickets,
      [ticketName]: Math.max(0, quantity)
    };

    // Remove zero quantity tickets
    Object.keys(newSelectedTickets).forEach(key => {
      if (newSelectedTickets[key] === 0) {
        delete newSelectedTickets[key];
      }
    });

    setSelectedTickets(newSelectedTickets);
    
    // Convert to array format for parent component
    const ticketsArray = Object.entries(newSelectedTickets).map(([ticketType, quantity]) => ({
      ticketType,
      quantity
    }));

    onTicketsChange(ticketsArray);
  };

  const getTotalPrice = () => {
    return Object.entries(selectedTickets).reduce((total, [ticketType, quantity]) => {
      const ticket = tickets.find(t => t.name === ticketType);
      return total + (ticket ? ticket.price * quantity : 0);
    }, 0);
  };

  const getTotalTickets = () => {
    return Object.values(selectedTickets).reduce((total, quantity) => total + quantity, 0);
  };

  if (tickets.length === 0) {
    return (
      <div className="bg-glass-dark rounded-2xl p-6 gold-border">
        <h2 className="text-2xl font-bold text-white mb-6">Select Tickets</h2>
        <div className="text-center py-8">
          <div className="text-6xl mb-4">🎫</div>
          <h3 className="text-xl font-bold text-white mb-2">No Tickets Available</h3>
          <p className="text-gray-400">
            Ticket information is not available for this event.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-glass-dark rounded-2xl p-6 gold-border">
      <h2 className="text-2xl font-bold text-white mb-6">Select Tickets</h2>
      
      <div className="space-y-4">
        {tickets.map((ticket, index) => {
          const quantity = selectedTickets[ticket.name] || 0;
          const available = (ticket.quantity || 0) - (ticket.sold || 0);
          const isSoldOut = available <= 0;

          return (
            <motion.div
              key={ticket.name || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                quantity > 0
                  ? 'border-gold-accent bg-gold-accent/10'
                  : isSoldOut
                  ? 'border-gray-600 bg-gray-600/20 opacity-60'
                  : 'border-white/10 bg-dark-bg/30 hover:border-gold-accent/50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-lg">{ticket.name || 'General Admission'}</h3>
                  <p className="text-gray-400 text-sm mt-1">{ticket.description || 'Standard event access'}</p>
                  
                  {/* Benefits */}
                  {ticket.benefits && ticket.benefits.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {ticket.benefits.map((benefit, benefitIndex) => (
                        <span
                          key={benefitIndex}
                          className="px-2 py-1 bg-gold-accent/20 text-gold-accent rounded text-xs"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold gradient-text-gold">
                    {eventPricing.type === 'free' ? 'Free' : formatPrice(ticket.price || 0)}
                  </div>
                  <div className="text-sm text-gray-400">
                    {isSoldOut ? 'Sold Out' : `${available} available`}
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              {!isSoldOut && (
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="text-gray-300 text-sm">
                    Select quantity
                  </span>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateTicketQuantity(ticket.name, quantity - 1)}
                      disabled={quantity === 0}
                      className="p-1 rounded-lg bg-dark-bg border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-accent/20 hover:border-gold-accent/50 transition-all"
                    >
                      <Minus className="w-4 h-4 text-white" />
                    </button>
                    
                    <span className="w-8 text-center font-semibold text-white">
                      {quantity}
                    </span>
                    
                    <button
                      onClick={() => updateTicketQuantity(ticket.name, quantity + 1)}
                      disabled={quantity >= available}
                      className="p-1 rounded-lg bg-dark-bg border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-accent/20 hover:border-gold-accent/50 transition-all"
                    >
                      <Plus className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Order Summary */}
      {getTotalTickets() > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-gradient-to-r from-gold-accent/10 to-neon-cyan/10 rounded-xl border border-gold-accent/30"
        >
          <div className="flex justify-between items-center">
            <div>
              <div className="text-white font-semibold">
                {getTotalTickets()} {getTotalTickets() === 1 ? 'ticket' : 'tickets'} selected
              </div>
              <div className="text-gray-400 text-sm">
                {Object.entries(selectedTickets).map(([name, qty]) => (
                  <span key={name} className="mr-2">
                    {qty}x {name}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold gradient-text-gold">
                {formatPrice(getTotalPrice())}
              </div>
              <div className="text-gray-400 text-sm">Total</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TicketSelector;
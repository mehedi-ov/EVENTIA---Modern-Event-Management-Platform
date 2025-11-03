import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

const TicketsStep = ({ data, updateData }) => {
  const [newTicket, setNewTicket] = useState({
    name: '',
    price: 0,
    quantity: 1,
    description: '',
    benefits: []
  });

  const addTicket = () => {
    if (!newTicket.name || newTicket.price < 0) return;
    
    const updatedTickets = [...data.pricing.tickets, { ...newTicket }];
    updateData({ 
      pricing: { 
        ...data.pricing, 
        tickets: updatedTickets,
        type: newTicket.price > 0 ? 'paid' : 'free'
      } 
    });
    
    setNewTicket({
      name: '',
      price: 0,
      quantity: 1,
      description: '',
      benefits: []
    });
  };

  const removeTicket = (index) => {
    const updatedTickets = data.pricing.tickets.filter((_, i) => i !== index);
    updateData({ 
      pricing: { 
        ...data.pricing, 
        tickets: updatedTickets 
      } 
    });
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white mb-2">Ticket Setup</h2>
        <p className="text-gray-400">Create ticket types and pricing</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add Ticket Form */}
        <div className="bg-glass-dark rounded-2xl p-6 gold-border">
          <h3 className="text-xl font-bold text-white mb-4">Add New Ticket Type</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Ticket Name</label>
              <input
                type="text"
                value={newTicket.name}
                onChange={(e) => setNewTicket({ ...newTicket, name: e.target.value })}
                placeholder="e.g., General Admission, VIP, Early Bird"
                className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-white font-semibold mb-2">Price ($)</label>
                <input
                  type="number"
                  value={newTicket.price}
                  onChange={(e) => setNewTicket({ ...newTicket, price: parseFloat(e.target.value) || 0 })}
                  min="0"
                  step="0.01"
                  className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Quantity</label>
                <input
                  type="number"
                  value={newTicket.quantity}
                  onChange={(e) => setNewTicket({ ...newTicket, quantity: parseInt(e.target.value) || 1 })}
                  min="1"
                  className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white focus:outline-none focus:border-gold-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Description</label>
              <textarea
                value={newTicket.description}
                onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                placeholder="Describe what this ticket includes..."
                rows="3"
                className="w-full p-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent resize-none"
              />
            </div>

            <button
              onClick={addTicket}
              disabled={!newTicket.name}
              className="w-full py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl disabled:opacity-50"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Add Ticket Type
            </button>
          </div>
        </div>

        {/* Current Tickets */}
        <div className="bg-glass-dark rounded-2xl p-6 neon-border">
          <h3 className="text-xl font-bold text-white mb-4">Current Ticket Types</h3>
          
          {data.pricing.tickets.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No tickets added yet. Add your first ticket type.
            </div>
          ) : (
            <div className="space-y-4">
              {data.pricing.tickets.map((ticket, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 border border-white/10 rounded-xl"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-white">{ticket.name}</h4>
                      <p className="text-gray-400 text-sm">{ticket.description}</p>
                    </div>
                    <button
                      onClick={() => removeTicket(index)}
                      className="p-1 hover:bg-red-500/20 rounded text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-300">
                    <span>${ticket.price} each</span>
                    <span>{ticket.quantity} available</span>
                    <span>Total: ${(ticket.price * ticket.quantity).toFixed(2)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketsStep;
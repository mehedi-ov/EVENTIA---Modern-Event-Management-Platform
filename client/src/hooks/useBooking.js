import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ordersAPI } from '../lib/api';
import toast from 'react-hot-toast';

export const useBooking = () => {
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();

  const createOrder = async (event, tickets, customerInfo) => {
    if (!currentUser) {
      toast.error('Please log in to book tickets');
      throw new Error('Please log in to book tickets');
    }

    if (tickets.length === 0) {
      toast.error('Please select tickets');
      throw new Error('Please select tickets');
    }

    setLoading(true);

    try {
      console.log('🎫 Creating order for event:', event.title);
      console.log('🎫 Tickets:', tickets);
      
      const totalAmount = tickets.reduce((total, ticket) => total + (ticket.unitPrice * ticket.quantity), 0);
      
      const orderData = {
        eventId: event._id,
        event,
        tickets,
        totalAmount,
        customerInfo: {
          ...customerInfo,
          userId: currentUser.uid,
          email: currentUser.email
        },
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      console.log('📦 Order data:', orderData);

      // Use the ordersAPI to create the order
      const result = await ordersAPI.createOrder(orderData);
      
      console.log('✅ Order created successfully:', result);

      toast.success('Booking confirmed! Redirecting to payment...');
      
      return { 
        success: true, 
        order: result,
        sessionId: 'cs_test_' + Math.random().toString(36).substr(2, 24)
      };

    } catch (error) {
      console.error('❌ Booking error:', error);
      toast.error(error.message || 'Booking failed. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getUserOrders = async () => {
    if (!currentUser) {
      throw new Error('Please log in to view orders');
    }

    setLoading(true);

    try {
      const orders = await ordersAPI.getUserOrders(currentUser.uid);
      return orders;
    } catch (error) {
      console.error('❌ Error fetching orders:', error);
      toast.error('Failed to load orders');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getOrder = async (orderId) => {
    setLoading(true);

    try {
      const order = await ordersAPI.getOrder(orderId);
      return order;
    } catch (error) {
      console.error('❌ Error fetching order:', error);
      toast.error('Failed to load order details');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { 
    createOrder, 
    getUserOrders, 
    getOrder, 
    loading 
  };
};
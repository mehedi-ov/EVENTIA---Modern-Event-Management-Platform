import Order from '../models/Order.js';
import Event from '../models/Event.js';
import User from '../models/User.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res) => {
  try {
    const { eventId, tickets, customerInfo } = req.body;

    // Get event and verify availability
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    if (event.status !== 'published') {
      return res.status(400).json({
        success: false,
        message: 'Event is not available for booking'
      });
    }

    // Calculate total amount and verify ticket availability
    let totalAmount = 0;
    const ticketDetails = [];

    for (const item of tickets) {
      const ticketType = event.pricing.tickets.find(
        t => t.name === item.ticketType
      );

      if (!ticketType) {
        return res.status(400).json({
          success: false,
          message: `Ticket type '${item.ticketType}' not found`
        });
      }

      if (ticketType.quantity - ticketType.sold < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Not enough ${item.ticketType} tickets available`
        });
      }

      const ticketTotal = ticketType.price * item.quantity;
      totalAmount += ticketTotal;

      ticketDetails.push({
        ticketType: item.ticketType,
        quantity: item.quantity,
        unitPrice: ticketType.price,
        totalPrice: ticketTotal
      });
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      event: eventId,
      tickets: ticketDetails,
      totalAmount,
      customerInfo,
      paymentStatus: 'pending'
    });

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating order: ' + error.message
    });
  }
};

// @desc    Get user's orders
// @route   GET /api/orders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('event', 'title dateTime location images')
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('event')
      .populate('user', 'displayName email');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error: ' + error.message
    });
  }
};

// @desc    Update order payment status
// @route   PUT /api/orders/:id/payment
// @access  Private
export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus, stripePaymentIntentId, stripeSessionId } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.paymentStatus = paymentStatus;
    if (stripePaymentIntentId) order.stripePaymentIntentId = stripePaymentIntentId;
    if (stripeSessionId) order.stripeSessionId = stripeSessionId;

    // If payment is successful, update event ticket counts and generate tickets
    if (paymentStatus === 'paid') {
      const event = await Event.findById(order.event);
      
      // Update ticket sold counts
      for (const item of order.tickets) {
        const ticketType = event.pricing.tickets.find(
          t => t.name === item.ticketType
        );
        if (ticketType) {
          ticketType.sold += item.quantity;
        }
      }

      // Generate ticket information
      order.ticketsInfo = [];
      for (const item of order.tickets) {
        for (let i = 0; i < item.quantity; i++) {
          order.ticketsInfo.push({
            ticketId: `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            attendeeName: order.customerInfo.name,
            attendeeEmail: order.customerInfo.email
          });
        }
      }

      await event.save();
      
      // Update user stats
      await User.findByIdAndUpdate(order.user, {
        $inc: { 
          'stats.eventsAttended': 1,
          'stats.totalSpent': order.totalAmount
        }
      });
    }

    await order.save();

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating payment status: ' + error.message
    });
  }
};
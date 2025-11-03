import { stripe } from '../config/stripe.js';
import Order from '../models/Order.js';
import Event from '../models/Event.js';

export const createPaymentSession = async (req, res) => {
  try {
    const { orderId, successUrl, cancelUrl } = req.body;

    // For now, return a mock session for testing
    const mockSession = {
      id: 'cs_test_mock_session_' + Date.now(),
      url: `${process.env.CLIENT_URL}/payment/success?session_id=test_${Date.now()}`
    };

    res.json({ 
      success: true, 
      sessionId: mockSession.id,
      url: mockSession.url 
    });

  } catch (error) {
    console.error('Payment session error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create payment session' 
    });
  }
};

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  
  try {
    // For development, just acknowledge the webhook
    console.log('Webhook received:', req.body);
    
    res.json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};
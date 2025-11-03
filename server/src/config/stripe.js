import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
});

export const createCheckoutSession = async (order, successUrl, cancelUrl) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: order.tickets.map(ticket => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: `${ticket.ticketType} - ${order.event.title}`,
            description: `Ticket for ${order.event.title}`,
          },
          unit_amount: Math.round(ticket.unitPrice * 100),
        },
        quantity: ticket.quantity,
      })),
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      client_reference_id: order._id.toString(),
      customer_email: order.customerInfo.email,
      metadata: {
        orderId: order._id.toString(),
        eventId: order.event._id.toString(),
        userId: order.user._id.toString(),
      },
    });

    return session;
  } catch (error) {
    console.error('Error creating Stripe session:', error);
    throw error;
  }
};
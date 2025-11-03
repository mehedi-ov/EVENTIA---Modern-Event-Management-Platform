// For now, disable Stripe to remove development warnings
// We'll enable this when we implement payments

export const stripePromise = null;

// Format price for display
export const formatPrice = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Check if Stripe is available
export const isStripeAvailable = () => {
  return false; // Disabled for now
};
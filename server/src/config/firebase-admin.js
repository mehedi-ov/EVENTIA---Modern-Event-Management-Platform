// Simplified version - we'll add Firebase Admin later
export const verifyFirebaseToken = async (token) => {
  // For development, we'll skip actual token verification
  // In production, you'll want to implement proper Firebase Admin
  console.log('⚠️  Firebase Admin not configured - skipping token verification');
  
  // Return a mock user for development
  return {
    uid: 'dev-user-123',
    email: 'dev@example.com',
    email_verified: true
  };
};

export default { verifyFirebaseToken };
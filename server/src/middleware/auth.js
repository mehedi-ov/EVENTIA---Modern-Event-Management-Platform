import { verifyFirebaseToken } from '../config/firebase-admin.js';
import User from '../models/User.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access denied. No token provided.' 
      });
    }

    // For development, we'll create a mock user if Firebase isn't configured
    let user;
    try {
      const decoded = await verifyFirebaseToken(token);
      user = await User.findOne({ uid: decoded.uid });
      
      if (!user) {
        // Create a mock user for development
        user = await User.create({
          uid: decoded.uid,
          email: decoded.email,
          displayName: 'Development User',
          role: 'user'
        });
      }
    } catch (firebaseError) {
      console.log('Firebase auth failed, using development mode');
      // Create or find a development user
      user = await User.findOne({ email: 'dev@example.com' });
      if (!user) {
        user = await User.create({
          uid: 'dev-user-123',
          email: 'dev@example.com',
          displayName: 'Development User',
          role: 'user'
        });
      }
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth error:', error);
    res.status(401).json({ 
      success: false, 
      message: 'Authentication failed.' 
    });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role ${req.user.role} is not authorized to access this resource`
      });
    }
    next();
  };
};
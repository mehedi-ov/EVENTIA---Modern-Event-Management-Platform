import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (error) {
      // Error handled in auth context
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      navigate(from, { replace: true });
    } catch (error) {
      // Error handled in auth context
    }
  };

  const handleAdminDemo = async () => {
    setLoading(true);
    try {
      // Try to login with admin credentials
      await login('admin@eventia.com', 'admin123');
      navigate('/admin', { replace: true });
      toast.success('Welcome to Admin Panel!');
    } catch (error) {
      // If admin doesn't exist, show instructions
      toast.error(
        <div>
          <div className="font-semibold">Admin account not set up yet.</div>
          <div className="text-sm">Use: admin@eventia.com / admin123</div>
          <div className="text-xs mt-1">Create this user in Firebase Console first.</div>
        </div>,
        { duration: 6000 }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-glass-dark rounded-3xl p-8 gold-border">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-gold-accent to-neon-cyan rounded-2xl flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-dark-bg" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400">Sign in to your Eventia account</p>
          </div>

          {/* Admin Demo Button */}
          <div className="mb-6 p-4 border border-gold-accent/30 rounded-xl bg-gold-accent/5">
            <p className="text-gold-accent text-sm font-semibold mb-2 text-center">
              🚀 Quick Admin Access
            </p>
            <button
              onClick={handleAdminDemo}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-gold-accent to-red-500 text-dark-bg font-semibold rounded-xl disabled:opacity-50"
            >
              {loading ? 'Entering Admin Panel...' : 'Enter as Admin'}
            </button>
            <p className="text-gray-400 text-xs text-center mt-2">
              Uses: admin@eventia.com / admin123
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center mb-6">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="px-4 text-gray-400 text-sm">or continue with</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-12 py-3 bg-dark-bg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-gold-accent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gold-accent text-dark-bg font-semibold rounded-xl disabled:opacity-50"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full mt-4 py-3 border border-white/20 text-white font-semibold rounded-xl flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          {/* Links */}
          <div className="text-center mt-6 space-y-2">
            <Link
              to="/forgot-password"
              className="text-gold-accent hover:text-neon-cyan text-sm transition-colors"
            >
              Forgot your password?
            </Link>
            <div className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-gold-accent hover:text-neon-cyan font-semibold transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, User, Plus, Ticket, LogOut, Settings, Sparkles } from 'lucide-react';
import { Button } from "../ui/Button";
import ThemeToggle from "../ThemeToggle";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, userProfile, logout } = useAuth();

  const navItems = [
    { path: '/', label: 'Home', icon: <Sparkles className="w-4 h-4" /> },
    { path: '/events', label: 'Events', icon: <Calendar className="w-4 h-4" /> },
    { path: '/host', label: 'Host', icon: <Plus className="w-4 h-4" /> },
  ];

  // Add profile to nav items if user is logged in
  if (currentUser) {
    navItems.push({ path: '/profile', label: 'Profile', icon: <User className="w-4 h-4" /> });
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setIsUserMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-lg
          ${isScrolled 
            ? 'bg-dark-bg/80 shadow-2xl shadow-black/20 py-3 border-b border-white/5' 
            : 'bg-transparent py-5'
          }
        `}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div 
                className="w-10 h-10 bg-gradient-to-br from-gold-accent to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Ticket className="w-5 h-5 text-dark-bg font-bold" />
              </motion.div>
              <motion.span 
                className="text-2xl font-bold bg-gradient-to-r from-gold-accent to-amber-400 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                EVENTIA
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative px-6 py-3 text-gray-300 hover:text-gold-accent transition-all duration-300 group"
                >
                  {item.path === location.pathname && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-gradient-to-r from-gold-accent/20 to-amber-500/10 rounded-xl border border-gold-accent/30 shadow-lg shadow-gold-accent/10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center space-x-2 font-medium">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  
                  {/* Hover underline */}
                  <motion.div
                    className="absolute bottom-2 left-6 right-6 h-0.5 bg-gradient-to-r from-gold-accent to-amber-500 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              
              {/* User Menu or Auth Buttons */}
              {currentUser ? (
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 p-2 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-gold-accent/30 transition-all duration-300"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-gold-accent to-amber-500 rounded-full flex items-center justify-center overflow-hidden shadow-lg shadow-amber-500/20">
                      {userProfile?.photoURL ? (
                        <img 
                          src={userProfile.photoURL} 
                          alt={userProfile.displayName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-4 h-4 text-dark-bg" />
                      )}
                    </div>
                    <span className="hidden lg:block text-sm font-medium text-white max-w-28 truncate">
                      {userProfile?.displayName || 'User'}
                    </span>
                  </motion.button>

                  {/* User Dropdown Menu */}
                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute right-0 top-full mt-3 w-64 bg-dark-bg/95 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-black/40 border border-white/10 overflow-hidden"
                      >
                        <div className="p-3">
                          {/* User Info */}
                          <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-amber-500 rounded-full flex items-center justify-center overflow-hidden">
                              {userProfile?.photoURL ? (
                                <img 
                                  src={userProfile.photoURL} 
                                  alt={userProfile.displayName}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <User className="w-5 h-5 text-dark-bg" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-white truncate text-sm">
                                {userProfile?.displayName || 'User'}
                              </p>
                              <p className="text-gray-400 text-xs truncate">
                                {userProfile?.email}
                              </p>
                            </div>
                          </div>
                          
                          {/* Menu Items */}
                          <div className="space-y-1">
                            <Link
                              to="/profile"
                              className="flex items-center space-x-3 w-full px-3 py-3 text-sm text-gray-300 hover:bg-gold-accent/10 hover:text-gold-accent rounded-xl transition-all duration-200"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <User className="w-4 h-4" />
                              <span>Profile</span>
                            </Link>

                            <Link
                              to="/settings"
                              className="flex items-center space-x-3 w-full px-3 py-3 text-sm text-gray-300 hover:bg-gold-accent/10 hover:text-gold-accent rounded-xl transition-all duration-200"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <Settings className="w-4 h-4" />
                              <span>Settings</span>
                            </Link>

                            <div className="border-t border-white/10 my-2" />

                            <button
                              onClick={handleLogout}
                              className="flex items-center space-x-3 w-full px-3 py-3 text-sm text-red-400 hover:bg-red-400/10 rounded-xl transition-all duration-200"
                            >
                              <LogOut className="w-4 h-4" />
                              <span>Sign Out</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2.5 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 hidden sm:block"
                    >
                      Sign In
                    </motion.button>
                  </Link>
                  <Link to="/signup">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2.5 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 text-sm"
                    >
                      Get Started
                    </motion.button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="md:hidden w-10 h-10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl flex items-center justify-center hover:border-gold-accent/30 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                    >
                      <X className="w-5 h-5 text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                    >
                      <Menu className="w-5 h-5 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-dark-bg/95 backdrop-blur-2xl border-l border-white/10 z-50 md:hidden shadow-2xl shadow-black/40"
            >
              <div className="p-6 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-gold-accent to-amber-500 rounded-lg flex items-center justify-center">
                      <Ticket className="w-4 h-4 text-dark-bg" />
                    </div>
                    <span className="text-xl font-bold gradient-text">EVENTIA</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 hover:border-gold-accent/30 transition-all duration-300"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.button>
                </div>

                {/* Navigation Links */}
                <div className="space-y-2 flex-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={handleNavClick}
                      className={`
                        flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group
                        ${location.pathname === item.path
                          ? 'bg-gradient-to-r from-gold-accent/20 to-amber-500/10 border border-gold-accent/30 text-gold-accent shadow-lg shadow-gold-accent/10'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white border border-transparent'
                        }
                      `}
                    >
                      <div className={`
                        w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300
                        ${location.pathname === item.path 
                          ? 'bg-gradient-to-br from-gold-accent to-amber-500 text-dark-bg' 
                          : 'bg-white/5 group-hover:bg-gold-accent/10'
                        }
                      `}>
                        {item.icon}
                      </div>
                      <span className="font-medium text-lg">{item.label}</span>
                    </Link>
                  ))}
                </div>

                {/* Auth Section */}
                <div className="pt-6 border-t border-white/10">
                  {currentUser ? (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-4 rounded-xl bg-white/5">
                        <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-amber-500 rounded-full flex items-center justify-center overflow-hidden">
                          {userProfile?.photoURL ? (
                            <img 
                              src={userProfile.photoURL} 
                              alt={userProfile.displayName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-5 h-5 text-dark-bg" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-white truncate">
                            {userProfile?.displayName || 'User'}
                          </p>
                          <p className="text-sm text-gray-400 truncate">
                            {userProfile?.email}
                          </p>
                        </div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3.5 bg-white/5 border border-white/10 text-red-400 rounded-xl hover:bg-red-400/10 hover:border-red-400/30 transition-all duration-300 font-medium flex items-center justify-center space-x-2"
                        onClick={handleLogout}
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </motion.button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Link to="/login" onClick={handleNavClick}>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-3.5 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-medium"
                        >
                          Sign In
                        </motion.button>
                      </Link>
                      <Link to="/signup" onClick={handleNavClick}>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-3.5 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
                        >
                          Get Started
                        </motion.button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Close user menu when clicking outside */}
      <AnimatePresence>
        {isUserMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30"
            onClick={() => setIsUserMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
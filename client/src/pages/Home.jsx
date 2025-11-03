import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, Star, ArrowRight, MapPin, Sparkles, TrendingUp, Clock, Heart, Zap, Crown, Gem, Telescope } from 'lucide-react';
import { eventsService } from '../lib/firestoreService';
import { useState, useEffect, useRef } from 'react';
import EventCard from '../components/events/EventCard';
import { useAuth } from '../context/AuthContext';
import Hero3D from '../components/Hero3D';

// 🎯 Modern Floating Elements
const FloatingElements = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-lg backdrop-blur-sm"
          style={{
            width: Math.random() * 80 + 20,
            height: Math.random() * 80 + 20,
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: [null, -40, 20],
            x: [null, 20, -10],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            repeatType: "reverse",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

// 🎴 Modern Stat Card
const ModernStatCard = ({ icon: Icon, value, label, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, type: "spring" }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div className="relative bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Content */}
        <div className="relative z-10 text-center">
          <motion.div
            animate={{ 
              scale: isHovered ? 1.2 : 1,
              y: isHovered ? -5 : 0,
            }}
            transition={{ type: "spring", stiffness: 400 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-gold-accent to-amber-500 rounded-2xl mb-6"
          >
            <Icon className="w-8 h-8 text-dark-bg" />
          </motion.div>
          
          <motion.div
            className="text-4xl font-bold text-white mb-3"
            animate={{ 
              scale: isHovered ? 1.1 : 1,
            }}
          >
            {value}
          </motion.div>
          
          <div className="text-gray-400 font-medium text-lg">
            {label}
          </div>
        </div>
        
        {/* Hover shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: isHovered ? '100%' : '-100%' }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </motion.div>
  );
};

// 🎯 Modern Feature Card
const ModernFeatureCard = ({ icon, title, description, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group h-full"
    >
      <div className="relative bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 h-full overflow-hidden">
        {/* Animated border */}
        <motion.div
          className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-accent to-amber-500 opacity-0"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
            padding: '2px',
          }}
        />
        
        <div className="relative z-10">
          <motion.div
            className="text-5xl mb-6"
            animate={{ 
              scale: isHovered ? 1.3 : 1,
              y: isHovered ? -8 : 0,
            }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {icon}
          </motion.div>
          
          <motion.h3
            className="text-2xl font-bold text-white mb-4"
            animate={{ color: isHovered ? '#FBBF24' : '#FFFFFF' }}
          >
            {title}
          </motion.h3>
          
          <p className="text-gray-400 leading-relaxed text-lg">
            {description}
          </p>
        </div>
        
        {/* Animated arrow */}
        <motion.div
          className="absolute bottom-6 right-6 text-gold-accent"
          animate={{ 
            x: isHovered ? 0 : 20,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <ArrowRight className="w-6 h-6" />
        </motion.div>
      </div>
    </motion.div>
  );
};

// 🎯 Modern CTA Section
const ModernCTA = ({ currentUser }) => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-accent/5 via-amber-500/5 to-orange-500/5" />
      
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-3xl rounded-3xl p-16 text-center border border-white/10 relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-gradient-to-r from-gold-accent to-amber-500" 
                 style={{ maskImage: 'radial-gradient(black, transparent 70%)' }} />
          </div>
          
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-white mb-6"
          >
            Ready to Create{' '}
            <span className="bg-gradient-to-r from-gold-accent to-amber-400 bg-clip-text text-transparent">
              Something Amazing?
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
          >
            Join thousands of creators building the future of events
          </motion.p>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            {!currentUser ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-2xl hover:shadow-2xl transition-all duration-300 text-lg"
                >
                  <Link to="/signup" className="flex items-center gap-3">
                    <Zap className="w-5 h-5" />
                    Get Started Free
                  </Link>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-white/5 backdrop-blur-lg text-white font-semibold rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 text-lg"
                >
                  <Link to="/events" className="flex items-center gap-3">
                    <Telescope className="w-5 h-5" />
                    Explore Events
                  </Link>
                </motion.button>
              </>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-2xl hover:shadow-2xl transition-all duration-300 text-lg"
                >
                  <Link to="/host" className="flex items-center gap-3">
                    <Crown className="w-5 h-5" />
                    Create Event
                  </Link>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-4 bg-white/5 backdrop-blur-lg text-white font-semibold rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 text-lg"
                >
                  <Link to="/events" className="flex items-center gap-3">
                    <Gem className="w-5 h-5" />
                    Discover More
                  </Link>
                </motion.button>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  
  // Fix: Make the container ref element have relative positioning
  const containerRef = useRef(null);
  
  // Fixed scroll configuration
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  const stats = [
    { icon: Calendar, value: '500+', label: 'Monthly Events' },
    { icon: Users, value: '50K+', label: 'Active Users' },
    { icon: Star, value: '4.9/5', label: 'Rating' },
    { icon: MapPin, value: '100+', label: 'Cities' },
  ];

  const features = [
    {
      icon: '🎯',
      title: 'Smart Discovery',
      description: 'AI-powered event recommendations tailored to your interests and preferences.'
    },
    {
      icon: '⚡',
      title: 'Instant Booking',
      description: 'Secure your spot in seconds with our streamlined booking process.'
    },
    {
      icon: '🚀',
      title: 'Powerful Hosting',
      description: 'Everything you need to create and manage successful events at scale.'
    },
    {
      icon: '🌐',
      title: 'Global Network',
      description: 'Connect with like-minded people across our worldwide community.'
    }
  ];

  // Fetch featured events
  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        setLoading(true);
        const result = await eventsService.getEvents();
        
        if (result.success && result.data) {
          setFeaturedEvents(result.data.slice(0, 3));
        } else {
          setFeaturedEvents([]);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        setFeaturedEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedEvents();
  }, []);

  return (
    // Add relative positioning to the scroll container
    <div ref={containerRef} className="min-h-screen bg-dark-bg overflow-hidden relative">
      {/* 🌟 Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="relative min-h-screen overflow-hidden"
      >
        <Hero3D />
        <FloatingElements />
      </motion.section>

      {/* 📊 Stats Section */}
      <section className="relative py-24 bg-gradient-to-b from-dark-bg to-gray-900/50 overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              className="text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Trusted by the{' '}
              <span className="bg-gradient-to-r from-gold-accent to-amber-400 bg-clip-text text-transparent">
                Best
              </span>
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              Join thousands of event creators and enthusiasts worldwide
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ModernStatCard
                key={stat.label}
                {...stat}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 🎪 Featured Events */}
      <section className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gold-accent to-amber-500 rounded-3xl mb-6"
            >
              <TrendingUp className="w-10 h-10 text-dark-bg" />
            </motion.div>
            <h2 className="text-5xl font-bold text-white mb-4">Featured Events</h2>
            <p className="text-xl text-gray-300">Handpicked experiences you won't want to miss</p>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-gold-accent border-t-transparent rounded-full"
              />
            </div>
          ) : featuredEvents.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {featuredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                  >
                    <EventCard event={event} />
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-2xl hover:shadow-2xl transition-all duration-300"
                >
                  <Link to="/events" className="flex items-center gap-3">
                    View All Events
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.button>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="text-8xl mb-8">🎯</div>
              <h3 className="text-3xl font-bold text-white mb-4">No Events Yet</h3>
              <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
                Be the first to create an amazing event in our community
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-accent to-amber-500 text-dark-bg font-semibold rounded-2xl hover:shadow-2xl transition-all"
              >
                <Link to={currentUser ? "/host" : "/signup"} className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5" />
                  {currentUser ? 'Create Event' : 'Get Started'}
                </Link>
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* 💫 Features Section */}
      <section className="relative py-24 bg-gradient-to-b from-gray-900/50 to-dark-bg overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4">
              Why{' '}
              <span className="bg-gradient-to-r from-gold-accent to-amber-400 bg-clip-text text-transparent">
                Choose Us?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the future of event management with our cutting-edge platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <ModernFeatureCard
                key={feature.title}
                {...feature}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 🚀 Modern CTA */}
      <ModernCTA currentUser={currentUser} />
    </div>
  );
};

export default Home;
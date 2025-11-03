import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  const quickLinks = [
    { path: '/events', label: 'Browse Events' },
    { path: '/host', label: 'Host Event' },
    { path: '/membership', label: 'Membership' },
    { path: '/about', label: 'About Us' },
  ];

  const categories = [
    { label: '🎵 Music Concerts', href: '#' },
    { label: '💼 Conferences', href: '#' },
    { label: '🔧 Workshops', href: '#' },
    { label: '🍕 Food & Drink', href: '#' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ];

  return (
    <footer className="bg-dark-bg border-t border-white/10 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-accent to-amber-500" 
             style={{ maskImage: 'radial-gradient(black, transparent 70%)' }} />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <motion.div 
                className="w-12 h-12 bg-gradient-to-r from-gold-accent to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="text-dark-bg font-bold text-lg">E</span>
              </motion.div>
              <motion.span 
                className="text-2xl font-bold bg-gradient-to-r from-gold-accent to-amber-400 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                EVENTIA
              </motion.span>
            </Link>
            <p className="text-gray-400 mb-8 max-w-md text-lg leading-relaxed">
              Discover unforgettable experiences. From concerts and conferences to workshops and networking events - your next adventure starts here.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/5 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/10 hover:border-gold-accent/50 hover:bg-gold-accent/10 hover:shadow-lg hover:shadow-gold-accent/10 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:text-gold-accent transition-colors duration-300" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-gold-accent transition-all duration-300 flex items-center group text-lg"
                  >
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      className="group-hover:text-gold-accent"
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">Categories</h3>
            <ul className="space-y-4">
              {categories.map((category) => (
                <li key={category.label}>
                  <a 
                    href={category.href} 
                    className="text-gray-400 hover:text-gold-accent transition-all duration-300 flex items-center group text-lg"
                  >
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      className="group-hover:text-gold-accent"
                    >
                      {category.label}
                    </motion.span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">Contact Us</h3>
            <div className="space-y-5">
              <motion.div 
                className="flex items-center gap-4 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <MapPin className="w-5 h-5 text-dark-bg" />
                </div>
                <span className="text-gray-400 group-hover:text-gold-accent transition-colors duration-300 text-lg">
                  123 Event Street, City
                </span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-4 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Phone className="w-5 h-5 text-dark-bg" />
                </div>
                <span className="text-gray-400 group-hover:text-gold-accent transition-colors duration-300 text-lg">
                  +1 (555) 123-4567
                </span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-4 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Mail className="w-5 h-5 text-dark-bg" />
                </div>
                <span className="text-gray-400 group-hover:text-gold-accent transition-colors duration-300 text-lg">
                  hello@eventia.com
                </span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-4 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Calendar className="w-5 h-5 text-dark-bg" />
                </div>
                <span className="text-gray-400 group-hover:text-gold-accent transition-colors duration-300 text-lg">
                  24/7 Support
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="text-gray-400 text-lg">
            © {currentYear} <span className="text-gold-accent font-semibold">EVENTIA</span>. All rights reserved.
          </div>
          <div className="flex gap-8 text-lg">
            {legalLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ scale: 1.05, color: "#FBBF24" }}
                className="text-gray-400 hover:text-gold-accent transition-all duration-300"
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
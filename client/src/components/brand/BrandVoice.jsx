import { motion } from 'framer-motion';
import { Star, Users, Calendar, Sparkles } from 'lucide-react';

const BrandVoice = () => {
  const brandElements = {
    hero: {
      title: "Step into the Spotlight",
      subtitle: "Whether you're hosting a tech summit or a night under neon lights — Eventia connects experiences with audiences that matter.",
      cta: {
        primary: "Book Your Pass",
        secondary: "Host Now",
        tertiary: "Explore More"
      }
    },
    valueProps: [
      {
        icon: <Sparkles className="w-8 h-8" />,
        title: "Curated Experiences",
        description: "From intimate gatherings to grand spectacles, every event tells a story worth sharing."
      },
      {
        icon: <Users className="w-8 h-8" />,
        title: "Vibrant Community",
        description: "Connect with like-minded enthusiasts and build memories that last a lifetime."
      },
      {
        icon: <Calendar className="w-8 h-8" />,
        title: "Seamless Planning",
        description: "Your vision, our platform — creating unforgettable moments has never been easier."
      }
    ],
    testimonials: [
      {
        quote: "Eventia transformed our annual conference from a logistical challenge into a seamless experience. The platform's elegance matches the quality of our events.",
        author: "Sarah Chen",
        role: "Event Director, TechSummit 2024",
        rating: 5
      },
      {
        quote: "The moment we switched to Eventia, ticket sales increased by 40%. The premium feel resonates with our audience.",
        author: "Marcus Rodriguez",
        role: "Founder, Neon Nights Festival",
        rating: 5
      }
    ]
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-20">
      {/* Hero Section with Premium Copy */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-bold text-white mb-6"
          >
            {brandElements.hero.title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed"
          >
            {brandElements.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="px-8 py-4 bg-gold-accent text-dark-bg font-bold rounded-xl hover:shadow-gold-glow transition-all text-lg">
              {brandElements.hero.cta.primary}
            </button>
            <button className="px-8 py-4 border border-gold-accent text-gold-accent font-bold rounded-xl hover:bg-gold-accent/10 transition-all text-lg">
              {brandElements.hero.cta.secondary}
            </button>
            <button className="px-8 py-4 text-white font-bold rounded-xl hover:text-gold-accent transition-all text-lg">
              {brandElements.hero.cta.tertiary} →
            </button>
          </motion.div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-space-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandElements.valueProps.map((prop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-glass-dark rounded-3xl gold-border"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-gold-accent to-neon-cyan rounded-2xl flex items-center justify-center mx-auto mb-6 text-dark-bg">
                  {prop.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{prop.title}</h3>
                <p className="text-gray-300 leading-relaxed">{prop.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Trusted by Visionary Organizers</h2>
            <p className="text-xl text-gray-300">Join thousands of creators who trust Eventia to bring their visions to life</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {brandElements.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-glass-dark rounded-3xl p-8 neon-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-300 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-gold-accent text-sm">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-gold-accent to-neon-cyan rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold text-dark-bg mb-4">
              Ready to Create Unforgettable Moments?
            </h2>
            <p className="text-dark-bg text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join the platform where every event becomes an experience and every experience tells a story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-dark-bg text-white font-bold rounded-xl hover:shadow-lg transition-all text-lg">
                Start Your Journey
              </button>
              <button className="px-8 py-4 border-2 border-dark-bg text-dark-bg font-bold rounded-xl hover:bg-dark-bg/10 transition-all text-lg">
                Schedule a Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BrandVoice;
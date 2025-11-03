import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '../ui/Card';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Music Festival Organizer',
      content: 'EVENTIA transformed how we manage our festivals. The platform is intuitive and our attendees love the seamless ticketing experience.',
      avatar: '/api/placeholder/100/100',
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      role: 'Tech Conference Speaker',
      content: 'As a frequent speaker, I appreciate how EVENTIA makes event discovery and networking so effortless. The community is incredible!',
      avatar: '/api/placeholder/100/100',
    },
    {
      id: 3,
      name: 'Emily Watson',
      role: 'Art Exhibition Curator',
      content: 'The visual design and user experience are stunning. Our exhibition saw a 40% increase in attendance after switching to EVENTIA.',
      avatar: '/api/placeholder/100/100',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section ref={ref} className="py-20 bg-dark-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">
            Loved by Thousands
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Hear from event organizers and attendees who have transformed their experiences with EVENTIA.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={itemVariants}>
              <Card className="glass-bg hover:glass-bg-gold transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-gold-accent mb-4" />
                  <p className="text-gray-300 italic mb-6">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-neon-cyan rounded-full flex items-center justify-center">
                      <span className="text-dark-bg font-semibold text-sm">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
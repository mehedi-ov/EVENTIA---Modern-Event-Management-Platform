import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardFooter } from '../ui/Card';
import { Button } from '../ui/Button';
import { Calendar, MapPin, Users } from 'lucide-react';

const TrendingEvents = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const events = [
    {
      id: 1,
      title: 'Neon Dreams Festival',
      date: '2024-03-15',
      location: 'Downtown Arena',
      price: '$89',
      attendees: 2500,
      image: '/api/placeholder/400/250',
    },
    {
      id: 2,
      title: 'Tech Innovators Summit',
      date: '2024-03-20',
      location: 'Convention Center',
      price: '$149',
      attendees: 1200,
      image: '/api/placeholder/400/250',
    },
    {
      id: 3,
      title: 'Midnight Jazz Experience',
      date: '2024-03-18',
      location: 'Skyline Rooftop',
      price: '$65',
      attendees: 300,
      image: '/api/placeholder/400/250',
    },
    {
      id: 4,
      title: 'Digital Art Exhibition',
      date: '2024-03-22',
      location: 'Modern Art Museum',
      price: '$45',
      attendees: 800,
      image: '/api/placeholder/400/250',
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
            Trending Events
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the most popular events happening near you. From music festivals to tech conferences, find your next adventure.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {events.map((event) => (
            <motion.div key={event.id} variants={itemVariants}>
              <Card className="overflow-hidden hover:shadow-glow transition-all duration-300 group">
                <div className="relative h-48 bg-gradient-to-br from-gold-accent/20 to-neon-cyan/20 overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className="glass-bg-gold px-3 py-1 rounded-full text-sm font-semibold text-white">
                      {event.price}
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:gradient-text-gold transition-all duration-300">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-2 text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{event.attendees.toLocaleString()} attendees</span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="p-6 pt-0">
                  <Button variant="outline" className="w-full group-hover:bg-gold-accent group-hover:text-dark-bold transition-all duration-300">
                    Get Tickets
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button size="lg" className="bg-gradient-to-r from-gold-accent to-neon-cyan text-dark-bg font-semibold">
            View All Events
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default TrendingEvents;
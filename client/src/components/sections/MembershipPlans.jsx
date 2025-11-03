import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Check, Star, Crown, Sparkles } from 'lucide-react';

const MembershipPlans = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const plans = [
    {
      name: 'Basic',
      price: '$0',
      period: 'forever',
      icon: <Sparkles className="w-6 h-6" />,
      features: [
        'Access to public events',
        'Basic event discovery',
        'Email notifications',
        'Community access',
      ],
      cta: 'Get Started',
      variant: 'outline',
    },
    {
      name: 'Premium',
      price: '$9',
      period: 'per month',
      icon: <Crown className="w-6 h-6" />,
      popular: true,
      features: [
        'Everything in Basic',
        'Early access to tickets',
        'Premium event recommendations',
        'Exclusive member events',
        'Priority support',
        'No booking fees',
      ],
      cta: 'Go Premium',
      variant: 'default',
    },
    {
      name: 'Enterprise',
      price: '$29',
      period: 'per month',
      icon: <Star className="w-6 h-6" />,
      features: [
        'Everything in Premium',
        'Custom event hosting',
        'Advanced analytics',
        'Dedicated account manager',
        'White-label solutions',
        'API access',
      ],
      cta: 'Contact Sales',
      variant: 'outline',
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
    <section ref={ref} className="py-20 bg-space-gray">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">
            Membership Plans
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Choose the perfect plan for your event journey. From casual explorer to power host, we've got you covered.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-gold-accent to-neon-cyan text-dark-bg px-4 py-2 rounded-full text-sm font-semibold shadow-glow">
                    Most Popular
                  </span>
                </div>
              )}
              
              <Card className={`h-full transition-all duration-300 hover:shadow-glow ${
                plan.popular ? 'glass-bg-gold border-gold-accent/50 scale-105' : 'glass-bg'
              }`}>
                <CardHeader className="text-center pb-6">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full ${
                      plan.popular 
                        ? 'bg-gold-accent/20 text-gold-accent' 
                        : 'bg-neon-cyan/20 text-neon-cyan'
                    }`}>
                      {plan.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-gray-400">/{plan.period}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className={`p-1 rounded-full ${
                        plan.popular 
                          ? 'bg-gold-accent/20 text-gold-accent' 
                          : 'bg-neon-cyan/20 text-neon-cyan'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </CardContent>
                
                <CardFooter>
                  <Button 
                    variant={plan.variant} 
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MembershipPlans;
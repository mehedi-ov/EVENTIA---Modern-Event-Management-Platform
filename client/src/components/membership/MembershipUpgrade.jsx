import { motion } from 'framer-motion';
import { useMembershipStore } from '../../store/membershipStore';
import { useAuth } from '../../context/AuthContext';
import { Check, Crown, Star, Zap, Gem } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

const MembershipUpgrade = () => {
  const { membershipTiers, currentTier, upgradeMembership, upgradeLoading } = useMembershipStore();
  const { userProfile } = useAuth();
  const [selectedTier, setSelectedTier] = useState(null);

  const handleUpgrade = async (tier) => {
    try {
      const result = await upgradeMembership(tier);
      if (result.success) {
        toast.success(`Successfully upgraded to ${membershipTiers[tier].name} tier!`);
      }
    } catch (error) {
      toast.error('Upgrade failed. Please try again.');
    }
  };

  const getTierIcon = (tier) => {
    const icons = {
      free: <Zap className="w-6 h-6" />,
      bronze: <Star className="w-6 h-6" />,
      silver: <Gem className="w-6 h-6" />,
      gold: <Crown className="w-6 h-6" />
    };
    return icons[tier];
  };

  const getTierColor = (tier) => {
    const colors = {
      free: 'from-gray-500 to-gray-700',
      bronze: 'from-amber-600 to-amber-800',
      silver: 'from-gray-400 to-gray-600',
      gold: 'from-yellow-400 to-yellow-600'
    };
    return colors[tier];
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Upgrade Your Experience</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Unlock powerful features to grow your events and engage your audience like never before.
          </p>
        </motion.div>

        {/* Current Tier Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-glass-dark rounded-2xl border border-gold-accent/30">
            <div className="w-3 h-3 bg-gold-accent rounded-full animate-pulse"></div>
            <span className="text-white font-semibold">
              Current Plan: <span className="text-gold-accent">{membershipTiers[currentTier].name}</span>
            </span>
          </div>
        </motion.div>

        {/* Membership Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {Object.entries(membershipTiers).map(([tierKey, tier], index) => (
            <motion.div
              key={tierKey}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                tierKey === currentTier
                  ? 'bg-gradient-to-br from-gold-accent/20 to-neon-cyan/10 border-2 border-gold-accent'
                  : 'bg-glass-dark border border-white/10'
              }`}
            >
              {/* Popular Badge */}
              {tierKey === 'silver' && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier Header */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${getTierColor(tierKey)} flex items-center justify-center text-white`}>
                  {getTierIcon(tierKey)}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <div className="text-3xl font-bold text-gold-accent mb-1">
                  ${tier.price}<span className="text-lg text-gray-400">/month</span>
                </div>
                {tier.price === 0 && (
                  <div className="text-green-400 text-sm font-semibold">Free Forever</div>
                )}
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <button
                onClick={() => tierKey === currentTier ? null : handleUpgrade(tierKey)}
                disabled={tierKey === currentTier || upgradeLoading}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  tierKey === currentTier
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : tierKey === 'gold'
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-dark-bg hover:shadow-gold-glow'
                    : tierKey === 'silver'
                    ? 'bg-gradient-to-r from-gray-400 to-gray-600 text-white hover:shadow-lg'
                    : tierKey === 'bronze'
                    ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-white hover:shadow-lg'
                    : 'bg-gold-accent text-dark-bg hover:shadow-gold-glow'
                }`}
              >
                {upgradeLoading && selectedTier === tierKey ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : tierKey === currentTier ? (
                  'Current Plan'
                ) : tierKey === 'free' ? (
                  'Downgrade'
                ) : (
                  `Upgrade to ${tier.name}`
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-glass-dark rounded-3xl p-8 gold-border"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Compare All Features</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-6 text-gray-400 font-semibold">Features</th>
                  {Object.entries(membershipTiers).map(([tierKey, tier]) => (
                    <th key={tierKey} className="text-center py-4 px-6">
                      <div className="flex flex-col items-center">
                        <span className={`text-lg font-bold ${
                          tierKey === currentTier ? 'text-gold-accent' : 'text-white'
                        }`}>
                          {tier.name}
                        </span>
                        <span className="text-gray-400 text-sm">${tier.price}/mo</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Monthly Events', free: '3', bronze: '10', silver: 'Unlimited', gold: 'Unlimited' },
                  { feature: 'Max Attendees', free: '100', bronze: '500', silver: '2,000', gold: 'Unlimited' },
                  { feature: 'Analytics', free: 'Basic', bronze: 'Advanced', silver: 'Premium', gold: 'Enterprise' },
                  { feature: 'Support', free: 'Standard', bronze: 'Priority', silver: '24/7 Dedicated', gold: 'Personal Manager' },
                  { feature: 'Custom Branding', free: 'No', bronze: 'Basic', silver: 'Advanced', gold: 'White-label' },
                  { feature: 'API Access', free: 'No', bronze: 'No', silver: 'Yes', gold: 'Custom' },
                  { feature: 'Team Collaboration', free: 'No', bronze: 'No', silver: 'Yes', gold: 'Advanced' }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-4 px-6 text-gray-300 font-medium">{row.feature}</td>
                    <td className="py-4 px-6 text-center text-gray-400">{row.free}</td>
                    <td className="py-4 px-6 text-center text-amber-400">{row.bronze}</td>
                    <td className="py-4 px-6 text-center text-gray-300">{row.silver}</td>
                    <td className="py-4 px-6 text-center text-yellow-400">{row.gold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 bg-glass-dark rounded-3xl p-8 neon-border"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "Can I change my plan later?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
              },
              {
                question: "Is there a contract or long-term commitment?",
                answer: "No, all plans are month-to-month. Cancel anytime without any fees."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, PayPal, and bank transfers for enterprise plans."
              },
              {
                question: "Do you offer discounts for non-profits?",
                answer: "Yes, we offer special pricing for registered non-profit organizations. Contact our sales team."
              }
            ].map((faq, index) => (
              <div key={index} className="p-6 bg-dark-bg rounded-2xl">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MembershipUpgrade;
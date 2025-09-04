import React from 'react';
import { FaCheck, FaCrown, FaStar, FaMoon, FaSun, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    {
      name: 'Celestial Starter',
      price: '$29',
      period: 'per session',
      icon: <FaMoon className="w-8 h-8" />,
      description: 'Perfect for those beginning their astrological journey',
      features: [
        '15-minute personal consultation',
        'Basic birth chart analysis',
        '2 specific questions answered',
        'Chat support',
        'Basic compatibility reading',
        'Daily horoscope access'
      ],
      color: 'from-secondary-600 via-secondary-700 to-secondary-800',
      recommended: false,
      buttonText: 'Start Your Journey'
    },
    {
      name: 'Mystic Voyager',
      price: '$79',
      period: 'per month',
      icon: <FaSun className="w-8 h-8" />,
      description: 'Our most popular plan for serious seekers',
      features: [
        '45-minute video consultation',
        'Detailed birth chart analysis',
        'Unlimited questions',
        '24/7 priority chat support',
        'Full compatibility analysis',
        'Monthly forecast report',
        'Career path guidance',
        'Personalized crystal recommendations'
      ],
      color: 'from-primary-600 via-primary-700 to-primary-800',
      recommended: true,
      buttonText: 'Embrace Your Path'
    },
    {
      name: 'Divine Oracle',
      price: '$99',
      period: 'per quarter',
      icon: <FaCrown className="w-8 h-8" />,
      description: 'Complete astrological mastery and guidance',
      features: [
        '90-minute premium consultation',
        'Advanced birth chart analysis',
        'Unlimited video calls',
        'Personal astrologer assigned',
        'Relationship compatibility',
        'Quarterly in-depth forecast',
        'Business timing insights',
        'Life path manifestation guide',
        'Custom ritual recommendations',
        'Emergency readings available'
      ],
      color: 'from-accent-400 via-accent-500 to-accent-600',
      recommended: false,
      buttonText: 'Transform Your Life'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-secondary-900 to-secondary-800 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-400/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-400/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            Choose Your Celestial Path
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Select the perfect plan to guide you through your astrological journey
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className={`relative ${plan.recommended ? 'lg:-mt-8' : ''}`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-accent-400 text-secondary-900 text-sm font-bold px-4 py-1 rounded-full shadow-lg flex items-center gap-2">
                    <FaStar className="text-yellow-300" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`relative h-full bg-gradient-to-br ${plan.color} p-8 rounded-2xl backdrop-blur-md border border-white/10 shadow-xl`}>
                {/* Card Content */}
                <div className="absolute top-6 right-6">
                  <div className={`p-3 rounded-xl bg-white/10 backdrop-blur-sm text-${plan.recommended ? 'accent' : 'gray'}-400`}>
                    {plan.icon}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-300 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex-shrink-0">
                        <FaCheck className="text-accent-400" />
                      </div>
                      <span className="text-gray-200">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                    plan.recommended
                      ? 'bg-accent-400 hover:bg-accent-300 text-secondary-900'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  } backdrop-blur-sm shadow-lg hover:shadow-xl`}
                >
                  {plan.buttonText}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <FaHeart className="text-accent-400" />
            <span className="text-gray-300">30-day satisfaction guarantee with full refund policy</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
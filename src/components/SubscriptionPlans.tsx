import { motion } from 'framer-motion';
import { CheckIcon, StarIcon } from '@heroicons/react/24/solid';

const plans = [
  {
    name: 'Basic',
    price: '$9.99',
    period: '/month',
    description: 'Perfect for casual readers',
    features: [
      'Access to 10,000+ books',
      'Basic search and filters',
      'Mobile app access',
      'Offline reading (5 books)',
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: '$19.99',
    period: '/month',
    description: 'For avid book lovers',
    features: [
      'Access to 50,000+ books',
      'Advanced search and AI recommendations',
      'Unlimited offline reading',
      'Premium author content',
      'Early access to new releases',
      'Book club access',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$29.99',
    period: '/month',
    description: 'The ultimate reading experience',
    features: [
      'Access to entire library (100,000+ books)',
      'AI-powered personal reading assistant',
      'Exclusive author interviews',
      'First-edition digital copies',
      'Personal reading analytics',
      'Priority customer support',
    ],
    popular: false,
  },
];

const SubscriptionPlans = () => {
  return (
    <div className="py-20 bg-gradient-to-br from-gray-900 to-gray-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title text-center"
          >
            Choose Your Reading Plan
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Unlock unlimited access to the world's largest digital library
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 shadow-premium border-2 transition-all duration-500 ${
                plan.popular 
                  ? 'border-purple-500 ring-4 ring-purple-500/20 shadow-glow' 
                  : 'border-gray-800 hover:border-purple-400/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="gradient-primary text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-1 shadow-glow">
                    <StarIcon className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2 font-serif">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.1) + (featureIndex * 0.05) }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <CheckIcon className="h-3 w-3 text-green-400" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
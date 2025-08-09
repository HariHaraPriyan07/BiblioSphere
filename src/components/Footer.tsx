import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline';
import BiblioSphereLogo from './BiblioSphereLogo';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is BiblioSphere?",
    answer: "BiblioSphere is a premium digital library platform that gives you access to millions of books across all genres. Think of it as Netflix for books - unlimited reading with a beautiful, intuitive interface designed for book lovers."
  },
  {
    question: "How much does BiblioSphere cost?",
    answer: "We offer three subscription plans: Basic ($9.99/month) with access to 10,000+ books, Pro ($19.99/month) with 50,000+ books and AI recommendations, and Premium ($29.99/month) with our complete library of 100,000+ books plus exclusive content."
  },
  {
    question: "Can I read books offline?",
    answer: "Yes! All our subscription plans include offline reading capabilities. Basic plan allows up to 5 books offline, while Pro and Premium plans offer unlimited offline downloads. Perfect for reading during flights or commutes."
  },
  {
    question: "How do I cancel my subscription?",
    answer: "You can cancel your subscription anytime from your account settings. Simply go to 'Subscription' in your profile menu and click 'Cancel Subscription'. You'll continue to have access until the end of your current billing period."
  },
  {
    question: "What devices can I use to read?",
    answer: "BiblioSphere works on all your devices - smartphones, tablets, laptops, and desktop computers. We have dedicated apps for iOS and Android, plus our web reader works perfectly in any modern browser. Your reading progress syncs across all devices."
  },
  {
    question: "Do you have audiobooks?",
    answer: "Yes! Our Pro and Premium plans include access to thousands of professionally narrated audiobooks. You can seamlessly switch between reading and listening, and our AI will remember where you left off in either format."
  }
];

const Footer = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <footer className="bg-gray-950 border-t border-gray-800/30 mt-20">
      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white mb-12 text-center font-serif"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800/30 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/30"
            >
              <motion.button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-700/20 transition-colors duration-300"
                whileHover={{ backgroundColor: 'rgba(55, 65, 81, 0.2)' }}
              >
                <span className="text-lg font-medium text-white pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openItems.includes(index) ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  {openItems.includes(index) ? (
                    <MinusIcon className="h-6 w-6 text-gray-400" />
                  ) : (
                    <PlusIcon className="h-6 w-6 text-gray-400" />
                  )}
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openItems.includes(index) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2">
                      <p className="text-gray-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-800/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <BiblioSphereLogo size="md" />
              <div>
                <h3 className="text-xl font-bold gradient-text font-serif">
                  BiblioSphere
                </h3>
                <p className="text-sm text-gray-400">Your Virtual Library</p>
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
              <a href="#" className="hover:text-white transition-colors">Help Center</a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-500">
              © 2025 BiblioSphere. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
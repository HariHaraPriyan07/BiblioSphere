import { motion, AnimatePresence } from 'framer-motion';
import { PlayIcon, PlusIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { useState, useEffect } from 'react';
import { BookData } from '../services/googleBooksApi';

interface HeroSectionProps {
  featuredBooks: BookData[];
}

const HeroSection = ({ featuredBooks }: HeroSectionProps) => {
  const [currentBookIndex, setCurrentBookIndex] = useState(0);

  // Auto-rotate carousel every 6 seconds
  useEffect(() => {
    if (featuredBooks.length === 0) return;

    const interval = setInterval(() => {
      setCurrentBookIndex((prevIndex) => 
        (prevIndex + 1) % featuredBooks.length
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [featuredBooks.length]);

  // Manual navigation functions
  const prevSlide = () => {
    setCurrentBookIndex((prevIndex) => 
      prevIndex === 0 ? featuredBooks.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentBookIndex((prevIndex) => 
      (prevIndex + 1) % featuredBooks.length
    );
  };

  if (featuredBooks.length === 0) {
    return (
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden bg-gradient-to-r from-purple-900 to-pink-900">
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl text-center mx-auto"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Welcome to BiblioSphere
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Discover your next favorite book from millions of titles
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  const featuredBook = featuredBooks[currentBookIndex];

  return (
    <div className="relative h-[80vh] min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBookIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat contrast-105 saturate-110"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.3)), url(${featuredBook.image})`
          }}
        />
      </AnimatePresence>
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        {/* Manual Navigation - Left Arrow */}
        {featuredBooks.length > 1 && (
          <motion.button
            onClick={prevSlide}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            whileTap={{ scale: 0.9 }}
            className="scroll-indicator left-6 z-20 p-4"
          >
            <ChevronLeftIcon className="w-8 h-8" />
          </motion.button>
        )}

        {/* Manual Navigation - Right Arrow */}
        {featuredBooks.length > 1 && (
          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            whileTap={{ scale: 0.9 }}
            className="scroll-indicator right-6 z-20 p-4"
          >
            <ChevronRightIcon className="w-8 h-8" />
          </motion.button>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBookIndex}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <motion.h1 
                className="hero-title text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {featuredBook.title}
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-200 mb-4 font-serif"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                by {featuredBook.author}
              </motion.p>
              
              <motion.p 
                className="text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {featuredBook.description && featuredBook.description.length > 200 
                  ? featuredBook.description.substring(0, 200) + '...' 
                  : featuredBook.description || 'Discover this amazing book and dive into a world of imagination.'}
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                {featuredBook.previewLink ? (
                  <motion.a
                    href={featuredBook.previewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex items-center gap-3 text-lg"
                  >
                    <PlayIcon className="h-6 w-6" />
                    Read Now
                  </motion.a>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex items-center gap-3 text-lg opacity-50 cursor-not-allowed"
                    disabled
                  >
                    <PlayIcon className="h-6 w-6" />
                    Read Now
                  </motion.button>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary flex items-center gap-3 text-lg"
                >
                  <PlusIcon className="h-6 w-6" />
                  Add to Library
                </motion.button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Enhanced Progress Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
            {featuredBooks.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentBookIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                className={`relative overflow-hidden rounded-full transition-all duration-500 ${
                  index === currentBookIndex 
                    ? 'w-12 h-3 bg-white shadow-glow' 
                    : 'w-3 h-3 bg-white/50 hover:bg-white/70'
                }`}
              >
                {index === currentBookIndex && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 6, ease: 'linear' }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
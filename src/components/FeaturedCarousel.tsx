import { motion, AnimatePresence } from 'framer-motion';
import { PlayIcon, PlusIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { useState, useEffect } from 'react';
import { BookData } from '../services/googleBooksApi';

interface FeaturedCarouselProps {
  featuredBooks: BookData[];
}

const FeaturedCarousel = ({ featuredBooks }: FeaturedCarouselProps) => {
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
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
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
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.4)), url(${featuredBook.image})`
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
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeftIcon className="text-white w-6 h-6 md:w-8 md:h-8" />
          </motion.button>
        )}

        {/* Manual Navigation - Right Arrow */}
        {featuredBooks.length > 1 && (
          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRightIcon className="text-white w-6 h-6 md:w-8 md:h-8" />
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
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {featuredBook.title}
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-200 mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                by {featuredBook.author}
              </motion.p>
              
              <motion.p 
                className="text-lg text-gray-300 mb-8 leading-relaxed"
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
                    className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
                  >
                    <PlayIcon className="h-6 w-6" />
                    Read Now
                  </motion.a>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors opacity-50 cursor-not-allowed"
                    disabled
                  >
                    <PlayIcon className="h-6 w-6" />
                    Read Now
                  </motion.button>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 px-8 py-4 bg-gray-700/80 text-white rounded-lg font-semibold text-lg hover:bg-gray-600/80 transition-colors backdrop-blur-sm"
                >
                  <PlusIcon className="h-6 w-6" />
                  Add to Library
                </motion.button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {featuredBooks.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentBookIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentBookIndex 
                    ? 'bg-white shadow-lg' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCarousel;
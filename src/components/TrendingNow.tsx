import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { useState, useRef, useEffect } from 'react';
import { BookData, fetchTrendingBooks } from '../services/googleBooksApi';
import LoadingSpinner from './LoadingSpinner';

interface TrendingNowProps {
  onBookClick?: (book: BookData) => void;
}

const TrendingNow = ({ onBookClick }: TrendingNowProps) => {
  const [trendingBooks, setTrendingBooks] = useState<BookData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load trending books on component mount
  useEffect(() => {
    const loadTrendingBooks = async () => {
      setLoading(true);
      try {
        const books = await fetchTrendingBooks(10);
        setTrendingBooks(books);
      } catch (error) {
        console.error('Error loading trending books:', error);
        setTrendingBooks([]);
      } finally {
        setLoading(false);
      }
    };

    loadTrendingBooks();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    
    const scrollAmount = 400;
    const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'right' ? scrollAmount : -scrollAmount);
    
    scrollRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth'
    });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  if (loading) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-900 via-gray-950 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-12 font-serif"
          >
            Trending Now
          </motion.h2>
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (trendingBooks.length === 0) {
    return null;
  }

  return (
    <div className="py-20 bg-gradient-to-br from-gray-900 via-gray-950 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-serif">
            Trending Now
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
        </motion.div>

        {/* Trending Books Carousel */}
        <div className="relative group">
          {/* Left Arrow */}
          {showLeftArrow && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 p-4 rounded-full text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 shadow-premium"
            >
              <ChevronLeftIcon className="h-8 w-8" />
            </motion.button>
          )}

          {/* Right Arrow */}
          {showRightArrow && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 p-4 rounded-full text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 shadow-premium"
            >
              <ChevronRightIcon className="h-8 w-8" />
            </motion.button>
          )}

          {/* Books Container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto scrollbar-hide momentum-scroll pb-4 pl-20"
          >
            {trendingBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.05 }}
                onClick={() => onBookClick?.(book)}
                className="group relative netflix-card min-w-[320px] cursor-pointer"
              >
                {/* Ranking Badge - Positioned to the left */}
                <div className="absolute -left-16 top-8 z-30 w-16 h-16 flex items-center justify-center">
                  <div 
                    className="text-6xl md:text-7xl font-black text-white select-none leading-none"
                    style={{
                      WebkitTextStroke: '2px #000000',
                      textShadow: `
                        2px 2px 0px #000000,
                        -2px -2px 0px #000000,
                        2px -2px 0px #000000,
                        -2px 2px 0px #000000,
                        0px 0px 15px rgba(0,0,0,0.9),
                        0px 0px 30px rgba(0,0,0,0.7)
                      `,
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontWeight: '900'
                    }}
                  >
                    {index + 1}
                  </div>
                </div>

                {/* Book Cover */}
                <div className="aspect-[3/4] overflow-hidden rounded-xl">
                  <motion.img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover contrast-105 saturate-110 transition-transform duration-700 group-hover:scale-110"
                    whileHover={{ scale: 1.1 }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400';
                    }}
                  />
                  
                  {/* Enhanced Hover Overlay */}
                  <div className="hover-overlay">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400 text-lg">★</span>
                          <span className="text-white text-sm font-bold">{book.rating}</span>
                        </div>
                        <span className="px-3 py-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-200 text-xs rounded-full backdrop-blur-sm border border-purple-400/20">
                          #{index + 1} Trending
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="book-title text-white line-clamp-2 text-lg font-bold">
                          {book.title}
                        </h3>
                        <p className="book-author text-sm font-medium text-gray-200">
                          by {book.author}
                        </p>
                        <span className="inline-block px-3 py-1 bg-purple-500/30 text-purple-300 text-xs rounded-full backdrop-blur-sm">
                          {book.category}
                        </span>
                        
                        {book.description && (
                          <p className="text-gray-300 text-xs line-clamp-3 mt-2 leading-relaxed">
                            {book.description.replace(/<[^>]*>/g, '').substring(0, 150)}...
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Info Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-xs font-medium">Trending</span>
                    </div>
                    <div className="text-white text-xs">
                      #{index + 1}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trending Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800/50 backdrop-blur-sm rounded-full border border-gray-700/30">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-gray-300 text-sm">
              Updated daily based on reader engagement
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TrendingNow;
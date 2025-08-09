import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { useState, useRef } from 'react';
import { BookData } from '../services/googleBooksApi';

interface TopTrendingBooksProps {
  onBookClick?: (book: BookData) => void;
}

// Mock trending books data
const trendingBooks: BookData[] = [
  {
    id: '1',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    category: 'Fiction',
    description: 'A captivating novel about a reclusive Hollywood icon who finally decides to tell her story.',
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    category: 'Self Help',
    description: 'An easy & proven way to build good habits & break bad ones.',
  },
  {
    id: '3',
    title: 'The Thursday Murder Club',
    author: 'Richard Osman',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    category: 'Mystery',
    description: 'Four unlikely friends meet weekly to investigate cold cases.',
  },
  {
    id: '4',
    title: 'Dune',
    author: 'Frank Herbert',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    category: 'Science Fiction',
    description: 'A stunning blend of adventure and mysticism, environmentalism and politics.',
  },
  {
    id: '5',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    category: 'Fiction',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever.',
  },
  {
    id: '6',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    category: 'Science Fiction',
    description: 'A lone astronaut must save the earth from disaster in this incredible new science-based thriller.',
  },
  {
    id: '7',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    category: 'Thriller',
    description: 'A woman refuses to speak after allegedly murdering her husband.',
  },
  {
    id: '8',
    title: 'Educated',
    author: 'Tara Westover',
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    category: 'Biography',
    description: 'A memoir about a young girl who, kept out of school, leaves her survivalist family.',
  },
];

const TopTrendingBooks = ({ onBookClick }: TopTrendingBooksProps) => {
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="relative group mb-12">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="section-title px-4 sm:px-6 lg:px-8 mb-8"
      >
        Top Trending Books
      </motion.h2>
      
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('left')}
            className="scroll-indicator left-4 z-10"
          >
            <ChevronLeftIcon className="h-6 w-6" />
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
            className="scroll-indicator right-4 z-10"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </motion.button>
        )}

        {/* Books Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide momentum-scroll px-4 sm:px-6 lg:px-8 pb-4"
        >
          {trendingBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => onBookClick?.(book)}
              className="group relative netflix-card min-w-[200px] cursor-pointer"
            >
              {/* Ranking Badge */}
              <div className="absolute -left-4 top-4 z-20">
                <div className="relative">
                  {/* Large Number */}
                  <div className="text-6xl font-black text-white drop-shadow-2xl" style={{
                    WebkitTextStroke: '3px #000',
                    textShadow: '4px 4px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000'
                  }}>
                    {index + 1}
                  </div>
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
                
                {/* Hover Overlay */}
                <div className="hover-overlay">
                  <div className="space-y-2">
                    <h3 className="book-title text-white line-clamp-2 text-sm font-bold">
                      {book.title}
                    </h3>
                    <p className="book-author text-xs">{book.author}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-xs">★</span>
                        <span className="text-white text-xs font-medium">{book.rating}</span>
                      </div>
                      <span className="px-2 py-1 bg-purple-500/30 text-purple-300 text-xs rounded-full backdrop-blur-sm">
                        #{index + 1}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopTrendingBooks;
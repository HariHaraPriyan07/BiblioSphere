import { motion } from 'framer-motion';
import { HeartIcon, StarIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { useAuth } from '../hooks/useAuth';
import { BookData } from '../services/googleBooksApi';

interface BookCardProps {
  book: BookData;
  index: number;
  onClick?: () => void;
}

const BookCard = ({ book, index, onClick }: BookCardProps) => {
  const { user, toggleFavorite, isAuthenticated } = useAuth();
  const isFavorited = user?.favorites?.includes(parseInt(book.id)) || false;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      // Could trigger auth modal here
      return;
    }
    toggleFavorite(parseInt(book.id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -12, scale: 1.05 }}
      onClick={onClick}
      className="group netflix-card tilt-card min-w-[280px] cursor-pointer"
    >
      {/* Book Image */}
      <div className="aspect-[3/4] overflow-hidden">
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
            {/* Rating */}
            <div className="flex items-center justify-between">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <StarIcon 
                    key={i} 
                    className={`rating-star ${i < Math.floor(book.rating) ? 'text-amber-400' : 'text-gray-600'}`} 
                  />
                ))}
                <span className="ml-2 text-sm font-medium text-white">{book.rating.toFixed(1)}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleFavoriteClick}
                className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                  isFavorited 
                    ? 'bg-red-500/30 text-red-400 shadow-glow-pink' 
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {isFavorited ? (
                  <HeartIconSolid className="h-5 w-5" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
              </motion.button>
            </div>
            
            {/* Book Info */}
            <div className="space-y-2">
              <h3 className="book-title text-white line-clamp-2">{book.title}</h3>
              <p className="book-author">{book.author}</p>
              <span className="inline-block px-3 py-1 bg-purple-500/30 text-purple-300 text-xs rounded-full backdrop-blur-sm">
                {book.category}
              </span>
              
              {/* Mini Description */}
              {book.description && (
                <p className="text-gray-300 text-xs line-clamp-2 mt-2">
                  {book.description.replace(/<[^>]*>/g, '').substring(0, 100)}...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookCard;
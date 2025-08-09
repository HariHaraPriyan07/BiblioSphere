import { motion } from 'framer-motion';
import BookCard from './BookCard';
import { BookData } from '../services/googleBooksApi';

interface BookGridProps {
  books: BookData[];
  title?: string;
  onBookClick?: (book: BookData) => void;
}

const BookGrid = ({ books, title, onBookClick }: BookGridProps) => {
  if (books.length === 0) {
    return (
      <div className="text-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gray-500 dark:text-gray-400"
        >
          <p className="text-xl font-medium mb-2">No books found</p>
          <p>Try adjusting your search or filter criteria</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-8">
      {title && (
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-8 px-4 sm:px-6 lg:px-8"
        >
          {title}
        </motion.h2>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 sm:px-6 lg:px-8">
        {books.map((book, index) => (
          <BookCard 
            key={book.id} 
            book={book} 
            index={index} 
            onClick={() => onBookClick?.(book)}
          />
        ))}
      </div>
    </div>
  );
};

export default BookGrid;
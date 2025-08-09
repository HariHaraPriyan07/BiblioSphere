import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon, HeartIcon, StarIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { BookData } from '../services/googleBooksApi';

interface BookModalProps {
  book: BookData | null;
  isOpen: boolean;
  onClose: () => void;
}

const BookModal = ({ book, isOpen, onClose }: BookModalProps) => {
  const { user, toggleFavorite, isAuthenticated } = useAuth();
  
  if (!book) return null;
  
  const isFavorited = user?.favorites?.includes(parseInt(book.id)) || false;

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      return;
    }
    toggleFavorite(parseInt(book.id));
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-xl transition-all">
                <div className="relative">
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>

                  <div className="flex flex-col md:flex-row">
                    {/* Book Image */}
                    <div className="md:w-1/3 p-6">
                      <motion.img
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        src={book.image}
                        alt={book.title}
                        className="w-full max-w-sm mx-auto rounded-lg shadow-lg object-cover contrast-105 saturate-110"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400';
                        }}
                      />
                    </div>

                    {/* Book Details */}
                    <div className="md:w-2/3 p-6">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                              {book.title}
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                              by {book.author}
                            </p>
                          </div>
                          
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleFavoriteClick}
                            className={`p-3 rounded-full transition-colors ${
                              isFavorited 
                                ? 'bg-red-100 dark:bg-red-900/30 text-red-500' 
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-red-500'
                            }`}
                          >
                            {isFavorited ? (
                              <HeartIconSolid className="h-6 w-6" />
                            ) : (
                              <HeartIcon className="h-6 w-6" />
                            )}
                          </motion.button>
                        </div>

                        {/* Rating and Category */}
                        <div className="flex items-center gap-4 mb-6">
                          <div className="flex items-center gap-1">
                            <StarIcon className="h-5 w-5 text-yellow-400 fill-current" />
                            <span className="font-medium text-gray-900 dark:text-white">
                              {book.rating.toFixed(1)}
                            </span>
                          </div>
                          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                            {book.category}
                          </span>
                          {book.publishYear && (
                            <span className="text-gray-500 dark:text-gray-400">
                              {book.publishYear}
                            </span>
                          )}
                        </div>

                        {/* Additional Info */}
                        {(book.pageCount || book.language) && (
                          <div className="flex items-center gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
                            {book.pageCount && (
                              <span>{book.pageCount} pages</span>
                            )}
                            {book.language && (
                              <span>Language: {book.language.toUpperCase()}</span>
                            )}
                          </div>
                        )}

                        {/* Description */}
                        <div className="mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                            Description
                          </h3>
                          <div 
                            className="text-gray-700 dark:text-gray-300 leading-relaxed max-h-48 overflow-y-auto"
                            dangerouslySetInnerHTML={{ 
                              __html: book.description.length > 500 
                                ? book.description.substring(0, 500) + '...' 
                                : book.description 
                            }}
                          />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          {book.previewLink ? (
                            <motion.a
                              href={book.previewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="flex-1 py-3 px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all text-center"
                            >
                              Read Now
                            </motion.a>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="flex-1 py-3 px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all opacity-50 cursor-not-allowed"
                              disabled
                            >
                              Read Now
                            </motion.button>
                          )}
                          
                          {book.webReaderLink ? (
                            <motion.a
                              href={book.webReaderLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                              Preview
                            </motion.a>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors opacity-50 cursor-not-allowed"
                              disabled
                            >
                              Preview
                            </motion.button>
                          )}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default BookModal;
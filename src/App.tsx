import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BookRow from './components/BookRow';
import BookGrid from './components/BookGrid';
import CategoryFilter from './components/CategoryFilter';
import Chatbot from './components/Chatbot';
import BookModal from './components/BookModal';
import LoadingSpinner from './components/LoadingSpinner';
import SubscriptionPlans from './components/SubscriptionPlans';
import TopTrendingBooks from './components/TopTrendingBooks';
import TrendingNow from './components/TrendingNow';
import Footer from './components/Footer';
import { AuthProvider } from './hooks/useAuth.tsx';
import { ThemeProvider } from './hooks/useTheme.tsx';
import { BookData, fetchBooksByCategories, searchBooks, fetchFeaturedBooks } from './services/googleBooksApi';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'rows' | 'grid'>('rows');
  const [booksByCategory, setBooksByCategory] = useState<Record<string, BookData[]>>({});
  const [searchResults, setSearchResults] = useState<BookData[]>([]);
  const [featuredBooks, setFeaturedBooks] = useState<BookData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [continueReading] = useState<BookData[]>([]);
  const [recommendations] = useState<BookData[]>([]);

  // Load books on component mount
  useEffect(() => {
    const loadBooks = async () => {
      setLoading(true);
      try {
        const books = await fetchBooksByCategories();
        const featured = await fetchFeaturedBooks(10);
        setBooksByCategory(books);
        setFeaturedBooks(featured);
      } catch (error) {
        console.error('Error loading books:', error);
        setBooksByCategory({});
        setFeaturedBooks([]);
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  // Handle search
  useEffect(() => {
    const performSearch = async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }

      setSearchLoading(true);
      try {
        const results = await searchBooks(searchQuery, 20);
        setSearchResults(results);
      } catch (error) {
        console.error('Error searching books:', error);
        setSearchResults([]);
      } finally {
        setSearchLoading(false);
      }
    };

    const debounceTimer = setTimeout(performSearch, 500);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const categories = ['All', ...Object.keys(booksByCategory)];

  const handleBookClick = (book: BookData) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const filteredBooks = useMemo(() => {
    if (searchQuery) {
      return searchResults;
    }

    if (selectedCategory === 'All') {
      return Object.values(booksByCategory).flat();
    }

    return booksByCategory[selectedCategory] || [];
  }, [searchQuery, searchResults, selectedCategory, booksByCategory]);

  const displayBooksByCategory = useMemo(() => {
    if (searchQuery) {
      return { 'Search Results': searchResults };
    }

    return booksByCategory;
  }, [searchQuery, searchResults, booksByCategory]);

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white theme-transition">
          <Header onSearch={setSearchQuery} />
          
          <main>
            {/* Hero Section - only show when no search */}
            {!searchQuery && (
              <HeroSection featuredBooks={featuredBooks} />
            )}

            {/* Category Filter */}
            <div className="sticky top-16 z-40 bg-gray-50/90 dark:bg-gray-950/90 backdrop-blur-xl border-b border-gray-200/30 dark:border-gray-800/30 py-4">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    categories={categories}
                  />
                  
                  <div className="flex items-center gap-3 ml-auto">
                    <button
                      onClick={() => setViewMode('rows')}
                      className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                        viewMode === 'rows'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-glow'
                          : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/70 hover:text-white'
                      }`}
                    >
                      Rows
                    </button>
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                        viewMode === 'grid'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-glow'
                          : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/70 hover:text-white'
                      }`}
                    >
                      Grid
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            {loading ? (
              <LoadingSpinner />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
              >
                {searchLoading && searchQuery && (
                  <div className="py-4">
                    <LoadingSpinner />
                  </div>
                )}
                
                {/* Continue Reading Section */}
                {!searchQuery && continueReading.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <BookRow
                      title="Continue Reading"
                      books={continueReading}
                      onBookClick={handleBookClick}
                    />
                  </motion.div>
                )}

                {viewMode === 'rows' ? (
                  <div className="py-8 space-y-12">
                    {Object.entries(displayBooksByCategory).map(([categoryName, categoryBooks]) => (
                      <motion.div
                        key={categoryName}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      >
                        <BookRow
                          title={categoryName}
                          books={categoryBooks}
                          onBookClick={handleBookClick}
                        />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <BookGrid
                    books={filteredBooks}
                    title={
                      searchQuery 
                        ? `Search Results for "${searchQuery}"` 
                        : selectedCategory !== 'All' 
                          ? selectedCategory 
                          : 'All Books'
                    }
                    onBookClick={handleBookClick}
                  />
                )}

                {/* Recommendations Section */}
                {!searchQuery && recommendations.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <BookRow
                      title="Because You Liked Fiction"
                      books={recommendations}
                      onBookClick={handleBookClick}
                    />
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Subscription Plans - only show when no search */}
            {!searchQuery && (
              <>
                <TrendingNow onBookClick={handleBookClick} />
              <SubscriptionPlans />
              </>
            )}
          </main>

          <Footer />

          {/* Book Modal */}
          <BookModal
            book={selectedBook}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />

          <Chatbot />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
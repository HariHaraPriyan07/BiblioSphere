// Google Books API Integration with TypeScript
// Secure, cached, rate-limited implementation

const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

// Simple in-memory cache with expiration
interface CacheEntry {
  data: any;
  timestamp: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Rate limiting
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1000; // 1000ms between requests

// Utility functions
const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

const getCachedData = (key: string): any | null => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  cache.delete(key); // Clean up expired entries
  return null;
};

const setCachedData = (key: string, data: any): void => {
  cache.set(key, { data, timestamp: Date.now() });
};

const makeRateLimitedRequest = async (url: string): Promise<Response> => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await delay(MIN_REQUEST_INTERVAL - timeSinceLastRequest);
  }
  
  lastRequestTime = Date.now();
  
  // Retry logic with exponential backoff
  let retries = 3;
  let retryDelay = 1000; // Start with 1 second
  
  while (retries > 0) {
    try {
      const response = await fetch(url);
      
      if (response.status === 429) {
        // Rate limited, wait longer before retry
        retries--;
        if (retries > 0) {
          console.warn(`Rate limited, retrying in ${retryDelay}ms...`);
          await delay(retryDelay);
          retryDelay *= 2; // Exponential backoff
          continue;
        }
        throw new Error('Rate limit exceeded after retries');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response;
    } catch (error) {
      retries--;
      if (retries > 0) {
        console.warn(`Network error, retrying in ${retryDelay}ms...`, error);
        await delay(retryDelay);
        retryDelay *= 2;
        continue;
      }
      throw error;
    }
  }
  
  throw new Error('Max retries exceeded');
};

// TypeScript interfaces
export interface GoogleBook {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    categories?: string[];
    averageRating?: number;
    ratingsCount?: number;
    imageLinks?: {
      extraLarge?: string;
      large?: string;
      medium?: string;
      small?: string;
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publishedDate?: string;
    pageCount?: number;
    language?: string;
    previewLink?: string;
  };
  accessInfo?: {
    webReaderLink?: string;
    accessViewStatus?: string;
  };
}

export interface BookData {
  id: string;
  title: string;
  author: string;
  image: string;
  rating: number;
  category: string;
  description: string;
  publishYear?: number;
  pageCount?: number;
  language?: string;
  previewLink?: string;
  webReaderLink?: string;
}

// Helper function to get highest resolution image
export const getHighestResolutionImage = (imageLinks?: GoogleBook['volumeInfo']['imageLinks']): string => {
  const fallbackImage = 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400';
  
  if (!imageLinks) {
    return fallbackImage;
  }

  // Priority order: extraLarge > large > medium > small > thumbnail > smallThumbnail
  const imageUrl = imageLinks.extraLarge ||
                   imageLinks.large ||
                   imageLinks.medium ||
                   imageLinks.small ||
                   imageLinks.thumbnail ||
                   imageLinks.smallThumbnail;

  if (!imageUrl) {
    return fallbackImage;
  }

  // Convert HTTP to HTTPS for security
  let secureUrl = imageUrl.replace('http:', 'https:');

  // Enhance resolution by replacing zoom=1 with zoom=2 if present
  if (secureUrl.includes('zoom=1')) {
    secureUrl = secureUrl.replace('zoom=1', 'zoom=2');
  }

  return secureUrl;
};

// Transform Google Book to clean BookData format
export const transformGoogleBook = (googleBook: GoogleBook): BookData => {
  const { volumeInfo } = googleBook;
  
  return {
    id: googleBook.id,
    title: volumeInfo.title || 'Unknown Title',
    author: volumeInfo.authors?.join(', ') || 'Unknown Author',
    image: getHighestResolutionImage(volumeInfo.imageLinks),
    rating: volumeInfo.averageRating || (Math.random() * 2 + 3.5), // Fallback: 3.5-5.5
    category: volumeInfo.categories?.[0] || 'General',
    description: volumeInfo.description || 'No description available.',
    publishYear: volumeInfo.publishedDate ? new Date(volumeInfo.publishedDate).getFullYear() : undefined,
    pageCount: volumeInfo.pageCount,
    language: volumeInfo.language,
    previewLink: volumeInfo.previewLink,
    webReaderLink: googleBook.accessInfo?.webReaderLink
  };
};

// Predefined categories for fetchBooksByCategories
const CATEGORIES = [
  'fiction',
  'science fiction',
  'romance',
  'mystery',
  'fantasy',
  'biography',
  'history',
  'self help',
  'business',
  'health'
];

// API Functions

export const fetchBooksByCategory = async (category: string, maxResults: number = 20): Promise<BookData[]> => {
  if (!API_KEY) {
    console.error('Google Books API key not found. Please check your .env file.');
    return [];
  }

  const cacheKey = `category-${category}-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const url = `${BASE_URL}?q=subject:${encodeURIComponent(category)}&key=${API_KEY}&maxResults=${maxResults}&orderBy=relevance`;
    const response = await makeRateLimitedRequest(url);
    const data = await response.json();
    
    if (!data.items) {
      return [];
    }
    
    const books = data.items.map(transformGoogleBook);
    setCachedData(cacheKey, books);
    
    return books;
  } catch (error) {
    console.error(`Error fetching books for category ${category}:`, error);
    return [];
  }
};

export const searchBooks = async (query: string, maxResults: number = 20): Promise<BookData[]> => {
  if (!API_KEY) {
    console.error('Google Books API key not found. Please check your .env file.');
    return [];
  }

  const cacheKey = `search-${query}-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(query)}&key=${API_KEY}&maxResults=${maxResults}`;
    const response = await makeRateLimitedRequest(url);
    const data = await response.json();
    
    if (!data.items) {
      return [];
    }
    
    const books = data.items.map(transformGoogleBook);
    setCachedData(cacheKey, books);
    
    return books;
  } catch (error) {
    console.error('Error searching books:', error);
    return [];
  }
};

export const fetchPopularBooks = async (maxResults: number = 40): Promise<BookData[]> => {
  if (!API_KEY) {
    console.error('Google Books API key not found. Please check your .env file.');
    return [];
  }

  const cacheKey = `popular-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const url = `${BASE_URL}?q=bestseller&key=${API_KEY}&maxResults=${maxResults}&orderBy=relevance`;
    const response = await makeRateLimitedRequest(url);
    const data = await response.json();
    
    if (!data.items) {
      return [];
    }
    
    const books = data.items.map(transformGoogleBook);
    setCachedData(cacheKey, books);
    
    return books;
  } catch (error) {
    console.error('Error fetching popular books:', error);
    return [];
  }
};

export const fetchBooksByCategories = async (): Promise<Record<string, BookData[]>> => {
  if (!API_KEY) {
    console.error('Google Books API key not found. Please check your .env file.');
    return {};
  }

  const cacheKey = 'all-categories';
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  const booksByCategory: Record<string, BookData[]> = {};
  
  // Process categories sequentially to avoid rate limiting
  for (const category of CATEGORIES) {
    try {
      const books = await fetchBooksByCategory(category, 8);
      if (books.length > 0) {
        const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
        booksByCategory[categoryName] = books;
      }
      // Delay between category requests
      await delay(1500);
    } catch (error) {
      console.error(`Failed to fetch books for category ${category}:`, error);
      // Continue with other categories even if one fails
    }
  }
  
  setCachedData(cacheKey, booksByCategory);
  return booksByCategory;
};

export const fetchFeaturedBooks = async (maxResults: number = 10): Promise<BookData[]> => {
  if (!API_KEY) {
    console.error('Google Books API key not found. Please check your .env file.');
    return [];
  }

  const cacheKey = `featured-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const url = `${BASE_URL}?q=subject:fiction&key=${API_KEY}&maxResults=${Math.min(maxResults, 10)}&orderBy=relevance`;
    const response = await makeRateLimitedRequest(url);
    const data = await response.json();
    
    if (!data.items) {
      return [];
    }
    
    const books = data.items.map(transformGoogleBook);
    setCachedData(cacheKey, books);
    
    return books;
  } catch (error) {
    console.error('Error fetching featured books:', error);
    return [];
  }
};

export const fetchTrendingBooks = async (maxResults: number = 10): Promise<BookData[]> => {
  if (!API_KEY) {
    console.error('Google Books API key not found. Please check your .env file.');
    return [];
  }

  const cacheKey = `trending-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    // Multiple queries to get diverse trending content
    const queries = [
      'bestseller+2024',
      'popular+fiction',
      'trending+books',
      'new+york+times+bestseller',
      'goodreads+choice+awards'
    ];
    
    const allBooks: BookData[] = [];
    
    for (const query of queries) {
      try {
        const url = `${BASE_URL}?q=${encodeURIComponent(query)}&key=${API_KEY}&maxResults=4&orderBy=relevance`;
        const response = await makeRateLimitedRequest(url);
        const data = await response.json();
        
        if (data.items) {
          const books = data.items.map(transformGoogleBook);
          allBooks.push(...books);
        }
        
        // Delay between queries
        await delay(1000);
      } catch (error) {
        console.warn(`Failed to fetch books for query ${query}:`, error);
        continue;
      }
    }
    
    // Remove duplicates and limit to maxResults
    const uniqueBooks = allBooks.filter((book, index, self) => 
      index === self.findIndex(b => b.id === book.id)
    ).slice(0, maxResults);
    
    setCachedData(cacheKey, uniqueBooks);
    return uniqueBooks;
  } catch (error) {
    console.error('Error fetching trending books:', error);
    return [];
  }
};

// Export categories for external use
export { CATEGORIES };
const API_KEY = 'AIzaSyAFMbKr-sOOxRLKf-Kx4--Ct0f1CcdYbs0';
const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Rate limiting
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 500; // 500ms between requests to avoid rate limits

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getCachedData = (key: string) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key: string, data: any) => {
  cache.set(key, { data, timestamp: Date.now() });
};

const makeRateLimitedRequest = async (url: string) => {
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

const getHighestResolutionImage = (imageLinks?: GoogleBook['volumeInfo']['imageLinks']): string => {
  if (!imageLinks) {
    return 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400';
  }

  // Priority order: extraLarge > large > medium > small > thumbnail
  const imageUrl = imageLinks.extraLarge ||
                   imageLinks.large ||
                   imageLinks.medium ||
                   imageLinks.small ||
                   imageLinks.thumbnail;

  if (!imageUrl) {
    return 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400';
  }

  // Convert HTTP to HTTPS for security
  let adjustedUrl = imageUrl.replace('http:', 'https:');

  // Enhance resolution by replacing zoom=1 with zoom=2 if present
  if (adjustedUrl.includes('zoom=1')) {
    adjustedUrl = adjustedUrl.replace('zoom=1', 'zoom=2');
  }

  return adjustedUrl;
};

export const transformGoogleBook = (googleBook: GoogleBook): BookData => {
  const { volumeInfo } = googleBook;
  
  return {
    id: googleBook.id,
    title: volumeInfo.title || 'Unknown Title',
    author: volumeInfo.authors?.join(', ') || 'Unknown Author',
    image: getHighestResolutionImage(volumeInfo.imageLinks),
    rating: volumeInfo.averageRating || Math.floor(Math.random() * 2) + 3.5, // Fallback rating
    category: volumeInfo.categories?.[0] || 'General',
    description: volumeInfo.description || 'No description available.',
    publishYear: volumeInfo.publishedDate ? new Date(volumeInfo.publishedDate).getFullYear() : undefined,
    pageCount: volumeInfo.pageCount,
    language: volumeInfo.language,
    previewLink: volumeInfo.previewLink,
    webReaderLink: googleBook.accessInfo?.webReaderLink
  };
};

export const fetchBooksByCategory = async (category: string, maxResults: number = 20): Promise<BookData[]> => {
  const cacheKey = `category-${category}-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await makeRateLimitedRequest(
      `${BASE_URL}?q=subject:${encodeURIComponent(category)}&key=${API_KEY}&maxResults=${maxResults}&orderBy=relevance`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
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
  const cacheKey = `search-${query}-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await makeRateLimitedRequest(
      `${BASE_URL}?q=${encodeURIComponent(query)}&key=${API_KEY}&maxResults=${maxResults}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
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
  const cacheKey = `popular-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await makeRateLimitedRequest(
      `${BASE_URL}?q=bestseller&key=${API_KEY}&maxResults=${maxResults}&orderBy=relevance`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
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
  const cacheKey = 'all-categories';
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  const booksByCategory: Record<string, BookData[]> = {};
  
  // Process categories sequentially to avoid rate limiting
  for (const category of CATEGORIES) {
    try {
      const books = await fetchBooksByCategory(category, 8); // Further reduced to 8
      if (books.length > 0) {
        booksByCategory[category.charAt(0).toUpperCase() + category.slice(1)] = books;
      }
      // Small delay between category requests
      await delay(800); // Increased delay between categories
    } catch (error) {
      console.error(`Failed to fetch books for category ${category}:`, error);
      // Continue with other categories even if one fails
    }
  }
  
  setCachedData(cacheKey, booksByCategory);
  return booksByCategory;
};

export const fetchFeaturedBooks = async (maxResults: number = 10): Promise<BookData[]> => {
  const cacheKey = `featured-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await makeRateLimitedRequest(
      `${BASE_URL}?q=subject:fiction&key=${API_KEY}&maxResults=${Math.min(maxResults, 6)}&orderBy=relevance`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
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
  const cacheKey = `trending-${maxResults}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    // Fetch popular/trending books using bestseller and popular queries
    const queries = [
      'bestseller+2024',
      'popular+fiction',
      'trending+books',
      'new+york+times+bestseller'
    ];
    
    const allBooks: BookData[] = [];
    
    for (const query of queries) {
      try {
        const response = await makeRateLimitedRequest(
          `${BASE_URL}?q=${encodeURIComponent(query)}&key=${API_KEY}&maxResults=3&orderBy=relevance`
        );
        
        if (response.ok) {
          const data = await response.json();
          if (data.items) {
            const books = data.items.map(transformGoogleBook);
            allBooks.push(...books);
          }
        }
        
        // Small delay between queries
        await delay(600);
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

export { CATEGORIES };
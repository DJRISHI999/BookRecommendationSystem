import axios from 'axios';
import * as cheerio from 'cheerio';

interface BookCoverResult {
  title: string;
  author: string;
  coverUrl: string | null;
  source: string;
}

// Simple in-memory cache for book covers
const coverCache = new Map<string, string | null>();
const metadataCache = new Map<string, any>();

// Rate limiting: delay between requests
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 300; // 300ms between requests

async function throttledRequest(fn: () => Promise<any>) {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await delay(MIN_REQUEST_INTERVAL - timeSinceLastRequest);
  }

  lastRequestTime = Date.now();
  return fn();
}

function getCacheKey(title: string, author: string): string {
  return `${title.toLowerCase().trim()}|${author.toLowerCase().trim()}`;
}

// Fetch from Google Books API
export async function getBookCoverFromGoogleBooks(title: string, author: string): Promise<string | null> {
  try {
    const cacheKey = getCacheKey(title, author);

    if (coverCache.has(cacheKey)) {
      return coverCache.get(cacheKey) || null;
    }

    if (title.includes('*') || title.includes('#') || title.length > 150 || title.length < 3) {
      coverCache.set(cacheKey, null);
      return null;
    }

    const query = encodeURIComponent(`${title} ${author}`);
    const apiUrl = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=1`;

    const result = await throttledRequest(async () => {
      const response = await axios.get(apiUrl, {
        timeout: 3000,
      });
      return response.data;
    });

    if (result.items && result.items.length > 0) {
      const book = result.items[0];
      const imageUrl = book.volumeInfo?.imageLinks?.thumbnail ||
                      book.volumeInfo?.imageLinks?.smallThumbnail;

      if (imageUrl) {
        const largerUrl = imageUrl.replace('zoom=1', 'zoom=2');
        coverCache.set(cacheKey, largerUrl);
        return largerUrl;
      }
    }

    coverCache.set(cacheKey, null);
    return null;
  } catch (error) {
    const cacheKey = getCacheKey(title, author);
    coverCache.set(cacheKey, null);
    return null;
  }
}

// Fetch from Open Library API
export async function getBookCoverFromOpenLibrary(title: string, author: string): Promise<string | null> {
  try {
    const cacheKey = getCacheKey(title, author);

    if (coverCache.has(cacheKey)) {
      const cached = coverCache.get(cacheKey);
      if (cached) return cached;
    }

    if (title.includes('*') || title.includes('#') || title.length > 150 || title.length < 3) {
      return null;
    }

    const query = encodeURIComponent(title);
    const authorQuery = encodeURIComponent(author);
    const apiUrl = `https://openlibrary.org/search.json?title=${query}&author=${authorQuery}&limit=1`;

    const result = await throttledRequest(async () => {
      const response = await axios.get(apiUrl, {
        timeout: 3000,
      });
      return response.data;
    });

    if (result.docs && result.docs.length > 0) {
      const book = result.docs[0];
      const coverId = book.cover_id;

      if (coverId) {
        const url = `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
        coverCache.set(cacheKey, url);
        return url;
      }

      if (book.isbn && book.isbn.length > 0) {
        const url = `https://covers.openlibrary.org/b/isbn/${book.isbn[0]}-M.jpg`;
        coverCache.set(cacheKey, url);
        return url;
      }
    }

    coverCache.set(cacheKey, null);
    return null;
  } catch (error) {
    const cacheKey = getCacheKey(title, author);
    coverCache.set(cacheKey, null);
    return null;
  }
}

// Fetch from Amazon India using web scraping with user-agent
export async function getBookCoverFromAmazon(title: string, author: string): Promise<string | null> {
  try {
    const cacheKey = getCacheKey(title, author);

    if (coverCache.has(cacheKey)) {
      const cached = coverCache.get(cacheKey);
      if (cached) return cached;
    }

    if (title.includes('*') || title.includes('#') || title.length > 150 || title.length < 3) {
      return null;
    }

    const query = encodeURIComponent(`${title} ${author}`);
    const amazonUrl = `https://www.amazon.in/s?k=${query}`;

    const result = await throttledRequest(async () => {
      const response = await axios.get(amazonUrl, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });
      return response.data;
    });

    const $ = cheerio.load(result);
    
    // Find the first book image
    const bookImage = $('img[src*="images-na.ssl-images-amazon.com"]').first();
    if (bookImage && bookImage.attr('src')) {
      let imageUrl = bookImage.attr('src') || '';
      
      // Clean up the Amazon image URL
      imageUrl = imageUrl.replace(/\._[A-Z]+.*\.jpg/, '.jpg');
      
      if (imageUrl && imageUrl.includes('amazon')) {
        coverCache.set(cacheKey, imageUrl);
        return imageUrl;
      }
    }

    coverCache.set(cacheKey, null);
    return null;
  } catch (error) {
    const cacheKey = getCacheKey(title, author);
    coverCache.set(cacheKey, null);
    return null;
  }
}

// Fetch from Flipkart using web scraping
export async function getBookCoverFromFlipkart(title: string, author: string): Promise<string | null> {
  try {
    const cacheKey = getCacheKey(title, author);

    if (coverCache.has(cacheKey)) {
      const cached = coverCache.get(cacheKey);
      if (cached) return cached;
    }

    if (title.includes('*') || title.includes('#') || title.length > 150 || title.length < 3) {
      return null;
    }

    const query = encodeURIComponent(`${title} ${author}`);
    const flipkartUrl = `https://www.flipkart.com/search?q=${query}`;

    const result = await throttledRequest(async () => {
      const response = await axios.get(flipkartUrl, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });
      return response.data;
    });

    const $ = cheerio.load(result);
    
    // Find book image in Flipkart search results
    const bookImage = $('img').filter((i, el) => {
      const src = $(el).attr('src') || '';
      return src.includes('flipkart') && (src.includes('book') || src.includes('image'));
    }).first();

    if (bookImage && bookImage.attr('src')) {
      const imageUrl = bookImage.attr('src') || '';
      
      if (imageUrl && imageUrl.length > 0) {
        coverCache.set(cacheKey, imageUrl);
        return imageUrl;
      }
    }

    coverCache.set(cacheKey, null);
    return null;
  } catch (error) {
    const cacheKey = getCacheKey(title, author);
    coverCache.set(cacheKey, null);
    return null;
  }
}

export async function getBookCover(title: string, author: string): Promise<string | null> {
  // Skip malformed inputs
  if (!title || !author || title.includes('*') || title.includes('#')) {
    return null;
  }

  // Try multiple sources in order
  const sources = [
    () => getBookCoverFromGoogleBooks(title, author),
    () => getBookCoverFromAmazon(title, author),
    () => getBookCoverFromFlipkart(title, author),
    () => getBookCoverFromOpenLibrary(title, author),
  ];

  for (const source of sources) {
    try {
      const coverUrl = await source();
      if (coverUrl) {
        return coverUrl;
      }
    } catch (error) {
      // Continue to next source
      continue;
    }
  }

  return null;
}

// Sequential processing to respect rate limits
export async function getMultipleBookCovers(
  books: Array<{ title: string; author: string }>
): Promise<Array<{ title: string; author: string; coverUrl: string | null }>> {
  const results: Array<{ title: string; author: string; coverUrl: string | null }> = [];

  for (const book of books) {
    const coverUrl = await getBookCover(book.title, book.author);
    results.push({
      ...book,
      coverUrl,
    });
  }

  return results;
}

// Get book metadata from Open Library
export async function getBookMetadata(title: string, author: string) {
  try {
    if (!title || !author || title.includes('*') || title.includes('#')) {
      return null;
    }

    const cacheKey = getCacheKey(title, author);

    if (metadataCache.has(cacheKey)) {
      return metadataCache.get(cacheKey);
    }

    const query = encodeURIComponent(title);
    const authorQuery = encodeURIComponent(author);
    const apiUrl = `https://openlibrary.org/search.json?title=${query}&author=${authorQuery}&limit=1`;

    const result = await throttledRequest(async () => {
      const response = await axios.get(apiUrl, {
        timeout: 3000,
      });
      return response.data;
    });

    if (result.docs && result.docs.length > 0) {
      const book = result.docs[0];
      const metadata = {
        rating: book.ratings_average || null,
        publicationYear: book.first_publish_year ? String(book.first_publish_year) : null,
        pageCount: book.edition_count || null,
        language: book.language ? book.language[0] : null,
      };

      metadataCache.set(cacheKey, metadata);
      return metadata;
    }

    metadataCache.set(cacheKey, null);
    return null;
  } catch (error) {
    const cacheKey = getCacheKey(title, author);
    metadataCache.set(cacheKey, null);
    return null;
  }
}

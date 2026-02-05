import natural from 'natural';

export interface Book {
  title: string;
  author: string;
  description: string;
  genre: string[];
  coverUrl?: string;
  rating?: number;
  publicationYear?: string;
}

// Initialize NLP tools
const tokenizer = new natural.WordTokenizer();
const classifier = new natural.BayesClassifier();

// Pre-train the classifier with genre keywords
function initializeClassifier() {
  const genreKeywords: { [key: string]: string[] } = {
    sci_fi: ['sci-fi', 'science fiction', 'space', 'future', 'technology', 'dystopian', 'futuristic'],
    fantasy: ['fantasy', 'magic', 'wizard', 'dragon', 'mystical', 'adventure', 'quest'],
    mystery: ['mystery', 'detective', 'crime', 'thriller', 'suspense', 'murder', 'investigation'],
    romance: ['romance', 'love', 'relationship', 'heartfelt', 'passion', 'emotional', 'couple'],
    horror: ['horror', 'scary', 'terror', 'dark', 'supernatural', 'haunted', 'chilling'],
    historical: ['historical', 'history', 'period', 'war', 'past', 'generation', 'era'],
    literary: ['literary', 'classic', 'philosophical', 'deep', 'meaningful', 'intellectual'],
    adventure: ['adventure', 'journey', 'explore', 'dangerous', 'thrill', 'expedition']
  };

  Object.entries(genreKeywords).forEach(([genre, keywords]) => {
    keywords.forEach(keyword => {
      classifier.addDocument(keyword, genre);
    });
  });

  classifier.train();
}

// Initialize the classifier on module load
try {
  initializeClassifier();
} catch (error) {
  console.warn('Classifier initialization warning:', error);
}

export function extractGenresFromText(text: string): string[] {
  const lowerText = text.toLowerCase();
  const tokens = tokenizer.tokenize(lowerText);
  const genres = new Set<string>();

  tokens.forEach(token => {
    try {
      const classification = classifier.classify(token);
      if (classification) {
        genres.add(classification.replace('_', ' '));
      }
    } catch (error) {
      // Skip if classification fails
    }
  });

  return Array.from(genres).length > 0 ? Array.from(genres) : ['General Fiction'];
}

export function extractBookInfo(text: string): Partial<Book>[] {
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  const books: Partial<Book>[] = [];
  const processedTitles = new Set<string>();

  for (const line of lines) {
    const trimmed = line.trim();

    // Skip lines that don't look like book entries
    if (trimmed.length < 10 || !trimmed.includes('|')) {
      continue;
    }

    // Split by pipe separator
    const parts = trimmed.split('|').map(p => p.trim());

    if (parts.length >= 3) {
      const title = parts[0]
        .replace(/^\d+[\.\)]\s*/, '')
        .replace(/\*\*/g, '')
        .trim();
      const author = parts[1]
        .replace(/\*\*/g, '')
        .trim();
      const description = parts[2]
        .replace(/\*\*/g, '')
        .trim();

      // Validate data
      if (
        title &&
        author &&
        description &&
        title.length > 2 &&
        author.length > 2 &&
        description.length > 5 &&
        !title.includes('*') &&
        !author.includes('*')
      ) {
        const titleLower = title.toLowerCase();

        // Avoid duplicates
        if (!processedTitles.has(titleLower)) {
          processedTitles.add(titleLower);

          const genres = extractGenresFromText(`${title} ${author} ${description}`);

          books.push({
            title: title.substring(0, 150),
            author: author.substring(0, 100),
            description: description.substring(0, 250),
            genre: genres,
          });
        }
      }
    }
  }

  return books;
}

export function calculateRelevanceScore(book: Partial<Book>, userPreferences: string): number {
  const userTokens = tokenizer.tokenize(userPreferences.toLowerCase());
  const bookText = `${book.title} ${book.author} ${book.description} ${book.genre?.join(' ')}`.toLowerCase();
  const bookTokens = tokenizer.tokenize(bookText);

  let matchCount = 0;
  userTokens.forEach(userToken => {
    if (bookTokens.includes(userToken) && userToken.length > 2) {
      matchCount++;
    }
  });

  return userTokens.length > 0 ? (matchCount / userTokens.length) * 100 : 0;
}

export function rankBooks(books: Partial<Book>[], userPreferences: string): Partial<Book>[] {
  return books
    .map(book => ({
      ...book,
      relevanceScore: calculateRelevanceScore(book, userPreferences),
    }))
    .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0))
    .slice(0, 8) // Return top 8
    .map(({ relevanceScore, ...book }) => book);
}

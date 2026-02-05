import { NextRequest, NextResponse } from 'next/server';
import { getBookRecommendations } from '@/lib/gemini';
import { extractBookInfo, rankBooks } from '@/lib/nlpProcessor';
import { getMultipleBookCovers, getBookMetadata } from '@/lib/bookScraper';

export async function POST(request: NextRequest) {
  try {
    const { preferences } = await request.json();

    if (!preferences || !preferences.trim()) {
      return NextResponse.json(
        { error: 'Preferences are required' },
        { status: 400 }
      );
    }

    // Get recommendations from Gemini
    const recommendationsText = await getBookRecommendations(preferences);

    // Extract book info using NLP
    let books = extractBookInfo(recommendationsText);

    // Rank books based on user preferences
    books = rankBooks(books, preferences);

    // Fetch book covers and metadata
    const booksWithCovers = await getMultipleBookCovers(
      books.map(b => ({ title: b.title || '', author: b.author || '' }))
    );

    // Combine with NLP results and fetch metadata
    const enrichedBooks = await Promise.all(
      booksWithCovers.map(async (book, index) => {
        const metadata = await getBookMetadata(book.title, book.author);
        return {
          ...books[index],
          ...book,
          ...metadata,
        };
      })
    );

    return NextResponse.json({
      recommendations: recommendationsText,
      books: enrichedBooks,
      count: enrichedBooks.length,
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}

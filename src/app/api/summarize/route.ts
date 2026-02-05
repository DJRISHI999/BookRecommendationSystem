import { NextRequest, NextResponse } from 'next/server';
import { getBookSummary } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const { bookTitle, author } = await request.json();

    if (!bookTitle || !author) {
      return NextResponse.json(
        { error: 'Book title and author are required' },
        { status: 400 }
      );
    }

    const summary = await getBookSummary(bookTitle, author);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to get summary' },
      { status: 500 }
    );
  }
}

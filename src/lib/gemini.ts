import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error('NEXT_PUBLIC_GEMINI_API_KEY environment variable is not set');
}

const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

export async function getBookRecommendations(userPreferences: string): Promise<string> {
  const prompt = `Recommend 5 books based on these preferences: "${userPreferences}"

Format EXACTLY like this for each book (one per line):
Title|Author|Brief description

Example:
The Song of Achilles|Madeline Miller|A retelling of the Trojan War through the eyes of Patroclus

Do NOT add numbers, asterisks, or "by". Just use the pipe separator.`;

  const result = await model.generateContent(prompt);
  const response = result.response;
  return response.text();
}

export async function getBookSummary(bookTitle: string, author: string): Promise<string> {
  const prompt = `Provide a comprehensive summary of the book "${bookTitle}" by ${author}. Include the main plot, characters, and key themes.`;

  const result = await model.generateContent(prompt);
  const response = result.response;
  return response.text();
}

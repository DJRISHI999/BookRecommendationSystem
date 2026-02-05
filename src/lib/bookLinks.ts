export function getAmazonLink(title: string, author: string): string {
  const query = encodeURIComponent(`${title} ${author}`);
  return `https://www.amazon.in/s?k=${query}`;
}

export function getFlipkartLink(title: string, author: string): string {
  const query = encodeURIComponent(`${title} ${author}`);
  return `https://www.flipkart.com/search?q=${query}`;
}

export function getBooksGoogleLink(title: string, author: string): string {
  const query = encodeURIComponent(`${title} ${author}`);
  return `https://books.google.com/books?q=${query}`;
}

export function getOpenLibraryLink(title: string, author: string): string {
  const query = encodeURIComponent(`${title} ${author}`);
  return `https://openlibrary.org/search?q=${query}`;
}

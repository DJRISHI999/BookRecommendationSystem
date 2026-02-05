'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Star, Calendar, User, ExternalLink, ShoppingCart } from 'lucide-react';
import { getAmazonLink, getFlipkartLink } from '@/lib/bookLinks';

interface Book {
  title: string;
  author: string;
  description: string;
  genre?: string[];
  coverUrl?: string | null;
  rating?: number;
  publicationYear?: string;
  pageCount?: number;
}

export default function BookRecommender() {
  const [preferences, setPreferences] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!preferences.trim()) {
      setError('Please enter your preferences');
      return;
    }

    setLoading(true);
    setError('');
    setRecommendations('');
    setBooks([]);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ preferences }),
      });

      if (!response.ok) {
        throw new Error('Failed to get recommendations');
      }

      const data = await response.json();
      setRecommendations(data.recommendations);
      setBooks(data.books || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <form onSubmit={handleGetRecommendations} className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label htmlFor="preferences" className="block text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-400" />
            Tell us your reading preferences
          </label>
          <textarea
            id="preferences"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="E.g., I love sci-fi novels, fantasy adventures, mystery thrillers..."
            className="w-full px-4 py-3 border border-slate-600 rounded-lg bg-slate-700/50 text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-32 transition-all hover:border-slate-500"
          />
        </motion.div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:shadow-purple-500/50"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
              />
              Getting recommendations...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              Get Book Recommendations
            </span>
          )}
        </motion.button>
      </form>

      {error && (
        <motion.div 
          className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.div>
      )}

      {/* Books Grid */}
      {books && books.length > 0 && (
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-400" />
            Recommended Books ({books.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)' }}
                className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-xl overflow-hidden border border-slate-700/50 transition-all hover:border-blue-500/50 group flex flex-col h-full"
              >
                {/* Cover Image */}
                <div className="relative h-64 bg-slate-700 overflow-hidden cursor-pointer">
                  {book.coverUrl ? (
                    <motion.img
                      src={book.coverUrl}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onClick={() => window.open(getAmazonLink(book.title, book.author), '_blank')}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150"%3E%3Crect fill="%234B5563" width="100" height="150"/%3E%3Ctext x="50" y="75" font-size="12" text-anchor="middle" fill="%23fff" dy=".3em"%3ENo Cover%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 cursor-pointer"
                      onClick={() => window.open(getAmazonLink(book.title, book.author), '_blank')}
                    >
                      <BookOpen className="w-16 h-16 text-white opacity-50" />
                    </div>
                  )}
                  {/* Buy Button on Hover */}
                  <motion.div 
                    className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="text-center">
                      <ShoppingCart className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white font-semibold text-sm">Click to buy</p>
                    </div>
                  </motion.div>
                </div>

                {/* Book Details */}
                <div className="p-4 space-y-3 flex-1 flex flex-col">
                  <div>
                    <h4 className="text-lg font-bold text-slate-100 line-clamp-2 group-hover:text-blue-400 transition-colors">
                      {book.title}
                    </h4>
                    <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                      <User className="w-4 h-4" />
                      {book.author}
                    </p>
                  </div>

                  {/* Genres */}
                  {book.genre && book.genre.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {book.genre.slice(0, 3).map((g, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                    {book.description}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center gap-4 text-sm text-slate-400 pt-2 border-t border-slate-700/50">
                    {book.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{book.rating.toFixed(1)}</span>
                      </div>
                    )}
                    {book.publicationYear && (
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <span>{book.publicationYear}</span>
                      </div>
                    )}
                  </div>

                  {/* Buy Buttons */}
                  <div className="flex gap-2 mt-auto pt-3">
                    <motion.a
                      href={getAmazonLink(book.title, book.author)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Amazon
                    </motion.a>
                    <motion.a
                      href={getFlipkartLink(book.title, book.author)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Flipkart
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Raw Recommendations (fallback) */}
      {recommendations && books.length === 0 && (
        <motion.div 
          className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-slate-600/50 rounded-lg p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-400" />
            Recommended Books
          </h3>
          <div className="!text-slate-100 prose-headings:text-blue-300 prose-strong:text-blue-300">
            <ReactMarkdown>{recommendations}</ReactMarkdown>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

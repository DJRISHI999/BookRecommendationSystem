'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { BookMarked, FileText } from 'lucide-react';

export default function BookSummarizer() {
  const [bookTitle, setBookTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetSummary = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!bookTitle.trim() || !author.trim()) {
      setError('Please enter both book title and author');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bookTitle, author }),
      });

      if (!response.ok) {
        throw new Error('Failed to get summary');
      }

      const data = await response.json();
      setSummary(data.summary);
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
      <form onSubmit={handleGetSummary} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label htmlFor="title" className="block text-lg font-semibold text-slate-200 mb-2 flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-blue-400" />
              Book Title
            </label>
            <input
              type="text"
              id="title"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="E.g., The Great Gatsby"
              className="w-full px-4 py-3 border border-slate-600 rounded-lg bg-slate-700/50 text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-slate-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <label htmlFor="author" className="block text-lg font-semibold text-slate-200 mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              Author
            </label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="E.g., F. Scott Fitzgerald"
              className="w-full px-4 py-3 border border-slate-600 rounded-lg bg-slate-700/50 text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-slate-500"
            />
          </motion.div>
        </div>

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
              Getting summary...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <FileText className="w-4 h-4" />
              Get Book Summary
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

      {summary && (
        <motion.div 
          className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-slate-600/50 rounded-lg p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2">
            <BookMarked className="w-6 h-6 text-blue-400" />
            {bookTitle} by {author}
          </h3>
          <div className="!text-slate-100 prose-headings:text-blue-300 prose-strong:text-blue-300">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

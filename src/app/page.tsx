'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BookRecommender from '@/components/BookRecommender';
import BookSummarizer from '@/components/BookSummarizer';
import { Spotlight } from '@/components/Spotlight';
import { TextGenerateEffect } from '@/components/TextGenerateEffect';
import { GlowingStars } from '@/components/GlowingStars';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'recommend' | 'summarize'>('recommend');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 relative overflow-hidden">
      {/* Spotlight Effect */}
      {mounted && <Spotlight className="top-0 left-1/4" fill="blue" />}
      {mounted && <Spotlight className="top-1/2 right-0" fill="purple" />}
      
      {/* Glowing Stars Background */}
      {mounted && <GlowingStars className="top-0 left-0" />}

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16 relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-6xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <TextGenerateEffect 
              words="📚 Book Recommendations" 
              className="inline-block"
            />
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-xl md:text-2xl text-slate-300 mb-2">
              Discover Your Next Favorite Book
            </p>
            <p className="text-slate-400 flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="inline-block"
              >
                ✨
              </motion.span>
              Powered by AI
              <motion.span
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="inline-block"
              >
                ✨
              </motion.span>
            </p>
          </motion.div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 mb-12 justify-center relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.button
            onClick={() => setActiveTab('recommend')}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 overflow-hidden group ${
              activeTab === 'recommend'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <motion.span
                animate={{ y: activeTab === 'recommend' ? -2 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ✨
              </motion.span>
              Get Recommendations
            </span>
            {activeTab === 'recommend' && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl"
                layoutId="activeTab"
                transition={{ duration: 0.3 }}
                style={{ zIndex: -1 }}
              />
            )}
          </motion.button>

          <motion.button
            onClick={() => setActiveTab('summarize')}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 overflow-hidden group ${
              activeTab === 'summarize'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <motion.span
                animate={{ rotate: activeTab === 'summarize' ? 360 : 0 }}
                transition={{ duration: 0.5 }}
              >
                📖
              </motion.span>
              Book Summary
            </span>
            {activeTab === 'summarize' && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl"
                layoutId="activeTab"
                transition={{ duration: 0.3 }}
                style={{ zIndex: -1 }}
              />
            )}
          </motion.button>
        </motion.div>

        {/* Content Card */}
        <motion.div 
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-slate-700/50 shadow-2xl relative z-20 overflow-hidden group"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ boxShadow: '0 0 40px rgba(168, 85, 247, 0.3)' }}
        >
          {/* Animated Border Glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background:
                'radial-gradient(600px at 0% 0%, rgba(168, 85, 247, 0.1), transparent)',
            }}
            animate={{
              background: [
                'radial-gradient(600px at 0% 0%, rgba(168, 85, 247, 0.1), transparent)',
                'radial-gradient(600px at 100% 100%, rgba(59, 130, 246, 0.1), transparent)',
                'radial-gradient(600px at 0% 0%, rgba(168, 85, 247, 0.1), transparent)',
              ],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          {/* Content */}
          <div className="relative z-10">
            {activeTab === 'recommend' && <BookRecommender />}
            {activeTab === 'summarize' && <BookSummarizer />}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}

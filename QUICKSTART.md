# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Add Your Gemini API Key

Open `.env.local` and replace the placeholder with your actual API key:

```
NEXT_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

### Step 2: Start the Development Server

```bash
pnpm dev
```

### Step 3: Open in Browser

Visit: http://localhost:3000

---

## 📚 Features

### Book Recommendations Tab
- Enter your reading preferences
- Get 5 personalized book recommendations from Gemini AI
- Instant, AI-powered suggestions

### Book Summary Tab
- Enter a book title and author
- Get a detailed summary of the book
- Understand plot, characters, and themes

---

## 📁 Project Files

- **`.env.local`** - Your API keys (never commit this!)
- **`src/app/page.tsx`** - Main page with tab navigation
- **`src/components/BookRecommender.tsx`** - Recommendation form
- **`src/components/BookSummarizer.tsx`** - Summary form
- **`src/lib/gemini.ts`** - Gemini API integration
- **`src/app/api/recommend/route.ts`** - Recommendation API endpoint
- **`src/app/api/summarize/route.ts`** - Summary API endpoint

---

## 🛠️ Useful Commands

```bash
# Development server with hot reload
pnpm dev

# Production build
pnpm build

# Run production build
pnpm start

# Run linter
pnpm lint

# Format with prettier (if added)
pnpm format
```

---

## 🐛 Troubleshooting

**Error: "API key not found"**
- Check that `.env.local` exists in the project root
- Verify the key is correct in `.env.local`
- Restart the dev server

**Error: "Module not found"**
- Run `pnpm install` to install all dependencies

**Slow responses**
- Gemini API calls take a few seconds - this is normal
- Check your internet connection

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Google AI/Gemini Documentation](https://ai.google.dev)

---

Happy reading! 📖

# 📚 Book Recommendation System

An intelligent web application that combines AI with web scraping to provide personalized book recommendations with cover images, direct shopping links, and detailed book information.

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Package Manager**: pnpm
- **AI**: Google Generative AI (Gemini)
- **NLP**: Natural Language Processing for book extraction
- **Web Scraping**: Axios + Cheerio for cover image retrieval
- **APIs**: Google Books, Open Library, Amazon, Flipkart

## Features

- 🤖 **AI-Powered Recommendations**: Gemini API provides intelligent book suggestions based on your preferences
- 📊 **NLP Book Extraction**: Automatically extracts book titles, authors, and genres from AI responses
- 🖼️ **Cover Image Fetching**: Retrieves book covers from multiple sources:
  - Google Books API
  - Amazon web scraping
  - Flipkart web scraping
  - Open Library API
- 🛒 **Direct Shopping Links**: One-click access to buy books on:
  - Amazon India
  - Flipkart
- 💎 **Beautiful Card Layout**: Responsive grid display with book details including:
  - Cover images
  - Title and author
  - Genre tags (auto-detected via NLP)
  - Star ratings
  - Publication year
  - Book descriptions
- ⚡ **Smart Caching**: Reduces API calls with intelligent caching system
- 🚦 **Rate Limiting**: Throttled requests to respect API limits
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Prerequisites

- Node.js 18+ (includes pnpm)
- A Google Gemini API key (get it from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Setup Instructions

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API key"
3. Copy your API key

### 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

### 3. Install Dependencies

All required packages are listed in `package.json`. Install them with:

```bash
pnpm install
```

**What gets installed:**

Core dependencies:
```bash
@google/generative-ai    # Gemini API client
framer-motion            # Smooth animations
lucide-react             # Beautiful icons
next                     # React framework
react                    # UI library
react-dom                # DOM rendering
react-markdown           # Markdown rendering
natural                  # NLP (Natural Language Processing)
axios                    # HTTP requests
cheerio                  # Web scraping
tailwindcss              # Utility-first CSS
```

**Install summary:**
```bash
# All dependencies install automatically with:
pnpm install

# Or install specific ones manually:
pnpm add natural axios cheerio
```

### 4. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Main page with tab navigation
│   ├── layout.tsx                  # App layout with hydration fixes
│   ├── globals.css                 # Global styles
│   └── api/
│       ├── recommend/route.ts      # Book recommendation API
│       └── summarize/route.ts      # Book summary API
├── components/
│   ├── BookRecommender.tsx         # Recommendation form & book grid
│   ├── BookSummarizer.tsx          # Summary form
│   ├── Spotlight.tsx               # Background effect
│   ├── TextGenerateEffect.tsx      # Title animation
│   └── GlowingStars.tsx            # Background stars
├── lib/
│   ├── gemini.ts                   # Gemini API functions
│   ├── nlpProcessor.ts             # NLP & book extraction
│   ├── bookScraper.ts              # Web scraping & API calls
│   └── bookLinks.ts                # E-commerce link generators
└── public/
```

## Usage

### Get Book Recommendations

1. Navigate to the **"Get Recommendations"** tab
2. Enter your reading preferences (e.g., "Dark romance with paranormal elements")
3. Click **"Get Book Recommendations"**
4. Gemini AI processes your preferences
5. NLP extracts book information automatically
6. Book covers are fetched from multiple sources
7. Beautiful cards display with:
   - Cover image
   - Title & author
   - Auto-detected genres
   - Rating & publication year
   - Direct Amazon & Flipkart shopping buttons

### Buy a Book

- Click the **Amazon** or **Flipkart** button on any book card
- Opens search results for that book on the respective platform
- Hover over the cover image to see "Click to buy" hint

## Available Scripts

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Run production server
pnpm start

# Linting
pnpm lint
```

## How It Works

### 1. **AI Recommendation**
   - User enters reading preferences
   - Gemini API generates personalized recommendations
   - Formatted as pipe-separated values for easy parsing

### 2. **NLP Processing**
   - `nlpProcessor.ts` extracts book titles, authors, descriptions
   - Tokenizes text and classifies genres using natural language processing
   - Ranks books by relevance to user preferences

### 3. **Cover Image Fetching**
   - `bookScraper.ts` tries multiple sources in order:
     1. Google Books API (fastest, most reliable)
     2. Amazon.in web scraping
     3. Flipkart web scraping
     4. Open Library API (fallback)
   - Caches results to minimize API calls
   - Rate-limited to respect service terms

### 4. **Shopping Integration**
   - `bookLinks.ts` generates direct search URLs
   - Amazon: `https://www.amazon.in/s?k={title}+{author}`
   - Flipkart: `https://www.flipkart.com/search?q={title}+{author}`

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Yes | Your Google Gemini API key |

## API Endpoints

### POST `/api/recommend`

**Request:**
```json
{
  "preferences": "I love dark romance and paranormal novels"
}
```

**Response:**
```json
{
  "recommendations": "...",
  "books": [
    {
      "title": "The Serpent and the Wings of Night",
      "author": "Carissa Broadbent",
      "description": "A deadly competition...",
      "genre": ["dark romance", "paranormal"],
      "coverUrl": "https://...",
      "rating": 4.3,
      "publicationYear": "2022"
    }
  ],
  "count": 5
}
```

### POST `/api/summarize`

**Request:**
```json
{
  "bookTitle": "The Midnight Library",
  "author": "Matt Haig"
}
```

**Response:**
```json
{
  "summary": "A comprehensive summary of the book..."
}
```

## Performance Optimizations

- **Caching**: Book covers and metadata cached in memory
- **Rate Limiting**: 300ms delay between API requests
- **Sequential Processing**: Books processed one at a time to prevent rate limit issues
- **Smart Fallbacks**: Multiple sources for cover images
- **Hydration Fix**: Client-side only rendering for animation components

## Troubleshooting

### Cover images not loading
- Check browser console for CORS issues
- Verify Amazon/Flipkart websites are accessible
- Try a different search query
- Images might take a moment to load due to rate limiting

### API Key Error
- Ensure `.env.local` is in the project root
- Verify the API key is correct and active
- Restart the dev server after adding the key
- Check API quota at Google AI Studio

### Slow recommendations
- First request may be slower due to API and scraping calls
- Subsequent searches with same books use cache
- Wait for all book covers to load

## Dependencies

Key packages used:
- `next` - React framework
- `@google/generative-ai` - Gemini API client
- `natural` - NLP library
- `axios` - HTTP client
- `cheerio` - Web scraping
- `framer-motion` - Animations
- `lucide-react` - Icons
- `tailwindcss` - Styling

## License

MIT

## Support

- [Next.js Documentation](https://nextjs.org/docs)
- [Google Generative AI](https://ai.google.dev/)
- [Natural Language Processing](https://naturalnode.github.io/natural/)


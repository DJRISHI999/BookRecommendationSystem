# 📚 Book Recommendation System

A modern web application that uses the Gemini API to provide intelligent book recommendations and summaries.

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS 4
- **Package Manager**: pnpm
- **AI**: Google Generative AI (Gemini)

## Features

- 📖 **Book Recommendations**: Get personalized book recommendations based on your reading preferences
- 📝 **Book Summaries**: Get comprehensive summaries of any book
- 🎨 **Modern UI**: Beautiful and responsive design with Tailwind CSS
- 🚀 **Fast Performance**: Built with Next.js for optimal performance

## Prerequisites

- Node.js 18+ (includes pnpm)
- A Google Gemini API key (get it from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Setup Instructions

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API key"
3. Copy your API key

### 2. Configure Environment Variables

Create a `.env.local` file in the project root and add your API key:

```
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual Gemini API key.

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
src/
├── app/
│   ├── page.tsx           # Main page with tab navigation
│   ├── api/
│   │   ├── recommend/route.ts   # Book recommendation API endpoint
│   │   └── summarize/route.ts   # Book summary API endpoint
│   └── layout.tsx         # App layout
├── components/
│   ├── BookRecommender.tsx      # Recommendation form component
│   └── BookSummarizer.tsx       # Summary form component
├── lib/
│   └── gemini.ts          # Gemini API utility functions
└── ...
```

## Usage

### Get Book Recommendations

1. Click "Get Recommendations" tab
2. Enter your reading preferences (e.g., "I love sci-fi and mystery novels")
3. Click "Get Book Recommendations"
4. The AI will provide 5 personalized book recommendations

### Get Book Summary

1. Click "Book Summary" tab
2. Enter the book title and author
3. Click "Get Book Summary"
4. The AI will provide a comprehensive summary of the book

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

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Yes | Your Google Gemini API key |

## API Endpoints

### POST `/api/recommend`

Request body:
```json
{
  "preferences": "Your reading preferences here"
}
```

Response:
```json
{
  "recommendations": "Book recommendations text"
}
```

### POST `/api/summarize`

Request body:
```json
{
  "bookTitle": "Book Title",
  "author": "Author Name"
}
```

Response:
```json
{
  "summary": "Book summary text"
}
```

## Troubleshooting

### API Key Error
- Make sure your `.env.local` file is in the project root
- Verify the API key is correct and active
- Restart the development server after adding/changing the API key

### Dependencies Issue
- Clear pnpm cache: `pnpm store prune`
- Remove node_modules and reinstall: `rm -rf node_modules && pnpm install`

## License

MIT

## Support

For issues or questions, please check the [Next.js documentation](https://nextjs.org/docs) or [Google AI documentation](https://ai.google.dev/).

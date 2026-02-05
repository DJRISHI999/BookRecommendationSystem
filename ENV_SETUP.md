# Environment Setup Guide

## Getting Your Gemini API Key

### Step 1: Visit Google AI Studio
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with your Google account (create one if needed)

### Step 2: Create API Key
1. Click the **"Create API key"** button
2. Choose to create in a new project or existing project
3. The API key will be displayed in the browser

### Step 3: Copy Your API Key
- Copy the entire API key string
- Keep it safe - treat it like a password!

### Step 4: Add to Your Project

1. Open the `.env.local` file in your project root
2. Replace the placeholder:
   ```
   NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
   ```
3. Paste your actual API key:
   ```
   NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxx
   ```

### Step 5: Save and Restart
1. Save the `.env.local` file
2. If you have `pnpm dev` running, restart it:
   - Press `Ctrl+C` in the terminal
   - Run `pnpm dev` again

---

## ⚠️ Important Security Notes

### DO NOT:
- ❌ Commit `.env.local` to Git (it's in `.gitignore` for protection)
- ❌ Share your API key publicly
- ❌ Upload your API key to GitHub or public repositories
- ❌ Hardcode API keys in your source code

### DO:
- ✅ Keep API key in `.env.local`
- ✅ Use `.env.example` as a template (it's safe to commit)
- ✅ Treat API key like a password
- ✅ Rotate/regenerate key if you suspect it's compromised

---

## Testing Your Setup

Once you've added your API key and restarted the dev server:

1. Open http://localhost:3000
2. Click "Get Recommendations" tab
3. Enter preferences like: "I love science fiction novels"
4. Click "Get Book Recommendations"
5. You should see book recommendations appear!

If it works, you're all set! 🎉

---

## Troubleshooting

### Error: "API key not found"
- Verify `.env.local` exists in project root
- Check that the API key is correctly pasted (no extra spaces)
- Restart the dev server with `pnpm dev`

### Error: "Invalid API key"
- Make sure you copied the entire key (should start with `AIza`)
- Try regenerating the key in Google AI Studio
- Verify the key is for Gemini API, not another service

### Error: "Project not found"
- Check that your Google account has billing enabled (free tier available)
- Ensure the API key was created successfully

### API calls very slow
- Gemini API typically takes 3-5 seconds per request
- This is normal, not an error
- Check your internet connection

---

## Using Multiple Environments

### Development (.env.local)
```
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxx
```

### Production (Vercel Dashboard)
When deploying to Vercel:
1. Go to your project settings
2. Add the same environment variable
3. Deploy again

---

## Next Steps

1. ✅ Add your API key to `.env.local`
2. ✅ Run `pnpm dev`
3. ✅ Test both features
4. ✅ Customize the UI if desired
5. ✅ Deploy to Vercel

Enjoy your Book Recommendation System! 📚

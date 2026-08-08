# Setup Instructions 🚀

Complete guide to set up and run the Language Translation Tool application.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Detailed Setup](#detailed-setup)
3. [API Configuration](#api-configuration)
4. [Running Locally](#running-locally)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

## Quick Start

### For Absolute Beginners

1. **Download the project**
   - Click "Download ZIP" on GitHub
   - Extract the folder to your desktop

2. **Open the application**
   - Double-click `index.html`
   - The app opens in your default browser
   - ✅ Done! Start translating!

### Requirements Met ✅

- ✅ No installation required
- ✅ No dependencies to download
- ✅ Works completely offline after first load
- ✅ Works in all modern browsers

## Detailed Setup

### Option 1: Using VS Code (Recommended)

**Step 1: Install VS Code**
- Download from https://code.visualstudio.com/
- Install it

**Step 2: Open Project**
```bash
1. Open VS Code
2. File → Open Folder
3. Select "Language-Translation-Tool" folder
```

**Step 3: Install Live Server Extension**
```bash
1. Click Extensions icon (left sidebar)
2. Search for "Live Server"
3. Click "Install" on the extension by "Ritwick Dey"
```

**Step 4: Start the Application**
```bash
1. Right-click on "index.html"
2. Select "Open with Live Server"
3. Browser opens automatically at http://localhost:5500
```

### Option 2: Using Python (if installed)

```bash
# Python 3.x
cd Language-Translation-Tool
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Using Node.js

```bash
# Install http-server globally
npm install -g http-server

# Run the server
cd Language-Translation-Tool
http-server

# Then open: http://localhost:8080
```

### Option 4: Using Node.js with Express

Create `server.js`:
```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

Then run:
```bash
node server.js
```

## API Configuration

### Default Setup (MyMemory - No Configuration Needed)

The app works out-of-the-box with the free MyMemory API:
- ✅ No API key required
- ✅ No configuration needed
- ✅ Works immediately

### Switch to LibreTranslate

Edit `config.js`, line 20:
```javascript
API: {
    PRIMARY: 'LIBRETRANSLATE',  // Change from 'MYMEMORY' to 'LIBRETRANSLATE'
    // ... rest stays the same
}
```

Public LibreTranslate instance: https://libretranslate.de/

### Switch to Google Translate (Professional)

#### Prerequisites:
- Google Account
- Credit card (for Google Cloud)
- Basic familiarity with Google Cloud Console

#### Step-by-Step:

**Step 1: Create Google Cloud Project**
```
1. Go to https://console.cloud.google.com/
2. Click "Select a Project" dropdown at top
3. Click "NEW PROJECT"
4. Name: "Translation Tool"
5. Click "CREATE"
6. Wait for project to be created
```

**Step 2: Enable Translation API**
```
1. In top search bar, search "Translation API"
2. Click "Cloud Translation API"
3. Click "ENABLE"
4. Wait for it to enable
```

**Step 3: Create API Key**
```
1. In left sidebar, click "Credentials"
2. Click "CREATE CREDENTIALS"
3. Select "API Key"
4. Copy the key shown (blue box)
5. Click "Close"
```

**Step 4: Add API Key to App**

Option A: Add directly to `config.js`
```javascript
// Line 25 in config.js
GOOGLE: {
    BASE_URL: 'https://translation.googleapis.com/language/translate/v2',
    API_KEY: 'YOUR_COPIED_API_KEY_HERE',  // ← Paste here
    DESCRIPTION: 'Google Translate API - Professional option'
}
```

Option B: Use Environment Variables (Secure)
```bash
# Create .env file in project root
GOOGLE_TRANSLATE_API_KEY=YOUR_COPIED_API_KEY_HERE
```

Then update `config.js`:
```javascript
API_KEY: process.env.GOOGLE_TRANSLATE_API_KEY || 'YOUR_KEY'
```

**Step 5: Update Primary API**
```javascript
// Line 20 in config.js - Change to:
PRIMARY: 'GOOGLE'
```

**Step 6: Test**
- Open `index.html`
- Enter text
- Click Translate
- Should work with Google API

### Billing Warnings 💰

Google Translate API is:
- ✅ Free for first 500,000 characters/month
- ⚠️ Then $15 per million characters
- Set up billing alerts in Google Cloud Console

## Running Locally

### Using npm scripts (Optional)

Create `package.json`:
```json
{
  "name": "language-translation-tool",
  "version": "1.0.0",
  "description": "Language Translation Web App",
  "scripts": {
    "start": "http-server",
    "dev": "http-server -p 8000"
  },
  "devDependencies": {
    "http-server": "^14.0.0"
  }
}
```

Then:
```bash
npm install
npm start
```

## Deployment

### Deploy to Netlify (Free, Recommended)

**Step 1: Create Netlify Account**
- Go to https://netlify.com
- Sign up with GitHub/Google

**Step 2: Deploy**
- Click "Add new site"
- Drag and drop your project folder
- ✅ Live in seconds!

**Step 3: Configure Environment Variables**
- Go to Site settings
- Click "Environment"
- Add `GOOGLE_TRANSLATE_API_KEY` if using Google API

### Deploy to GitHub Pages

**Step 1: Create GitHub Repo**
```bash
cd Language-Translation-Tool
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/language-translation-tool.git
git push -u origin main
```

**Step 2: Enable GitHub Pages**
- Go to repository Settings
- Scroll to "Pages"
- Select "main" branch
- Click Save
- Your site is live at: `https://YOUR_USERNAME.github.io/language-translation-tool`

### Deploy to Vercel

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel
```

**Step 3: Follow prompts**
- Link to GitHub account
- ✅ Live in 30 seconds!

### Deploy with Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY . .

RUN npm install -g http-server

EXPOSE 8080

CMD ["http-server", "-p", "8080"]
```

Build and run:
```bash
docker build -t translation-tool .
docker run -p 8080:8080 translation-tool
```

### Deploy to Firebase

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize Firebase
firebase init

# Deploy
firebase deploy
```

## Troubleshooting

### Application Won't Load

**Problem**: Blank page or 404 error

**Solution**:
1. Make sure you're opening `index.html` (not folder)
2. Check browser console (F12 > Console) for errors
3. Try a different browser
4. Clear browser cache (Ctrl+Shift+Delete)

### Translation Not Working

**Problem**: "Translation failed" error message

**Solution**:
1. Check internet connection (open google.com)
2. Check if API is responding
3. Check browser console (F12 > Network tab)
4. Try switching to MyMemory API (free, no key needed)
5. Restart the app

### API Key Issues

**Problem**: "API key not configured"

**Solution**:
1. Make sure API key is correct (copy from Google Cloud)
2. Remove spaces: "key with spaces" → "keywithoutspaces"
3. Check API is enabled in Google Cloud Console
4. Wait 5 minutes after enabling API
5. Try a different browser

### CORS Errors

**Problem**: Console shows "CORS error"

**Solution**:
1. Some APIs don't support CORS
2. Switch to MyMemory (has CORS enabled)
3. Or use a backend proxy
4. Or deploy to Netlify/Vercel (they handle CORS)

### Text-to-Speech Not Working

**Problem**: Speak button does nothing or says "Not supported"

**Solution**:
1. Your browser might not support it (try Chrome)
2. Clear browser cache
3. Check if speaker volume is on
4. Try refreshing page

### Performance Issues

**Problem**: App is slow or freezes

**Solution**:
1. Close other tabs/programs
2. Clear browser cache
3. Use a faster internet connection
4. Reduce text length
5. Check browser console for errors

## Getting Help

1. **Check README.md** - Common questions answered
2. **Check Browser Console** - F12 > Console tab for errors
3. **Check Network Tab** - F12 > Network to see API requests
4. **GitHub Issues** - Search existing issues
5. **Stack Overflow** - Search with relevant tags

## Next Steps

After successful setup:
1. ✅ Test with different languages
2. ✅ Explore all features (copy, speak, swap)
3. ✅ Customize colors in `style.css`
4. ✅ Deploy to the web
5. ✅ Share with friends!

---

**Happy Translating! 🎉**

For questions: Create an issue on GitHub
For bugs: Include console errors and steps to reproduce

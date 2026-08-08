<!-- 
    LANGUAGE TRANSLATION TOOL - QUICK START GUIDE
    
    This file provides quick reference for common tasks
    and is included as a comment in the HTML for easy access
-->

# Quick Start Guide - Language Translation Tool 🌐

## First Time Setup (5 Minutes)

### Step 1: Open the Application
```
Double-click: index.html
OR
Right-click index.html → Open with → Your Browser
```

### Step 2: Test Translation
1. Type something in the input box (e.g., "Hello, how are you?")
2. Select source language (English)
3. Select target language (Spanish)
4. Click "Translate" button
5. See translation appear!

✅ That's it! You're ready to go.

---

## Using All Features

### 📝 Translate Text
1. Enter text in the left textarea
2. Select source and target languages
3. Click "Translate" or press Ctrl+Enter
4. Translation appears in the right box

### 🔄 Swap Languages
Click the "⇄" button between the two boxes to swap source and target languages (and swap the text too!)

### 📋 Copy Translation
1. After translation is done
2. Click "📋 Copy" button
3. Text copied to clipboard
4. Paste anywhere with Ctrl+V

### 🔊 Listen to Translation
1. After translation is done
2. Click "🔊 Speak" button
3. Browser reads the translation aloud
4. Adjust volume in your OS

### 🗑️ Clear All
Click "🗑️ Clear" to reset all fields and start fresh

---

## Keyboard Shortcuts

| Shortcut | What It Does |
|----------|-------------|
| Ctrl+Enter | Translate immediately |
| Tab | Jump to next field |
| Shift+Tab | Jump to previous field |

---

## Tips & Tricks 💡

### Tip 1: Using Auto-Detect
- Leave source language as "Auto Detect"
- App automatically detects the language
- Works best with longer text

### Tip 2: Translate Quickly
- Click on a language, start typing
- Then press Ctrl+Enter to translate
- Faster than mouse clicking!

### Tip 3: Copy Without Button
- Can also use Ctrl+C in the output box
- Right-click and select Copy
- Select text then Ctrl+C

### Tip 4: Listen Multiple Times
- Click Speak as many times as you want
- Click again to stop playback
- Adjust speaking speed in config.js

### Tip 5: Longer Text
- App supports up to 5000 characters
- Character counter shows: "250 / 5000"
- Longer text = slower translation

---

## Supported Languages

| Language | Code |
|----------|------|
| English | en |
| Spanish | es |
| French | fr |
| German | de |
| Italian | it |
| Portuguese | pt |
| Russian | ru |
| Japanese | ja |
| Korean | ko |
| Chinese (Simplified) | zh |
| Arabic | ar |
| Hindi | hi |

---

## Troubleshooting Quick Fixes

### "Translation failed" Error
- Check internet connection
- Refresh the page (Ctrl+R)
- Try different text
- Try different languages
- Check browser console (F12)

### Text-to-Speech Not Working
- Check speaker volume
- Use Chrome/Firefox/Safari instead
- Clear browser cache
- Enable audio output

### Nothing Happens When I Click Translate
- Make sure there's text in the input box
- Make sure source and target languages are different
- Wait a moment (connection might be slow)
- Check internet connection

### Copy Button Not Working
- Make sure translation exists first
- Try right-click → Copy instead
- Try Ctrl+C after clicking

---

## Browser Compatibility

| Browser | Works? | Notes |
|---------|--------|-------|
| Chrome | ✅ Yes | Recommended |
| Firefox | ✅ Yes | Perfect |
| Safari | ✅ Yes | Works great |
| Edge | ✅ Yes | No issues |
| Opera | ✅ Yes | Should work |
| Internet Explorer | ❌ No | Too old |

---

## File Structure Explained

```
Language-Translation-Tool/
│
├── index.html          ← Open this to use the app
├── style.css          ← How it looks (colors, layout)
├── config.js          ← Settings and API configuration
├── app.js             ← How it works (the logic)
│
├── README.md          ← Full documentation
├── SETUP.md           ← Detailed setup instructions
├── QUICKSTART.md      ← This file
│
└── .env.example       ← Optional: API key template
```

---

## API Information

### Default API (MyMemory - No Setup Needed)
- ✅ Works immediately
- ✅ No account needed
- ✅ No API key needed
- ✅ Free forever

### Alternative: Google Translate
- 🟢 Free (first 500,000 characters/month)
- 📧 Requires Google account
- 🔑 Needs API key setup
- See SETUP.md for instructions

---

## Common Questions

**Q: Is my data private?**
A: Yes! Translation happens directly with the API provider. We don't store anything.

**Q: Can I use this offline?**
A: No, you need internet. But you could add offline support (advanced).

**Q: How accurate are translations?**
A: Pretty good for MyMemory and Google. Not perfect for complex text.

**Q: Can I deploy this myself?**
A: Yes! See SETUP.md for deployment to Netlify, GitHub Pages, etc.

**Q: How do I add more languages?**
A: Edit config.js and add language codes. See README.md for details.

**Q: Is there a charge?**
A: No! Free with MyMemory API. Google charges after 500k characters/month.

---

## Getting Advanced Help

1. **For bugs**: Check browser console (F12) for error messages
2. **For questions**: Check README.md
3. **For setup issues**: Check SETUP.md
4. **For code questions**: See comments in app.js

---

## Next Steps

- ✅ Explore all features
- ✅ Try different language pairs
- ✅ Customize colors in style.css
- ✅ Share with friends
- ✅ Deploy to the web (see SETUP.md)

---

**Happy translating! 🎉**

Made with ❤️ for language learners worldwide.

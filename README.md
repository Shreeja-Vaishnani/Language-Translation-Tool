# 🌐 Language Translation Tool

An AI-powered language translation web app built with **Node.js**, **Express**, and **Google Gemini Flash API**. Translate text across 15+ languages instantly with text-to-speech support.

---

## ✨ Features

- 🤖 AI translation powered by Google Gemini Flash
- 🌍 Supports 15+ languages
- 🔍 Auto language detection
- 🔊 Text-to-speech for translations
- 📋 One-click copy to clipboard
- 🔄 Swap source and target languages
- ⌨️ Keyboard shortcut — `Ctrl+Enter` to translate
- 🔒 API key protected server-side

---

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **AI Engine:** Google Gemini Flash (`gemini-2.5-flash`)
- **Environment:** dotenv

---

## 🌍 Supported Languages

| Language | Code |
|----------|------|
| English | `en` |
| Spanish | `es` |
| French | `fr` |
| German | `de` |
| Italian | `it` |
| Portuguese | `pt` |
| Russian | `ru` |
| Japanese | `ja` |
| Korean | `ko` |
| Chinese (Simplified) | `zh` |
| Arabic | `ar` |
| Hindi | `hi` |
| Dutch | `nl` |
| Polish | `pl` |
| Turkish | `tr` |

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Shreeja-Vaishnani/Language-Translation-Tool.git
cd Language-Translation-Tool
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
# Copy the example env file
cp .env.example .env
```

Add your Gemini API key to `.env`:
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

> Get your free API key at [aistudio.google.com](https://aistudio.google.com/app/apikey)

### 4. Start the server
```bash
node server.js
```

### 5. Open in browser
```
http://localhost:3000
```

---

## 📁 Project Structure

```
Language-Translation-Tool/
│
├── index.html        ← Main UI
├── style.css         ← Styling
├── app.js            ← Frontend logic
├── config.js         ← App configuration
├── server.js         ← Express backend + Gemini API
├── .env              ← Your API key (not pushed to GitHub)
├── .env.example      ← Template for environment variables
└── README.md
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Enter` | Translate |
| `Tab` | Next field |
| `Shift+Tab` | Previous field |

---

## 🔒 Security

- API key is stored in `.env` and never exposed to the frontend
- `.env` is listed in `.gitignore` and not pushed to GitHub

---

## 📄 License

MIT License — free to use and modify.

---

Made with ❤️ by [Shreeja Vaishnani](https://github.com/Shreeja-Vaishnani)

# Language Translation Tool

The Language Translation Tool is a responsive web application for translating text with Google Gemini. It pairs a lightweight browser interface with an Express backend so the Gemini API key stays out of client-side code.

## Features

- Translate between 15 languages, with automatic source-language detection
- Translate text-based PDF and DOCX uploads in the workspace
- Read translations aloud with the browser's speech synthesis
- Copy translations, swap language selections, and clear the workspace
- Character counter, keyboard shortcut, loading feedback, and input validation
- Responsive layout with accessible labels and keyboard focus states
- Document uploads are limited to 10 MB and 30,000 extracted characters; scanned PDFs are not supported

## Technology

- **Interface:** HTML, CSS, vanilla JavaScript
- **Backend:** Node.js and Express
- **Translation:** Google Gemini Flash through the `@google/genai` SDK
- **Document extraction:** `pdf-parse` for PDFs and Mammoth for DOCX
- **Uploads:** Multer with in-memory processing and file-size limits
- **Configuration:** `dotenv`

## Run locally

**Requirements:** Node.js 22.3 or later, npm, and a Gemini API key.

1. Install the project dependencies:

   ```powershell
   npm install
   ```

2. Create a `.env` file in the project root. If you already have one, edit it and **skip the copy command** so you don't overwrite your existing API key. Otherwise, copy the example:

   ```powershell
   Copy-Item .env.example .env
   ```

   Add your key to `.env`:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   PORT=3000
   ```

   Create a key in [Google AI Studio](https://aistudio.google.com/app/apikey). Keep it private and do not commit `.env`.

3. Start the server:

   ```powershell
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000).

Use `npm run dev` to restart the server automatically when backend files change. If Node reports `SELF_SIGNED_CERT_IN_CHAIN`, try `npm run start:system-ca` on Node.js 22.19 or later. Run `npm run check` for JavaScript syntax checks and `npm test` for document extraction tests.

## Project structure

```text
index.html       Translation interface
style.css        Responsive visual design
app.js           Browser interactions and API requests
config.js        Client-side settings and supported languages
server.js        Express routes, uploads, and Gemini integration
document-utils.js PDF and DOCX text extraction
tests/           Document parser tests
.env.example     Environment-variable template
```

## Request flow

1. For text, the browser sends text and target language to `POST /api/translate`.
2. For a document, the browser sends a PDF or DOCX to `POST /api/translate-document`.
3. Express extracts document text in memory, validates the extracted length, and calls Gemini using the server-side API key.
4. The server returns the extracted source text and translation to the browser for display.

The app also provides `GET /api/health` as a basic server health check.

## Privacy and security

Uploaded documents are processed in server memory and are not saved to disk. Extracted text is sent to Google Gemini for translation. The API key is loaded by the backend from `.env` and is not included in browser code. Do not expose the key in screenshots, source code, or a public repository.

## Demonstration checklist

- Translate a short sentence between two languages.
- Upload a text-based PDF and a DOCX, then compare the extracted source with its translation.
- Try a scanned PDF to demonstrate the clear unsupported-format message.
- Try a different language pair and the auto-detect source option.
- Demonstrate swap, copy, listen, clear, and `Ctrl+Enter`.
- Resize the browser to show the responsive layout.
- Explain the browser → Express endpoint → Gemini → browser request flow.
- Show that the API key is configured on the server rather than in `app.js`.

## License

MIT

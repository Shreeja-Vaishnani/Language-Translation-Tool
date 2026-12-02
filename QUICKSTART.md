# Quick start

The Language Translation Tool needs its Node.js backend to translate text; opening `index.html` directly will not connect to Gemini.

1. Install [Node.js 22.3 or later](https://nodejs.org/).
2. In PowerShell, open the project folder and install dependencies:

   ```powershell
   npm install
   ```

3. If you already have `.env`, edit it directly and skip the copy command. Otherwise, create it from the template and add your Gemini API key:

   ```powershell
   Copy-Item .env.example .env
   notepad .env
   ```

   Set `GEMINI_API_KEY` to your key from [Google AI Studio](https://aistudio.google.com/app/apikey). Keep the key private.

4. Start the app and open it in a browser:

   ```powershell
   npm start
   ```

   Visit [http://localhost:3000](http://localhost:3000).

Use **Upload PDF or DOCX** in the source panel to translate a text-based document. Uploads are limited to 10 MB and 30,000 extracted characters; scanned PDFs are not supported. The extracted text and translation appear in the app.

Press `Ctrl+C` in PowerShell to stop the server. See [README.md](README.md) for features, architecture, and a project demonstration checklist.

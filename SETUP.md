# Local setup

## Requirements

- Node.js 22.3 or later
- npm
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

## Windows PowerShell

Open PowerShell in the project folder, then install the dependencies:

```powershell
npm install
```

If you already have `.env`, edit it directly and do not overwrite it. Otherwise, create it from the included template:

```powershell
Copy-Item .env.example .env
notepad .env
```

Add your Gemini API key and local port to `.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

Save `.env`, then run:

```powershell
npm start
```

Open [http://localhost:3000](http://localhost:3000). Use `Ctrl+C` in the terminal to stop the server. Run `npm run dev` instead if you want Node's watch mode during backend development.

## Troubleshooting

### The page cannot be reached

Confirm the server is running in PowerShell and open the same port shown in the server output. The default port is `3000`; set a different `PORT` in `.env` if needed.

### Translation requests fail

Check that `.env` is in the project root, `GEMINI_API_KEY` contains a valid key, and the server was restarted after editing `.env`. The key is required for translation requests.

### `SELF_SIGNED_CERT_IN_CHAIN`

On Node.js 22.19 or later, stop the server with `Ctrl+C` and try:

```powershell
npm run start:system-ca
```

This makes Node trust certificates in the Windows system store while keeping TLS verification enabled. If it still fails on a managed network, ask the administrator for the trusted proxy CA certificate and configure it with `NODE_EXTRA_CA_CERTS`. Do not disable TLS certificate verification.

### The app says it cannot connect

Run the app through `npm start` and visit the local server URL. Opening `index.html` directly does not provide the `/api/translate` backend route.

### Document upload is rejected

The uploader accepts `.pdf` and `.docx` files up to 10 MB. PDFs must contain selectable text; scanned or image-only PDFs need OCR, which is not included. Extracted documents are limited to 30,000 characters, matching the text translation limit.

## Deployment note

This application requires a Node.js server and a privately configured Gemini API key. A static-only host cannot provide the translation backend; deploy the Express server to a Node.js-capable hosting service and configure `GEMINI_API_KEY` as a server environment variable.

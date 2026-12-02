/* ============================================
   SERVER FILE (Updated with Gemini Flash API)
   Run with: npm start OR node server.js
   ============================================ */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import multer from 'multer';
import { extractDocumentText } from './document-utils.js';
import 'dotenv/config'; // Automatically loads your .env file variables

// Setup __dirname equivalent for modern ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create Express app
const app = express();

// Configuration
const PORT = process.env.PORT || 3000;
const HOST = 'localhost';
const MAX_DOCUMENT_SIZE_BYTES = 10 * 1024 * 1024;
const MAX_TEXT_LENGTH = 30000;
const SUPPORTED_LANGUAGES = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    pt: 'Portuguese',
    ru: 'Russian',
    ja: 'Japanese',
    ko: 'Korean',
    zh: 'Chinese (Simplified)',
    ar: 'Arabic',
    hi: 'Hindi',
    nl: 'Dutch',
    pl: 'Polish',
    tr: 'Turkish'
};

// Initialize Google GenAI Client
// It automatically looks for process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const documentUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: MAX_DOCUMENT_SIZE_BYTES,
        files: 1,
        fields: 1,
        fieldSize: 256,
        parts: 2
    },
    fileFilter: (req, file, callback) => {
        const extension = path.extname(file.originalname).toLowerCase();
        if (extension !== '.pdf' && extension !== '.docx') {
            callback(new Error('Choose a PDF or DOCX file.'));
            return;
        }
        callback(null, true);
    }
});

function receiveDocument(req, res, next) {
    documentUpload.single('document')(req, res, (error) => {
        if (!error) {
            next();
            return;
        }

        if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
            res.status(413).json({ error: 'Documents must be 10 MB or smaller.' });
            return;
        }

        res.status(400).json({ error: error.message || 'The document upload failed.' });
    });
}

async function translateText(text, target) {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `You are a precise translation API engine. Translate the user's provided text completely and accurately into the requested target language.
            Preserve original formatting and line breaks.
            Output ONLY the final translated string. Do not include any greeting, explanation, pleasantries, or markdown wrap notes.`,
            temperature: 0.1
        },
        contents: `Target Language: ${target}\n\nText:\n${text}`
    });

    const translation = response.text?.trim();
    if (!translation) {
        throw new Error('The translation service returned an empty result.');
    }
    return translation;
}

function getTranslationErrorMessage(error) {
    if (error?.cause?.code === 'SELF_SIGNED_CERT_IN_CHAIN') {
        return 'Node.js could not trust the Gemini HTTPS certificate. Try `npm run start:system-ca`; if the error continues, ask your network administrator to install the trusted proxy certificate.';
    }
    return error.message || 'Translation failed.';
}

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// Routes

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'online',
        message: 'Language Translation Tool is running with Gemini Flash backend',
        timestamp: new Date().toISOString()
    });
});

/**
 * Serve main application interface
 */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

/**
 * API configuration endpoint
 */
app.get('/api/config', (req, res) => {
    res.json({
        apiType: 'GEMINI_FLASH',
        maxCharLength: MAX_TEXT_LENGTH,
        supportedLanguages: SUPPORTED_LANGUAGES
    });
});

/**
 * Translation proxy endpoint using gemini-2.5-flash
 * Protects your API keys by running requests purely server-side
 */
app.post('/api/translate', async (req, res) => {
    try {
        const { text, target } = req.body;

        if (typeof text !== 'string' || !text.trim() || typeof target !== 'string') {
            return res.status(400).json({
                error: "Missing required fields: please provide both 'text' and 'target'."
            });
        }

        if (!Object.values(SUPPORTED_LANGUAGES).includes(target)) {
            return res.status(400).json({ error: 'Choose a supported target language.' });
        }
        if (text.length > MAX_TEXT_LENGTH) {
            return res.status(413).json({ error: `Text must be ${MAX_TEXT_LENGTH} characters or fewer.` });
        }

        res.json({
            success: true,
            translation: await translateText(text.trim(), target)
        });

    } catch (error) {
        console.error('Translation process failed:', error);
        res.status(500).json({
            success: false,
            error: 'Translation failed',
            message: getTranslationErrorMessage(error)
        });
    }
});

app.post('/api/translate-document', receiveDocument, async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Choose a PDF or DOCX document to translate.' });
    }

    const { target } = req.body;
    if (typeof target !== 'string' || !Object.values(SUPPORTED_LANGUAGES).includes(target)) {
        return res.status(400).json({ error: 'Choose a supported target language.' });
    }

    let sourceText;
    try {
        sourceText = await extractDocumentText(req.file.buffer, req.file.originalname);
    } catch (error) {
        console.error('Document text extraction failed:', error);
        const message = error.message.startsWith('The uploaded file is not a valid')
            ? error.message
            : 'Could not read the document. Check that it is a valid, unprotected PDF or DOCX file.';
        return res.status(422).json({ error: message });
    }

    if (!sourceText) {
        return res.status(422).json({
            error: 'No selectable text was found. Scanned or image-only PDFs are not supported.'
        });
    }
    if (sourceText.length > MAX_TEXT_LENGTH) {
        return res.status(413).json({
            error: `The extracted text exceeds the ${MAX_TEXT_LENGTH.toLocaleString()}-character limit.`
        });
    }

    try {
        const translation = await translateText(sourceText, target);
        return res.json({ success: true, sourceText, translation });
    } catch (error) {
        console.error('Document translation failed:', error);
        return res.status(500).json({
            success: false,
            error: 'Translation failed',
            message: getTranslationErrorMessage(error)
        });
    }
});

/**
 * Fallback static file routing handler
 */
app.use(express.static('.', {
    extensions: ['html', 'css', 'js']
}));

/**
 * 404 handler - redirects missing routes back home safely
 */
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

/**
 * Express Error middleware boundary
 */
app.use((err, req, res, next) => {
    console.error('Unhandled Server Exception:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'An error occurred'
    });
});

/**
 * Boot up active listener
 */
const server = app.listen(PORT, HOST, () => {
    console.log(`
╔════════════════════════════════════════╗
║   Language Translation Tool Server     ║
╠════════════════════════════════════════╣
║                                        ║
║  🚀 Server running at:                 ║
║     http://${HOST}:${PORT}              ║
║                                        ║
║  🤖 Engine: Google Gemini Flash        ║
║  📖 Open in your browser to begin      ║
║                                        ║
║  🛑 Press Ctrl+C to stop server        ║
║                                        ║
╚════════════════════════════════════════╝
    `);
});

/**
 * Graceful operational termination steps
 */
process.on('SIGTERM', () => {
    console.log('\n📵 SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('\n📵 SIGINT signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception Error Context:', error);
    process.exit(1);
});

export default app;
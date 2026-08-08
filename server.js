/* ============================================
   SERVER FILE (Updated with Gemini Flash API)
   Run with: npm start OR node server.js
   ============================================ */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import 'dotenv/config'; // Automatically loads your .env file variables

// Setup __dirname equivalent for modern ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create Express app
const app = express();

// Configuration
const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

// Initialize Google GenAI Client
// It automatically looks for process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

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
        maxCharLength: 30000, // Gemini handles massive token inputs compared to legacy translation APIs
        supportedLanguages: {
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
            hi: 'Hindi'
        }
    });
});

/**
 * Translation proxy endpoint using gemini-2.5-flash
 * Protects your API keys by running requests purely server-side
 */
app.post('/api/translate', async (req, res) => {
    try {
        const { text, target } = req.body; // destructures incoming payload from frontend app.js

        // Validate input
        if (!text || !target) {
            return res.status(400).json({
                error: "Missing required fields: please provide both 'text' and 'target'."
            });
        }

        // Call Google Gemini Flash API
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `You are a precise translation API engine. Translate the user's provided text completely and accurately into the requested target language. 
                Preserve all original formatting, markdown tags, line breaks, code structures, or web elements perfectly. 
                Output ONLY the final translated string. Do not include any greeting, explanation, pleasantries, or markdown wrap notes.`,
                temperature: 0.1, // Forces accuracy over imaginative vocabulary changes
            },
            contents: `Target Language: ${target}\n\nText:\n${text}`,
        });

        // Extract clean text out of Gemini's object mapping envelope
        const translatedResult = response.text.trim();

        // Respond back to your front-end web framework
        res.json({
            success: true,
            translation: translatedResult
        });

    } catch (error) {
        console.error('Translation process failed:', error);
        res.status(500).json({
            success: false,
            error: 'Translation failed',
            message: error.message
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
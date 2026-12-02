/* ============================================
   CONFIGURATION FILE
   Stores client-side constants and settings
   Updated for Gemini Flash backend architecture
   ============================================ */

/**
 * Translation Tool Application Configurations
 */
const CONFIG = {
    // Application Identifier
    ENGINE: 'GEMINI_FLASH',

    // Maximum character length for translation
    // Gemini Flash handles massive contexts effortlessly (up to 1M+ tokens), 
    // but we cap it at 30,000 for standard UI stability.
    MAX_CHAR_LENGTH: 30000,
    MAX_DOCUMENT_SIZE_BYTES: 10 * 1024 * 1024,

    // Supported languages paired with native option tags
    // Ensure these codes match the 'value' attributes of your HTML dropdown selectors
    LANGUAGES: {
        'auto': 'Auto Detect',
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'it': 'Italian',
        'pt': 'Portuguese',
        'ru': 'Russian',
        'ja': 'Japanese',
        'ko': 'Korean',
        'zh': 'Chinese (Simplified)',
        'ar': 'Arabic',
        'hi': 'Hindi',
        'nl': 'Dutch',
        'pl': 'Polish',
        'tr': 'Turkish'
    },

    // Browser Text-to-Speech (TTS) Native Configuration
    TTS: {
        RATE: 1.0,     // Speech rate pacing (0.1 to 10)
        PITCH: 1.0,    // Pitch level frequency (0 to 2)
        VOLUME: 1.0    // Output audio amplitude volume (0 to 1)
    },

    // Interface Error notification strings
    ERROR_MESSAGES: {
        EMPTY_INPUT: 'Please enter text to translate.',
        SAME_LANGUAGE: 'Source and target languages must be different.',
        API_ERROR: 'Translation engine failed to process the request.',
        NETWORK_ERROR: 'Network error. Express backend app is unreachable.',
        TTS_NOT_SUPPORTED: 'Text-to-speech engine is not supported inside this browser window.'
    },

    // Interface Success notification strings
    SUCCESS_MESSAGES: {
        COPIED: '✓ Copied to clipboard!',
        TRANSLATED: 'Translation complete!'
    }
};

// Export configuration container safely for debugging or testing scopes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
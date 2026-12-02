/* ============================================
   MAIN APPLICATION FILE
   Language Translation Tool - JavaScript Logic
   Updated to route safely through Gemini Backend
   ============================================ */

/**
 * Translation Application Class
 * Handles all translation-related operations and UI interactions
 */
class TranslationApp {
    constructor() {
        // Initialize DOM elements
        this.sourceText = document.getElementById('sourceText');
        this.targetText = document.getElementById('translationOutput');
        this.sourceLanguage = document.getElementById('sourceLanguage');
        this.targetLanguage = document.getElementById('targetLanguage');
        this.documentInput = document.getElementById('documentInput');
        this.uploadDocumentBtn = document.getElementById('uploadDocumentBtn');
        this.emptyState = this.targetText.firstElementChild.cloneNode(true);
        this.translateBtn = document.getElementById('translateBtn');
        this.swapBtn = document.getElementById('swapBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.speakBtn = document.getElementById('speakBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.spinner = document.getElementById('spinner');
        this.messageBox = document.getElementById('message');
        this.charCount = document.getElementById('charCount');

        // Check for browser support
        this.supportsSpeech = this.checkSpeechSupport();

        // Bind event listeners
        this.bindEvents();

        // Initialize state
        this.translatedText = '';
        this.isTranslating = false;
        this.messageTimer = null;

        console.log('Translation App initialized with Gemini Backend Integration');
    }

    /**
     * Bind all event listeners
     */
    bindEvents() {
        // Translate button
        this.translateBtn.addEventListener('click', () => this.handleTranslate());

        // Swap languages button
        this.swapBtn.addEventListener('click', () => this.swapLanguages());

        // Copy button
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());

        // Speak button
        this.speakBtn.addEventListener('click', () => this.speak());

        // Clear button
        this.clearBtn.addEventListener('click', () => this.clearAll());

        this.uploadDocumentBtn.addEventListener('click', () => this.documentInput.click());
        this.documentInput.addEventListener('change', (event) => this.handleDocumentUpload(event));

        // Character count update
        this.sourceText.addEventListener('input', () => this.updateCharCount());

        // Enter key to translate (Ctrl+Enter)
        this.sourceText.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                this.handleTranslate();
            }
        });
    }

    /**
     * Update character count display
     */
    updateCharCount() {
        const length = this.sourceText.value.length;
        const configuredLimit = typeof CONFIG !== 'undefined' ? CONFIG.MAX_CHAR_LENGTH : 0;
        const maxLimit = this.sourceText.maxLength > 0
            ? this.sourceText.maxLength
            : configuredLimit || 30000;
        this.charCount.textContent = `${length} / ${maxLimit}`;
        this.charCount.classList.toggle('near-limit', length > maxLimit * 0.9);
    }

    /**
     * Validate user input before translation
     * @returns {boolean} - True if input is valid
     */
    validateInput() {
        const text = this.sourceText.value.trim();

        // Check if input is empty
        if (!text) {
            this.showMessage('Please enter some text to translate.', 'warning');
            return false;
        }

        // Check if source and target languages are different
        if (this.sourceLanguage.value !== 'auto' && 
            this.sourceLanguage.value === this.targetLanguage.value) {
            this.showMessage('Source and target languages must be different.', 'warning');
            return false;
        }

        return true;
    }

    /**
     * Main translation handler
     */
    async handleTranslate() {
        // Validate input first
        if (!this.validateInput()) {
            return;
        }

        // Prevent multiple simultaneous requests
        if (this.isTranslating) {
            return;
        }

        // Set loading state
        this.setLoadingState(true);

        try {
            // Get input values
            const text = this.sourceText.value.trim();
            
            // Extract the full visible text option name (e.g., "Spanish", "French", "Hindi")
            // This reads better for the LLM system prompt than plain ISO abbreviations.
            const targetLangName = this.targetLanguage.options[this.targetLanguage.selectedIndex].text;

            // Fire the network payload directly to our secure local server endpoint
            const response = await fetch('/api/translate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    text: text,
                    target: targetLangName
                })
            });

            const data = await response.json();

            if (response.ok && data.success && typeof data.translation === 'string') {
                this.translatedText = data.translation;
                this.displayTranslation(data.translation);

                // Enable interactive action buttons now that text exists
                this.copyBtn.disabled = false;
                this.speakBtn.disabled = false;

                this.showMessage('Text translated successfully!', 'success');
            } else {
                throw new Error(data.message || data.error || 'The translation could not be completed.');
            }

        } catch (error) {
            console.error('Translation workflow failure:', error);
            this.handleError(error);
        } finally {
            this.setLoadingState(false);
        }
    }

    async handleDocumentUpload(event) {
        const file = event.target.files[0];
        if (!file) {
            return;
        }

        const configuredLimit = typeof CONFIG !== 'undefined' ? CONFIG.MAX_DOCUMENT_SIZE_BYTES : 0;
        const maxFileSize = configuredLimit || 10 * 1024 * 1024;
        const supportedFile = /\.(pdf|docx)$/i.test(file.name);
        if (!supportedFile) {
            this.showMessage('Choose a PDF or DOCX file.', 'warning');
            this.documentInput.value = '';
            return;
        }
        if (!file.size || file.size > maxFileSize) {
            this.showMessage('Choose a non-empty document that is 10 MB or smaller.', 'warning');
            this.documentInput.value = '';
            return;
        }
        if (this.sourceLanguage.value !== 'auto' &&
            this.sourceLanguage.value === this.targetLanguage.value) {
            this.showMessage('Source and target languages must be different.', 'warning');
            this.documentInput.value = '';
            return;
        }
        if (this.isTranslating) {
            this.documentInput.value = '';
            return;
        }

        this.setLoadingState(true);
        this.showMessage(`Extracting and translating ${file.name}…`, 'info');

        try {
            const formData = new FormData();
            formData.append('target', this.targetLanguage.options[this.targetLanguage.selectedIndex].text);
            formData.append('document', file);

            const response = await fetch('/api/translate-document', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (response.ok &&
                data.success &&
                typeof data.sourceText === 'string' &&
                typeof data.translation === 'string') {
                this.sourceText.value = data.sourceText;
                this.updateCharCount();
                this.translatedText = data.translation;
                this.displayTranslation(data.translation);
                this.copyBtn.disabled = false;
                this.speakBtn.disabled = false;
                this.showMessage('Document translated successfully.', 'success');
            } else {
                throw new Error(data.error || data.message || 'The document could not be translated.');
            }
        } catch (error) {
            console.error('Document translation workflow failure:', error);
            this.handleError(error);
        } finally {
            this.setLoadingState(false);
            this.documentInput.value = '';
        }
    }

    /**
     * Display translation in output box
     * @param {string} translation - Translated text
     */
    displayTranslation(translation) {
        this.targetText.textContent = translation;
    }

    /**
     * Swap source and target languages
     */
    swapLanguages() {
        if (this.sourceLanguage.value === 'auto') {
            this.showMessage('Cannot swap with auto-detect source language', 'warning');
            return;
        }

        // Swap the select elements
        const tempLang = this.sourceLanguage.value;
        this.sourceLanguage.value = this.targetLanguage.value;
        this.targetLanguage.value = tempLang;

        // If we have translated text, swap the values displayed across panes
        if (this.translatedText) {
            const tempText = this.sourceText.value;
            this.sourceText.value = this.translatedText;
            this.targetText.textContent = tempText;
            this.translatedText = tempText;
            this.updateCharCount();
        }

        this.showMessage('Languages swapped', 'success');
    }

    /**
     * Copy translated text to clipboard
     */
    async copyToClipboard() {
        if (!this.translatedText) {
            this.showMessage('No translation to copy', 'warning');
            return;
        }

        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(this.translatedText);
                this.showMessage('Copied to clipboard!', 'success');
            } else {
                this.copyToClipboardFallback(this.translatedText);
                this.showMessage('Copied to clipboard!', 'success');
            }

            const copyLabel = this.copyBtn.querySelector('.button-label');
            const originalText = copyLabel.textContent;
            copyLabel.textContent = 'Copied';
            setTimeout(() => {
                copyLabel.textContent = originalText;
            }, 2000);

        } catch (error) {
            console.error('Copy failed:', error);
            this.showMessage('Failed to copy text', 'error');
        }
    }

    /**
     * Fallback copy method for older configurations
     * @private
     */
    copyToClipboardFallback(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }

    /**
     * Check if browser supports Speech Synthesis API
     * @returns {boolean}
     */
    checkSpeechSupport() {
        return !!window.speechSynthesis;
    }

    /**
     * Text-to-speech for translated text
     */
    speak() {
        if (!this.translatedText) {
            this.showMessage('No translation to speak', 'warning');
            return;
        }

        if (!this.supportsSpeech) {
            this.showMessage('Text-to-speech is not supported by your current browser environment.', 'error');
            return;
        }

        try {
            window.speechSynthesis.cancel(); // Stop active voices instantly

            const utterance = new SpeechSynthesisUtterance(this.translatedText);
            
            // Adjust language tag compatibility string for Chinese variants
            utterance.lang = this.targetLanguage.value === 'zh' ? 'zh-CN' : this.targetLanguage.value;
            utterance.rate = 1.0;
            utterance.pitch = 1.0;

            const speakLabel = this.speakBtn.querySelector('.button-label');
            const originalText = speakLabel.textContent;
            speakLabel.textContent = 'Speaking…';

            window.speechSynthesis.speak(utterance);

            utterance.onend = () => {
                speakLabel.textContent = originalText;
            };

            utterance.onerror = (error) => {
                console.error('Speech synthesis runtime error:', error);
                speakLabel.textContent = originalText;
                this.showMessage('Speech playback encountered an error.', 'error');
            };

        } catch (error) {
            console.error('Speech setup error:', error);
            this.showMessage('Failed to play back translation audio.', 'error');
        }
    }

    /**
     * Clear all fields and reset to initial state
     */
    clearAll() {
        this.sourceText.value = '';
        this.documentInput.value = '';
        this.targetText.replaceChildren(this.emptyState.cloneNode(true));
        this.translatedText = '';
        this.copyBtn.disabled = true;
        this.speakBtn.disabled = true;
        this.messageBox.hidden = true;
        window.clearTimeout(this.messageTimer);
        this.updateCharCount();
        this.sourceLanguage.value = 'auto';
        this.targetLanguage.value = 'es';
        window.speechSynthesis?.cancel();
        this.sourceText.focus();
    }

    /**
     * Handle errors and display appropriate messages
     * @param {Error} error - Error object
     */
    handleError(error) {
        let errorMessage = 'An error occurred during your translation request.';

        if (error.message.includes('Failed to fetch') || error.message.includes('Network')) {
            errorMessage = 'Network Error: Cannot connect to your local Express translation server. Make sure node server.js is running.';
        } else if (error.message) {
            errorMessage = error.message;
        }

        this.showMessage(errorMessage, 'error');
    }

    /**
     * Show alert messages on UI overlay
     * @param {string} message - Message text
     * @param {string} type - Message type: 'success', 'error', 'warning'
     */
    showMessage(message, type = 'info') {
        this.messageBox.textContent = message;
        this.messageBox.className = `message ${type}`;
        this.messageBox.hidden = false;

        const duration = type === 'error' ? 7000 : 5000;
        window.clearTimeout(this.messageTimer);
        this.messageTimer = setTimeout(() => {
            this.messageBox.hidden = true;
        }, duration);
    }

    /**
     * Set loading state layout
     * @param {boolean} isLoading - Loading state
     */
    setLoadingState(isLoading) {
        this.isTranslating = isLoading;
        this.translateBtn.disabled = isLoading;
        this.sourceLanguage.disabled = isLoading;
        this.targetLanguage.disabled = isLoading;
        this.swapBtn.disabled = isLoading;
        this.uploadDocumentBtn.disabled = isLoading;
        this.documentInput.disabled = isLoading;
        this.copyBtn.disabled = isLoading || !this.translatedText;
        this.speakBtn.disabled = isLoading || !this.translatedText;
        this.clearBtn.disabled = isLoading;
        this.translateBtn.setAttribute('aria-busy', String(isLoading));
        this.translateBtn.querySelector('.btn-text').textContent = isLoading ? 'Translating…' : 'Translate';

        if (isLoading) {
            this.spinner.classList.remove('hidden');
        } else {
            this.spinner.classList.add('hidden');
        }
    }
}

/**
 * Initialize application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    const app = new TranslationApp();
    window.translationApp = app; // Accessible globally for inspector debugging
});

/* ==================== Utility Functions ==================== */

window.addEventListener('online', () => {
    console.log('Internet connectivity status: Restored.');
});

window.addEventListener('offline', () => {
    console.warn('Internet connectivity status: Interrupted.');
    if (window.translationApp) {
        window.translationApp.showMessage('Network offline. Check your internet connection configuration.', 'error');
    }
});
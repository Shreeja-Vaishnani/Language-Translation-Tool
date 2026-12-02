import path from 'node:path';
import mammoth from 'mammoth';
import { PDFParse } from 'pdf-parse';

export async function extractDocumentText(buffer, filename) {
    if (!Buffer.isBuffer(buffer)) {
        throw new TypeError('The uploaded document could not be read.');
    }

    const extension = path.extname(filename).toLowerCase();

    if (extension === '.pdf') {
        if (!buffer.subarray(0, 1024).includes(Buffer.from('%PDF-'))) {
            throw new Error('The uploaded file is not a valid PDF.');
        }

        const parser = new PDFParse({ data: buffer });
        try {
            const result = await parser.getText({ pageJoiner: '' });
            return result.text.trim();
        } finally {
            await parser.destroy();
        }
    }

    if (extension === '.docx') {
        if (!buffer.subarray(0, 4).equals(Buffer.from('504b0304', 'hex'))) {
            throw new Error('The uploaded file is not a valid DOCX document.');
        }

        const result = await mammoth.extractRawText({ buffer });
        return result.value.trim();
    }

    throw new Error('Only PDF and DOCX files are supported.');
}

import assert from 'node:assert/strict';
import test from 'node:test';
import { extractDocumentText } from '../document-utils.js';

function createPdf(text) {
    const stream = `BT /F1 14 Tf 50 700 Td (${text}) Tj ET`;
    const objects = [
        '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj',
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj',
        '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj',
        `5 0 obj\n<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream\nendobj`
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (const object of objects) {
        offsets.push(Buffer.byteLength(pdf));
        pdf += `${object}\n`;
    }

    const crossReferenceOffset = Buffer.byteLength(pdf);
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (const offset of offsets.slice(1)) {
        pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${crossReferenceOffset}\n%%EOF`;
    return Buffer.from(pdf);
}

function crc32(buffer) {
    let crc = -1;
    for (const byte of buffer) {
        crc ^= byte;
        for (let bit = 0; bit < 8; bit += 1) {
            crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
        }
    }
    return (crc ^ -1) >>> 0;
}

function createDocx() {
    const files = [
        ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
        ['_rels/.rels', '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
        ['word/document.xml', '<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Text from DOCX</w:t></w:r></w:p><w:sectPr/></w:body></w:document>']
    ];

    const localRecords = [];
    const centralRecords = [];
    let localOffset = 0;

    for (const [filename, contents] of files) {
        const name = Buffer.from(filename);
        const data = Buffer.from(contents);
        const checksum = crc32(data);
        const localHeader = Buffer.alloc(30);
        localHeader.writeUInt32LE(0x04034b50, 0);
        localHeader.writeUInt16LE(20, 4);
        localHeader.writeUInt32LE(checksum, 14);
        localHeader.writeUInt32LE(data.length, 18);
        localHeader.writeUInt32LE(data.length, 22);
        localHeader.writeUInt16LE(name.length, 26);
        localRecords.push(localHeader, name, data);

        const centralHeader = Buffer.alloc(46);
        centralHeader.writeUInt32LE(0x02014b50, 0);
        centralHeader.writeUInt16LE(20, 4);
        centralHeader.writeUInt16LE(20, 6);
        centralHeader.writeUInt32LE(checksum, 16);
        centralHeader.writeUInt32LE(data.length, 20);
        centralHeader.writeUInt32LE(data.length, 24);
        centralHeader.writeUInt16LE(name.length, 28);
        centralHeader.writeUInt32LE(localOffset, 42);
        centralRecords.push(centralHeader, name);

        localOffset += localHeader.length + name.length + data.length;
    }

    const localData = Buffer.concat(localRecords);
    const centralData = Buffer.concat(centralRecords);
    const endRecord = Buffer.alloc(22);
    endRecord.writeUInt32LE(0x06054b50, 0);
    endRecord.writeUInt16LE(files.length, 8);
    endRecord.writeUInt16LE(files.length, 10);
    endRecord.writeUInt32LE(centralData.length, 12);
    endRecord.writeUInt32LE(localData.length, 16);
    return Buffer.concat([localData, centralData, endRecord]);
}

test('extracts text from a selectable PDF', async () => {
    const text = await extractDocumentText(createPdf('Text from PDF'), 'sample.pdf');
    assert.match(text, /Text from PDF/);
});

test('returns no text for a PDF without a text layer', async () => {
    const text = await extractDocumentText(createPdf(''), 'empty.pdf');
    assert.equal(text, '');
});

test('extracts text from a DOCX document', async () => {
    const text = await extractDocumentText(createDocx(), 'sample.docx');
    assert.equal(text, 'Text from DOCX');
});

test('rejects unsupported file types and invalid PDF data', async () => {
    await assert.rejects(extractDocumentText(Buffer.from('text'), 'notes.txt'), /Only PDF and DOCX/);
    await assert.rejects(extractDocumentText(Buffer.from('not a PDF'), 'notes.pdf'), /not a valid PDF/);
    await assert.rejects(extractDocumentText(Buffer.from('not a DOCX'), 'notes.docx'), /not a valid DOCX/);
});

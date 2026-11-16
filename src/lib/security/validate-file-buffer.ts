const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_MIME = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
]);

function matchesSignature(buffer: Buffer, bytes: number[]): boolean {
  if (buffer.length < bytes.length) return false;
  return bytes.every((byte, index) => buffer[index] === byte);
}

function detectMime(buffer: Buffer, declaredType: string): string | null {
  if (matchesSignature(buffer, [0x25, 0x50, 0x44, 0x46])) {
    return 'application/pdf';
  }
  if (matchesSignature(buffer, [0xff, 0xd8, 0xff])) {
    return 'image/jpeg';
  }
  if (matchesSignature(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return 'image/png';
  }
  if (matchesSignature(buffer, [0x50, 0x4b, 0x03, 0x04])) {
    if (
      declaredType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      return declaredType;
    }
    if (declaredType === 'application/msword') {
      return declaredType;
    }
    return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  }

  return null;
}

export function validateCareerFileBuffer(
  buffer: Buffer,
  declaredType: string,
  fileName: string,
): { contentType: string } {
  if (buffer.length > MAX_FILE_SIZE) {
    throw new Error('File must be 10MB or smaller.');
  }

  if (buffer.length === 0) {
    throw new Error('File is empty.');
  }

  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  const allowedExt = new Set(['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png']);
  if (!allowedExt.has(ext)) {
    throw new Error('Please upload a PDF, Word document, or image file.');
  }

  const detected = detectMime(buffer, declaredType);
  if (!detected || !ALLOWED_MIME.has(detected)) {
    throw new Error('File content does not match an allowed document type.');
  }

  if (declaredType && declaredType !== detected && !declaredType.includes('openxml')) {
    // Allow generic octet-stream only when detection succeeds
    if (declaredType !== 'application/octet-stream') {
      throw new Error('File type mismatch. Please upload a valid document.');
    }
  }

  return { contentType: detected };
}

export { MAX_FILE_SIZE };

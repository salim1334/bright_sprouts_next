import { uploadImageToLibrary } from '@/lib/media/upload-image';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
]);

export async function uploadCareerFile(file: File): Promise<string> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('File must be 10MB or smaller.');
  }

  if (file.type && !ALLOWED_TYPES.has(file.type)) {
    throw new Error('Please upload a PDF, Word document, or image file.');
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const item = await uploadImageToLibrary({
    buffer,
    fileName: file.name,
    contentType: file.type || 'application/octet-stream',
    folder: 'career-applications',
    uploadedBy: 'applicant',
  });

  return item.url;
}

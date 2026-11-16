import { uploadImageToLibrary } from '@/lib/media/upload-image';
import { validateCareerFileBuffer } from '@/lib/security/validate-file-buffer';

export async function uploadCareerFile(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const { contentType } = validateCareerFileBuffer(
    buffer,
    file.type || 'application/octet-stream',
    file.name,
  );

  const item = await uploadImageToLibrary({
    buffer,
    fileName: file.name,
    contentType,
    folder: 'career-applications',
    uploadedBy: 'applicant',
  });

  return item.url;
}

import { NextResponse } from 'next/server';
import { uploadCareerFile } from '@/lib/career/upload-career-file';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { enforceRateLimit } from '@/lib/rate-limit';
import { verifyCareerUploadToken } from '@/lib/security/career-upload-token';

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, 'career-upload', 10, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'File upload is not configured yet. Please try again later.' },
        { status: 503 },
      );
    }

    const uploadToken = request.headers.get('x-career-upload-token');
    if (!verifyCareerUploadToken(uploadToken)) {
      return NextResponse.json(
        { error: 'Invalid or expired upload session. Please refresh and try again.' },
        { status: 401 },
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const url = await uploadCareerFile(file);
    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed';
    const status = message.includes('session') || message.includes('token') ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}

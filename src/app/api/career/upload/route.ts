import { NextResponse } from 'next/server';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { uploadCareerFile } from '@/lib/career/upload-career-file';

export async function POST(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'File upload is not configured yet. Please try again later.' },
        { status: 503 },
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
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

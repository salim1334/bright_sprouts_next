import { NextResponse } from 'next/server';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import { uploadImageToLibrary } from '@/lib/media/upload-image';

export async function POST(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 }
      );
    }

    const admin = await verifyAdminRequest(request);
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const folder = (formData.get('folder') as string) || 'uploads';

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const item = await uploadImageToLibrary({
      buffer,
      fileName: file.name,
      contentType: file.type,
      folder,
      uploadedBy: admin.email || 'unknown',
    });

    return NextResponse.json({ url: item.url, item });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

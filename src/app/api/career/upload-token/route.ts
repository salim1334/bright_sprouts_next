import { NextResponse } from 'next/server';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { enforceRateLimit } from '@/lib/rate-limit';
import { createCareerUploadToken } from '@/lib/security/career-upload-token';

/** Issue a short-lived token required for resume uploads. */
export async function POST(request: Request) {
  const limited = enforceRateLimit(request, 'career-upload-token', 20, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'File upload is not configured yet. Please try again later.' },
        { status: 503 },
      );
    }

    const token = createCareerUploadToken();
    return NextResponse.json({ token });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to prepare upload.';
    return NextResponse.json({ error: message }, { status: 503 });
  }
}

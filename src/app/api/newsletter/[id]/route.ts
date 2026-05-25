import { NextResponse } from 'next/server';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import { updateNewsletterSubscriberStatus } from '@/lib/newsletter/subscribers';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 },
      );
    }

    await verifyAdminRequest(request);
    const { id } = await params;
    const body = (await request.json()) as { status?: string };

    if (body.status !== 'active' && body.status !== 'unsubscribed') {
      return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
    }

    await updateNewsletterSubscriberStatus(id, body.status);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

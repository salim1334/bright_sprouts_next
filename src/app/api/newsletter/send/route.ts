import { NextResponse } from 'next/server';
import { getSiteContent } from '@/lib/content/get-content';
import { sendNewsletterBroadcast } from '@/lib/newsletter/send-broadcast';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';

export async function POST(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 },
      );
    }

    await verifyAdminRequest(request);

    const body = (await request.json()) as { subject?: string; message?: string };
    const siteContent = await getSiteContent();

    const result = await sendNewsletterBroadcast({
      subject: body.subject ?? '',
      message: body.message ?? '',
      replyTo: siteContent.contact.email,
    });

    return NextResponse.json({
      success: true,
      message: `Newsletter sent to ${result.sent} subscriber${result.sent === 1 ? '' : 's'}.`,
      sent: result.sent,
      failed: result.failed,
      failures: result.failures,
    });
  } catch (error) {
    console.error('Newsletter broadcast error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to send newsletter.';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

import { NextResponse } from 'next/server';
import { enforceRateLimit } from '@/lib/rate-limit';
import {
  listNewsletterSubscribers,
  subscribeToNewsletter,
} from '@/lib/newsletter/subscribers';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import type { NewsletterSubscribeInput } from '@/types/newsletter-subscriber';

export async function GET(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 },
      );
    }

    await verifyAdminRequest(request);
    const subscribers = await listNewsletterSubscribers();
    return NextResponse.json({ subscribers });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, 'newsletter', 5, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Newsletter is not available yet. Please try again later.' },
        { status: 503 },
      );
    }

    const body = (await request.json()) as NewsletterSubscribeInput;
    const subscriber = await subscribeToNewsletter({
      email: body.email,
      source: body.source ?? 'footer',
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing to our newsletter!',
      id: subscriber.id,
    });
  } catch (error) {
    console.error('Newsletter subscribe error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to subscribe.';

    if (msg.includes('already subscribed')) {
      return NextResponse.json({
        success: true,
        message: "You're already subscribed. Thank you!",
      });
    }

    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

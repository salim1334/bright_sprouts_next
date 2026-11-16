import { NextResponse } from 'next/server';
import { enforceRateLimit } from '@/lib/rate-limit';
import { createContactMessage, listContactMessages } from '@/lib/contact/messages';
import { getSiteContent } from '@/lib/content/get-content';
import { sendSiteEmail } from '@/lib/email/send-mail';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import type { ContactMessageInput } from '@/types/contact-message';

export async function GET(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 },
      );
    }

    await verifyAdminRequest(request);
    const messages = await listContactMessages();
    return NextResponse.json({ messages });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, 'contact', 5, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Messaging is not configured yet. Please try again later.' },
        { status: 503 },
      );
    }

    const body = (await request.json()) as ContactMessageInput;

    const message = await createContactMessage(body);
    const siteContent = await getSiteContent();
    const recipient =
      siteContent.contact.email?.trim() || process.env.CONTACT_NOTIFICATION_EMAIL?.trim();

    try {
      await sendSiteEmail({
        to: recipient,
        replyTo: message.email,
        subject: `New Contact Message: ${message.subject}`,
        text: [
          'A new contact form message was submitted.',
          '',
          `Name: ${message.name}`,
          `Email: ${message.email}`,
          `Subject: ${message.subject}`,
          '',
          message.message,
        ].join('\n'),
      });
    } catch (notificationError) {
      console.error('Contact email notification failed:', notificationError);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been received.',
      id: message.id,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to process your request.';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

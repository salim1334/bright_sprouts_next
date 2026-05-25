import { NextResponse } from 'next/server';
import {
  getSmtpConfigStatus,
  sendSiteEmailRequired,
  verifySmtpConnection,
} from '@/lib/email/send-mail';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';

export async function GET(request: Request) {
  try {
    await verifyAdminRequest(request);
    const status = getSmtpConfigStatus();
    return NextResponse.json({ status });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const admin = await verifyAdminRequest(request);
    const body = (await request.json()) as { to?: string };
    const to = body.to?.trim() || admin.email;

    if (!to) {
      return NextResponse.json({ error: 'Recipient email is required.' }, { status: 400 });
    }

    const status = getSmtpConfigStatus();
    if (!status.configured) {
      return NextResponse.json(
        {
          error: `SMTP not configured. Missing: ${status.missing.join(', ')}`,
          status,
        },
        { status: 400 },
      );
    }

    await verifySmtpConnection();

    await sendSiteEmailRequired({
      to,
      subject: 'Bright Sprouts — SMTP test email',
      text: [
        'This is a test email from your Bright Sprouts Learning website.',
        '',
        'If you received this, SMTP is working correctly.',
        `Sent at: ${new Date().toISOString()}`,
      ].join('\n'),
    });

    return NextResponse.json({
      success: true,
      message: `Test email sent to ${to}. Check inbox and spam.`,
      status,
    });
  } catch (error) {
    console.error('SMTP test error:', error);
    const message = error instanceof Error ? error.message : 'SMTP test failed';
    return NextResponse.json(
      {
        error: message,
        status: getSmtpConfigStatus(),
      },
      { status: 400 },
    );
  }
}

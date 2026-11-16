import { NextResponse } from 'next/server';
import { enforceRateLimit } from '@/lib/rate-limit';
import { createCareerApplication, listCareerApplications } from '@/lib/career/applications';
import { isCareerPositionId } from '@/lib/career/positions';
import { getSiteContent } from '@/lib/content/get-content';
import { sendCareerApplicationNotification } from '@/lib/career/send-application-notification';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import type { CareerApplicationFormData } from '@/types/career-application-form';

export async function GET(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 },
      );
    }

    await verifyAdminRequest(request);
    const applications = await listCareerApplications();
    return NextResponse.json({ applications });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, 'career', 3, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Application system is not configured yet. Please try again later.' },
        { status: 503 },
      );
    }

    const body = (await request.json()) as Partial<CareerApplicationFormData>;

    if (!body.position || !isCareerPositionId(body.position)) {
      return NextResponse.json({ error: 'Please select a valid position.' }, { status: 400 });
    }

    const application = await createCareerApplication(body as CareerApplicationFormData);
    const siteContent = await getSiteContent();
    const notificationRecipient =
      siteContent.contact.email?.trim() || process.env.CAREER_NOTIFICATION_EMAIL?.trim();

    try {
      await sendCareerApplicationNotification(application, notificationRecipient);
    } catch (notificationError) {
      console.error('Career email notification failed:', notificationError);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your application has been submitted successfully.',
      id: application.id,
    });
  } catch (error) {
    console.error('Career application error:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to submit your application.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

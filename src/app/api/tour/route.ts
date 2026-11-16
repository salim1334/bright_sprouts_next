import { NextResponse } from 'next/server';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getSiteContent } from '@/lib/content/get-content';
import { sendSiteEmail } from '@/lib/email/send-mail';
import { isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import { createTourBooking, listTourBookings } from '@/lib/tour/bookings';
import type { TourBookingInput } from '@/types/tour-booking';

export async function GET(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Firebase Admin is not configured.' },
        { status: 500 },
      );
    }

    await verifyAdminRequest(request);
    const bookings = await listTourBookings();
    return NextResponse.json({ bookings });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, 'tour', 5, 60 * 60 * 1000);
  if (limited) return limited;

  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Booking system is not configured yet. Please try again later.' },
        { status: 503 },
      );
    }

    const body = (await request.json()) as TourBookingInput;
    const booking = await createTourBooking(body);
    const siteContent = await getSiteContent();
    const recipient =
      siteContent.contact.email?.trim() || process.env.CONTACT_NOTIFICATION_EMAIL?.trim();

    try {
      await sendSiteEmail({
        to: recipient,
        replyTo: booking.email,
        subject: `New Tour Booking: ${booking.name} — ${booking.preferredDate}`,
        text: [
          'A new tour booking was submitted.',
          '',
          `Name: ${booking.name}`,
          `Email: ${booking.email}`,
          `Phone: ${booking.phone}`,
          `Preferred date: ${booking.preferredDate}`,
          `Preferred time: ${booking.preferredTime}`,
          `Child age: ${booking.childAge || 'N/A'}`,
          '',
          `Notes: ${booking.notes || 'N/A'}`,
        ].join('\n'),
      });
    } catch (notificationError) {
      console.error('Tour booking email notification failed:', notificationError);
    }

    return NextResponse.json({
      success: true,
      message:
        'Thank you! Your tour request has been received. We will confirm your appointment soon.',
      id: booking.id,
    });
  } catch (error) {
    console.error('Tour booking error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to book your tour.';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

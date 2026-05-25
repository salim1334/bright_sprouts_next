import { getAdminFirestore, isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { TOUR_TIME_SLOTS } from '@/lib/tour/time-slots';
import type { TourBooking, TourBookingInput } from '@/types/tour-booking';

const COLLECTION = 'tourBookings';

function isWeekday(dateStr: string): boolean {
  const date = new Date(`${dateStr}T12:00:00`);
  const day = date.getDay();
  return day >= 1 && day <= 5;
}

export async function createTourBooking(input: TourBookingInput): Promise<TourBooking> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  if (
    !input.name?.trim() ||
    !input.email?.trim() ||
    !input.phone?.trim() ||
    !input.preferredDate?.trim() ||
    !input.preferredTime?.trim()
  ) {
    throw new Error('Please fill in all required fields.');
  }

  if (!TOUR_TIME_SLOTS.includes(input.preferredTime as (typeof TOUR_TIME_SLOTS)[number])) {
    throw new Error('Please select a valid time slot.');
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const preferred = new Date(`${input.preferredDate}T12:00:00`);
  if (Number.isNaN(preferred.getTime()) || preferred < today) {
    throw new Error('Please choose a future date.');
  }

  if (!isWeekday(input.preferredDate)) {
    throw new Error('Tours are available Monday through Friday only.');
  }

  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc();
  const createdAt = new Date().toISOString();

  const booking: Omit<TourBooking, 'id'> = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    preferredDate: input.preferredDate,
    preferredTime: input.preferredTime,
    childAge: input.childAge?.trim() ?? '',
    notes: input.notes?.trim() ?? '',
    status: 'new',
    createdAt,
  };

  await docRef.set(booking);
  return { id: docRef.id, ...booking };
}

export async function listTourBookings(): Promise<TourBooking[]> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  const snapshot = await db
    .collection(COLLECTION)
    .orderBy('createdAt', 'desc')
    .limit(200)
    .get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<TourBooking, 'id'>),
  }));
}

export async function updateTourBookingStatus(
  id: string,
  status: TourBooking['status'],
): Promise<void> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  await db.collection(COLLECTION).doc(id).update({ status });
}

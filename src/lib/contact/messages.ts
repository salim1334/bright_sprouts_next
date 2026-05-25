import { getAdminFirestore, isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import type { ContactMessage, ContactMessageInput } from '@/types/contact-message';

const COLLECTION = 'contactMessages';

export async function createContactMessage(input: ContactMessageInput): Promise<ContactMessage> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  if (!input.name?.trim() || !input.email?.trim() || !input.subject?.trim() || !input.message?.trim()) {
    throw new Error('All fields are required.');
  }

  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc();
  const createdAt = new Date().toISOString();

  const message: Omit<ContactMessage, 'id'> = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    subject: input.subject.trim(),
    message: input.message.trim(),
    status: 'new',
    createdAt,
  };

  await docRef.set(message);
  return { id: docRef.id, ...message };
}

export async function listContactMessages(): Promise<ContactMessage[]> {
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
    ...(doc.data() as Omit<ContactMessage, 'id'>),
  }));
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactMessage['status'],
): Promise<void> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  await db.collection(COLLECTION).doc(id).update({ status });
}

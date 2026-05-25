import { getAdminFirestore, isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import type {
  NewsletterSubscribeInput,
  NewsletterSubscriber,
} from '@/types/newsletter-subscriber';

const COLLECTION = 'newsletterSubscribers';

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function subscriberDocId(email: string): string {
  return normalizeEmail(email).replace(/\//g, '_');
}

export async function subscribeToNewsletter(
  input: NewsletterSubscribeInput,
): Promise<NewsletterSubscriber> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const email = normalizeEmail(input.email);
  if (!email) {
    throw new Error('Email is required.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc(subscriberDocId(email));
  const existing = await docRef.get();
  const now = new Date().toISOString();

  if (existing.exists) {
    const data = existing.data() as Omit<NewsletterSubscriber, 'id'>;
    if (data.status === 'active') {
      throw new Error('This email is already subscribed.');
    }

    const updated: Omit<NewsletterSubscriber, 'id'> = {
      ...data,
      status: 'active',
      updatedAt: now,
    };
    await docRef.set(updated);
    return { id: docRef.id, ...updated };
  }

  const subscriber: Omit<NewsletterSubscriber, 'id'> = {
    email,
    status: 'active',
    source: input.source?.trim() || 'footer',
    createdAt: now,
    updatedAt: now,
  };

  await docRef.set(subscriber);
  return { id: docRef.id, ...subscriber };
}

export async function listNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  const snapshot = await db
    .collection(COLLECTION)
    .orderBy('createdAt', 'desc')
    .limit(500)
    .get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<NewsletterSubscriber, 'id'>),
  }));
}

export async function updateNewsletterSubscriberStatus(
  id: string,
  status: NewsletterSubscriber['status'],
): Promise<void> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  await db.collection(COLLECTION).doc(id).update({
    status,
    updatedAt: new Date().toISOString(),
  });
}

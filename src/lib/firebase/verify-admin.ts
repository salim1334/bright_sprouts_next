import { getAuth } from 'firebase-admin/auth';
import { getAdminApp, isFirebaseAdminConfigured } from '@/lib/firebase/admin';

export async function verifyAdminRequest(request: Request) {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured on the server.');
  }

  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Error('Missing authorization token.');
  }

  const token = authHeader.slice('Bearer '.length);
  const decoded = await getAuth(getAdminApp()).verifyIdToken(token);

  const allowedEmails = (process.env.FIREBASE_ADMIN_EMAILS || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  const email = decoded.email?.toLowerCase() || '';

  if (allowedEmails.length > 0 && !allowedEmails.includes(email)) {
    throw new Error('This account is not authorized to edit site content.');
  }

  return decoded;
}

import { getAuth } from 'firebase-admin/auth';
import { getAdminAllowedEmails } from '@/lib/env/admin-sdk';
import { getAdminApp, isFirebaseAdminConfigured } from '@/lib/firebase/admin';

export async function verifyAdminRequest(request: Request) {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured on the server.');
  }

  const allowedEmails = getAdminAllowedEmails();
  if (allowedEmails.length === 0) {
    throw new Error(
      'Admin access is not configured. Set ADMIN_ALLOWED_EMAILS with at least one email.',
    );
  }

  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Error('Missing authorization token.');
  }

  const token = authHeader.slice('Bearer '.length);
  const decoded = await getAuth(getAdminApp()).verifyIdToken(token);

  const email = decoded.email?.toLowerCase() || '';
  if (!email || !allowedEmails.includes(email)) {
    throw new Error('This account is not authorized to edit site content.');
  }

  return decoded;
}

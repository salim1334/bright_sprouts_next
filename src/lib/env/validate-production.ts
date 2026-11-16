import {
  getAdminAllowedEmails,
  getAdminSdkClientEmail,
  getAdminSdkPrivateKey,
  getAdminSdkProjectId,
  isAdminSdkConfigured,
} from '@/lib/env/admin-sdk';

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/** Throws on misconfiguration when NODE_ENV is production. */
export function validateProductionEnv(): void {
  if (process.env.NODE_ENV !== 'production') {
    return;
  }

  requireEnv('NEXT_PUBLIC_SITE_URL');

  if (!isAdminSdkConfigured()) {
    throw new Error(
      'Admin SDK is not configured. Set ADMIN_SDK_PROJECT_ID, ADMIN_SDK_CLIENT_EMAIL, and ADMIN_SDK_PRIVATE_KEY (or FIREBASE_* in .env.local for local dev).',
    );
  }

  const adminEmails = getAdminAllowedEmails();
  if (adminEmails.length === 0) {
    throw new Error('ADMIN_ALLOWED_EMAILS must list at least one admin email in production.');
  }

  void getAdminSdkProjectId();
  void getAdminSdkClientEmail();
  void getAdminSdkPrivateKey();

  requireEnv('NEXT_PUBLIC_FIREBASE_API_KEY');
  requireEnv('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN');
  requireEnv('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
  requireEnv('NEXT_PUBLIC_FIREBASE_APP_ID');

  const uploadSecret = process.env.CAREER_UPLOAD_SECRET?.trim();
  if (!uploadSecret || uploadSecret.length < 32) {
    throw new Error(
      'CAREER_UPLOAD_SECRET must be set in production (at least 32 characters).',
    );
  }
}

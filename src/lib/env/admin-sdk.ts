/**
 * Firebase Admin SDK credentials.
 *
 * Use ADMIN_SDK_* in .env for Firebase Hosting deploy — Cloud Functions reserve the FIREBASE_ prefix.
 * FIREBASE_* names are still accepted in .env.local for local development.
 */

function readEnv(...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }
  return undefined;
}

export function getAdminSdkProjectId(): string | undefined {
  return readEnv('ADMIN_SDK_PROJECT_ID', 'FIREBASE_PROJECT_ID');
}

export function getAdminSdkClientEmail(): string | undefined {
  return readEnv('ADMIN_SDK_CLIENT_EMAIL', 'FIREBASE_CLIENT_EMAIL');
}

export function getAdminSdkPrivateKey(): string | undefined {
  const b64 = readEnv('ADMIN_SDK_PRIVATE_KEY_B64');
  if (b64) {
    try {
      return Buffer.from(b64, 'base64').toString('utf8').replace(/\\n/g, '\n');
    } catch {
      console.error('[admin-sdk] Failed to decode ADMIN_SDK_PRIVATE_KEY_B64');
    }
  }

  const key = readEnv('ADMIN_SDK_PRIVATE_KEY', 'FIREBASE_PRIVATE_KEY');
  if (!key) return undefined;

  const normalized = key.replace(/^["']|["']$/g, '');
  return normalized.replace(/\\n/g, '\n');
}

export function getAdminAllowedEmails(): string[] {
  return (readEnv('ADMIN_ALLOWED_EMAILS', 'FIREBASE_ADMIN_EMAILS') || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function getAdminStorageBucket(): string | undefined {
  return readEnv(
    'ADMIN_SDK_STORAGE_BUCKET',
    'FIREBASE_STORAGE_BUCKET',
    'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  );
}

export function isAdminSdkConfigured(): boolean {
  return Boolean(
    getAdminSdkProjectId() && getAdminSdkClientEmail() && getAdminSdkPrivateKey(),
  );
}

import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import {
  getAdminSdkClientEmail,
  getAdminSdkPrivateKey,
  getAdminSdkProjectId,
  getAdminStorageBucket,
  isAdminSdkConfigured,
} from '@/lib/env/admin-sdk';

const CONTENT_DOC_PATH = 'siteContent/main';

let cachedApp: ReturnType<typeof initializeApp> | null = null;

export function isFirebaseAdminConfigured(): boolean {
  return isAdminSdkConfigured();
}

export function getAdminApp() {
  if (cachedApp) return cachedApp;

  const existing = getApps();
  if (existing.length) {
    cachedApp = existing[0]!;
    return cachedApp;
  }

  const projectId = getAdminSdkProjectId();
  const clientEmail = getAdminSdkClientEmail();
  const privateKey = getAdminSdkPrivateKey();
  const storageBucket = getAdminStorageBucket();

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Firebase Admin SDK credentials are incomplete.');
  }

  if (!privateKey.includes('BEGIN PRIVATE KEY')) {
    throw new Error('Firebase Admin private key is malformed.');
  }

  cachedApp = initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
    ...(storageBucket ? { storageBucket } : {}),
  });

  return cachedApp;
}

export function getAdminFirestore() {
  return getFirestore(getAdminApp());
}

export { CONTENT_DOC_PATH };

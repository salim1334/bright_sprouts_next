import { randomUUID } from 'crypto';
import { existsSync, readdirSync } from 'fs';
import { join } from 'path';
import { getStorage } from 'firebase-admin/storage';
import { getAdminStorageBucket as resolveAdminStorageBucket } from '@/lib/env/admin-sdk';
import { getAdminApp, getAdminFirestore } from '@/lib/firebase/admin';
import { MEDIA_COLLECTION } from '@/lib/media/constants';
import type { MediaLibraryItem } from '@/types/media-library';

export function getStorageBucketName(): string {
  const bucket = resolveAdminStorageBucket();

  if (!bucket) {
    throw new Error(
      'Storage bucket not configured. Set ADMIN_SDK_STORAGE_BUCKET or NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET in .env.local'
    );
  }

  return bucket;
}

export function getAdminStorageBucket() {
  return getStorage(getAdminApp()).bucket(getStorageBucketName());
}

function buildFirebaseDownloadUrl(bucketName: string, storagePath: string, token: string) {
  const encodedPath = encodeURIComponent(storagePath);
  return `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodedPath}?alt=media&token=${token}`;
}

interface UploadImageInput {
  buffer: Buffer;
  fileName: string;
  contentType: string;
  folder: string;
  uploadedBy: string;
}

export async function uploadImageToLibrary({
  buffer,
  fileName,
  contentType,
  folder,
  uploadedBy,
}: UploadImageInput): Promise<MediaLibraryItem> {
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `${folder}/${Date.now()}-${safeName}`;
  const downloadToken = randomUUID();

  const bucket = getAdminStorageBucket();
  const fileRef = bucket.file(storagePath);

  await fileRef.save(buffer, {
    metadata: {
      contentType: contentType || 'application/octet-stream',
      metadata: {
        firebaseStorageDownloadTokens: downloadToken,
      },
    },
  });

  const url = buildFirebaseDownloadUrl(bucket.name, storagePath, downloadToken);

  const db = getAdminFirestore();
  const docRef = db.collection(MEDIA_COLLECTION).doc();
  const item: MediaLibraryItem = {
    id: docRef.id,
    url,
    fileName: safeName,
    folder,
    uploadedAt: new Date().toISOString(),
    uploadedBy,
  };

  await docRef.set(item);
  return item;
}

export function getPublicMediaItems(): MediaLibraryItem[] {
  const imagesDir = join(process.cwd(), 'public', 'images');
  if (!existsSync(imagesDir)) return [];

  return readdirSync(imagesDir)
    .filter((fileName) => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName))
    .sort()
    .map((fileName) => ({
      id: `static-${fileName}`,
      url: `/images/${fileName}`,
      fileName,
      folder: 'site-assets',
      uploadedAt: '1970-01-01T00:00:00.000Z',
      uploadedBy: 'site',
    }));
}

export async function listMediaLibrary(): Promise<MediaLibraryItem[]> {
  const db = getAdminFirestore();
  const snapshot = await db
    .collection(MEDIA_COLLECTION)
    .orderBy('uploadedAt', 'desc')
    .get();

  const uploaded = snapshot.docs.map((doc) => doc.data() as MediaLibraryItem);
  const uploadedUrls = new Set(uploaded.map((item) => item.url));
  const staticItems = getPublicMediaItems().filter((item) => !uploadedUrls.has(item.url));

  return [...uploaded, ...staticItems];
}

export async function deleteMediaItem(id: string): Promise<void> {
  if (id.startsWith('static-')) {
    throw new Error('Built-in site images cannot be deleted from the library.');
  }

  const db = getAdminFirestore();
  const docRef = db.collection(MEDIA_COLLECTION).doc(id);
  const snapshot = await docRef.get();

  if (!snapshot.exists) return;

  const item = snapshot.data() as MediaLibraryItem;
  const bucket = getAdminStorageBucket();

  try {
    if (item.url.includes('firebasestorage.googleapis.com')) {
      const url = new URL(item.url);
      const pathMatch = url.pathname.match(/\/o\/(.+)$/);
      if (pathMatch) {
        const storagePath = decodeURIComponent(pathMatch[1]);
        await bucket.file(storagePath).delete({ ignoreNotFound: true });
      }
    } else if (item.url.includes('storage.googleapis.com')) {
      const url = new URL(item.url);
      const pathParts = url.pathname.replace(/^\//, '').split('/');
      if (pathParts[0] === bucket.name) {
        const storagePath = pathParts.slice(1).join('/');
        await bucket.file(storagePath).delete({ ignoreNotFound: true });
      }
    }
  } catch {
    // Storage cleanup is best-effort; Firestore record is still removed.
  }

  await docRef.delete();
}

export function isStaticMediaItem(id: string): boolean {
  return id.startsWith('static-');
}

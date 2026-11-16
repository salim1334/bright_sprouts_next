import { unstable_cache } from 'next/cache';
import { DEFAULT_SITE_CONTENT, mergeWithDefaults } from '@/lib/content/default-content';
import { CONTENT_DOC_PATH, getAdminFirestore, isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import type { SiteContent } from '@/types/site-content';

/** Bust this tag from PUT /api/content so theme and CMS text update without redeploying. */
export const SITE_CONTENT_CACHE_TAG = 'site-content';

async function fetchSiteContentFromFirestore(): Promise<SiteContent> {
  if (!isFirebaseAdminConfigured()) {
    return DEFAULT_SITE_CONTENT;
  }

  try {
    const db = getAdminFirestore();
    const snapshot = await db.doc(CONTENT_DOC_PATH).get();

    if (!snapshot.exists) {
      return DEFAULT_SITE_CONTENT;
    }

    return mergeWithDefaults(snapshot.data() as Partial<SiteContent>);
  } catch (error) {
    console.error('Failed to load site content from Firestore:', error);
    return DEFAULT_SITE_CONTENT;
  }
}

export const getSiteContent = unstable_cache(
  fetchSiteContentFromFirestore,
  [SITE_CONTENT_CACHE_TAG],
  { tags: [SITE_CONTENT_CACHE_TAG], revalidate: 60 },
);

export async function saveSiteContent(content: SiteContent): Promise<void> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  const payload: SiteContent = {
    ...content,
    team: {
      title: content.team.title,
      heading: content.team.heading,
      description: content.team.description,
      mainImage: content.team.mainImage,
      highlights: content.team.highlights,
    },
  };

  await db.doc(CONTENT_DOC_PATH).set(
    { ...payload, updatedAt: new Date().toISOString() },
    { merge: true },
  );
}

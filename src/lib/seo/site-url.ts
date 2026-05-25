import { DEFAULT_SITE_CONTENT } from '@/lib/content/default-content';

/** Canonical site origin (no trailing slash). */
export function getSiteUrl(override?: string): string {
  const raw =
    override?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    DEFAULT_SITE_CONTENT.seo.siteUrl;

  return raw.replace(/\/$/, '');
}

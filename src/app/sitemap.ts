import type { MetadataRoute } from 'next';
import { getSiteContent } from '@/lib/content/get-content';
import { getSiteUrl } from '@/lib/seo/site-url';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getSiteContent();
  const baseUrl = getSiteUrl(content.seo.siteUrl);
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  if (content.career.enabled) {
    entries.push({
      url: `${baseUrl}/career`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  return entries;
}

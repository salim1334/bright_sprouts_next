import { getSiteContent } from '@/lib/content/get-content';
import { buildLocalBusinessJsonLd } from '@/lib/seo/json-ld';
import { getSiteUrl } from '@/lib/seo/site-url';
import HomePageClient from './HomePageClient';
import type { Metadata } from 'next';

/** Refresh CMS content from Firestore without redeploying. */
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl(content.seo.siteUrl);
  const ogImage = content.hero.slides[0]?.backgroundImage || '/images/slide1.jpg';

  return {
    title: { absolute: content.seo.title },
    description: content.seo.description,
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      url: siteUrl,
      siteName: 'Bright Sprouts Learning',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: content.seo.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.seo.title,
      description: content.seo.description,
      images: [ogImage],
    },
  };
}

export default async function HomePage() {
  const content = await getSiteContent();
  const jsonLd = buildLocalBusinessJsonLd(content);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient content={content} />
    </>
  );
}

import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/content/get-content';
import { getSiteUrl } from '@/lib/seo/site-url';
import CareerApplyPage from '@/components/career/CareerApplyPage';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl(content.seo.siteUrl);
  const title = 'Careers';
  const description =
    content.career.description ||
    'Join the Bright Sprouts Learning team. View open positions and apply online.';

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/career`,
    },
    openGraph: {
      title: `${title} | Bright Sprouts Learning`,
      description,
      url: `${siteUrl}/career`,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${title} | Bright Sprouts Learning`,
      description,
    },
  };
}

export default async function CareerPage() {
  const content = await getSiteContent();
  return <CareerApplyPage content={content} />;
}

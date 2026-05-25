import type { SiteContent } from '@/types/site-content';
import { getSiteUrl } from '@/lib/seo/site-url';

export function buildLocalBusinessJsonLd(content: SiteContent) {
  const siteUrl = getSiteUrl(content.seo.siteUrl);

  return {
    '@context': 'https://schema.org',
    '@type': 'ChildCare',
    name: 'Bright Sprouts Learning',
    description: content.seo.description,
    url: siteUrl,
    telephone: content.contact.phone,
    email: content.contact.email,
    image: `${siteUrl}/images/slide1.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2101 North Ursula Street',
      addressLocality: 'Aurora',
      addressRegion: 'CO',
      postalCode: '80045',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: content.contact.mapLat,
      longitude: content.contact.mapLng,
    },
    hasMap: content.contact.mapsUrl,
    areaServed: ['Aurora', 'Stapleton', 'Central Park', 'Colorado'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '19:00',
      },
    ],
  };
}

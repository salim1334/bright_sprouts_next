import type { Metadata } from 'next';
import Script from 'next/script';
import { getThemeStylesheetHref } from '@/lib/content/themes';
import { DEFAULT_SITE_CONTENT } from '@/lib/content/default-content';
import { getSiteContent } from '@/lib/content/get-content';
import { getSiteUrl } from '@/lib/seo/site-url';
import './globals.css';

/** Keep theme/CSS in sync with Firestore (invalidated when admin saves content). */
export const revalidate = 60;

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: DEFAULT_SITE_CONTENT.seo.title,
    template: '%s | Bright Sprouts Learning',
  },
  description: DEFAULT_SITE_CONTENT.seo.description,
  keywords: [
    'daycare Aurora Colorado',
    'childcare Aurora',
    'infant daycare',
    'toddler program',
    'early learning center',
    'Fitzsimons daycare',
    'Bright Sprouts Learning',
  ],
  authors: [{ name: 'Bright Sprouts Learning' }],
  openGraph: {
    title: DEFAULT_SITE_CONTENT.seo.title,
    description: DEFAULT_SITE_CONTENT.seo.description,
    url: siteUrl,
    siteName: 'Bright Sprouts Learning',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/slide1.jpg',
        width: 1200,
        height: 630,
        alt: 'Bright Sprouts Learning daycare in Aurora, Colorado',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SITE_CONTENT.seo.title,
    description: DEFAULT_SITE_CONTENT.seo.description,
    images: ['/images/slide1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { theme } = await getSiteContent();

  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Lato:400,700,800%7CAlegreya+Sans:700,900"
          rel="stylesheet"
        />
        <link
          rel="apple-touch-icon"
          sizes="72x72"
          href="/images/favicon-32x32.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="114x114"
          href="/images/favicon-32x32.png"
        />
        <link rel="shortcut icon" href="/images/favicon-32x32.png" type="image/x-icon" />
        <link
          id="site-theme-stylesheet"
          rel="stylesheet"
          href={getThemeStylesheetHref(theme)}
        />
      </head>
      <body
        id="page-top"
        className="full"
        data-bs-spy="scroll"
        data-bs-target=".navbar-nav"
        data-bs-offset="75"
      >
        {children}
        <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

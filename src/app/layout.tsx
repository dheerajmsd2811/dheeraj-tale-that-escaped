import type { Metadata, Viewport } from 'next';
import { PROFILE, CORE_FAQS } from '@/data/portfolio';
import { getSiteUrl } from '@/data/blog';
import './globals.css';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Dheeraj Kumar — The Tale That Escaped Its Book',
  description:
    'Interactive 9-chapter animated fantasy portfolio of Dheeraj Kumar, a Web Developer & UI/UX Designer in Bengaluru with 5+ years and 100+ live websites.',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: 'Dheeraj Kumar — The Tale That Escaped Its Book',
    description:
      'Enter an impossible library, meet INK, and uncover the story behind Dheeraj Kumar’s design, Shopify, WordPress, and web engineering craft.',
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: '#12081a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Dheeraj Kumar — The Tale That Escaped Its Book',
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: PROFILE.name,
        jobTitle: PROFILE.role,
        url: siteUrl,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
        sameAs: PROFILE.socials.map((s) => s.url),
      },
      {
        '@type': 'FAQPage',
        mainEntity: CORE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

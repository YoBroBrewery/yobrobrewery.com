import type { Metadata } from 'next';
import { Oswald, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Footer from '@/components/ui/Footer';
import Navbar from '@/components/ui/Navbar';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { SITE_INFO, TEAM_MEMBERS } from '@/data/brewery';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    default: `${SITE_INFO.name} | Small-Batch Craft Beer in ${SITE_INFO.city}`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description: SITE_INFO.description,
  keywords: [
    'Yo Bro Brewery',
    'Fountain Hills brewery',
    'Arizona craft beer',
    'small-batch craft beer',
    'craft brewery Fountain Hills AZ',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_INFO.url,
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
    description: SITE_INFO.description,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 896,
        height: 1200,
        alt: 'Freshly poured amber craft beer in a tulip glass from Yo Bro Brewery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
    description: SITE_INFO.description,
    images: [SITE_INFO.ogImage],
  },
};

const breweryJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Brewery',
  name: SITE_INFO.name,
  url: SITE_INFO.url,
  description: SITE_INFO.description,
  image: `${SITE_INFO.url}${SITE_INFO.ogImage}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Fountain Hills',
    addressRegion: 'AZ',
    addressCountry: 'US',
  },
  founder: TEAM_MEMBERS.map((member) => ({
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role,
  })),
  sameAs: [
    SITE_INFO.socials.instagram.href,
    SITE_INFO.socials.youtube.href,
    SITE_INFO.socials.github.href,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-charcoal font-sans text-cream antialiased selection:bg-brand-red/30 selection:text-cream">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-gold focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-charcoal focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breweryJsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

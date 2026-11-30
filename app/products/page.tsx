import type { Metadata } from 'next';
import { SITE_INFO } from '@/data/brewery';
import { TapListExperience } from '@/components/products/TapListExperience';

export const metadata: Metadata = {
  title: 'Our Beers & Brewhouse',
  description:
    'Explore Yo Bro Brewery’s small-batch tap list — filter by On Tap, Small Batch, or In the Fermentor, inspect malt and hop specs, and browse real photos from our Fountain Hills brewhouse.',
  openGraph: {
    title: `Our Beers & Brewhouse | ${SITE_INFO.name}`,
    description:
      'Filterable small-batch tap list, recipe tasting notes, and real brewhouse photography from Yo Bro Brewery in Fountain Hills, Arizona.',
    url: `${SITE_INFO.url}/products`,
    images: [
      {
        url: '/yb_first_beer.webp',
        width: 756,
        height: 1008,
        alt: 'Yo Bro Brewery Batch #1 Desert Amber ale',
      },
    ],
  },
};

export default function ProductsPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="border-b border-charcoal-border bg-charcoal-surface/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Tap List &amp; Brewhouse &middot; {SITE_INFO.city}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-cream sm:text-5xl lg:text-6xl">
            Our Small-Batch Beers
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Every batch is brewed, measured, and cold-conditioned in small runs.
            Filter what&apos;s pouring now, inspect our malt and hop bills, and
            step inside the brewhouse.
          </p>
        </div>
      </section>

      <TapListExperience />
    </main>
  );
}

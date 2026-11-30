import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description:
    'This tap ran dry. Head back to Yo Bro Brewery to explore our small-batch beers and meet the brewers.',
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="craft-panel mx-auto max-w-xl rounded-2xl p-8 text-center sm:p-12">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
          404 &middot; Tap Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-cream sm:text-5xl">
          Looks Like This Keg Kicked
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The page you&apos;re looking for isn&apos;t on tap right now. Pour
          yourself a fresh start from our home page or check out what&apos;s
          currently conditioning in the brewhouse.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-brand-red-deep px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
          >
            Back to Home
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-charcoal-border bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
          >
            Explore Our Beers
          </Link>
        </div>
      </div>
    </main>
  );
}

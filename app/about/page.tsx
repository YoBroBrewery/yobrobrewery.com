import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_INFO, TEAM_MEMBERS } from '@/data/brewery';
import { cn } from '@/utils/cn';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Vincent Tereso, Nicolas DeAssis, and Jason Michelson — the three friends and co-founders behind Yo Bro Brewery in Fountain Hills, Arizona.',
  openGraph: {
    title: `Meet the Brewers | ${SITE_INFO.name}`,
    description:
      'Three friends uniting fermentation art, brew-day organization, and scientific iteration at Yo Bro Brewery in Fountain Hills, Arizona.',
    url: `${SITE_INFO.url}/about`,
    images: [
      {
        url: '/yb_fermentor.webp',
        width: 756,
        height: 1008,
        alt: 'Yo Bro Brewery stainless conical fermentor and glycol chiller',
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="border-b border-charcoal-border bg-charcoal-surface/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
            The Crew &middot; {SITE_INFO.location}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-cream sm:text-5xl lg:text-6xl">
            Meet the Brewers
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Yo Bro Brewery started as three friends building something real from
            scratch — combining respect for classic ingredients, disciplined
            brew-day execution, and an obsession with never settling for
            &ldquo;good enough.&rdquo;
          </p>
        </div>
      </section>

      <section
        aria-labelledby="founders-heading"
        className="py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="founders-heading" className="sr-only">
            Founding Brewers
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="craft-panel flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={cn('object-cover', member.imagePosition)}
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-cream">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">
                      {member.role}
                    </p>
                    <p className="mt-1 text-sm text-muted">{member.focus}</p>
                  </div>

                  <blockquote className="mt-5 border-l-2 border-brand-red/80 pl-4 text-left text-sm leading-relaxed text-cream-soft">
                    <p>&ldquo;{member.quote}&rdquo;</p>
                  </blockquote>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-charcoal-border bg-charcoal-surface p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Taste the Process
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-cream sm:text-3xl">
                See What&apos;s Conditioning Now
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Browse our current small-batch tap list, explore our malt and
                hop notes, or join release alerts for the next pour.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-brand-red-deep px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
              >
                Explore Our Beers
              </Link>
              <Link
                href="/#updates"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-charcoal-border bg-charcoal px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
              >
                Release Updates
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

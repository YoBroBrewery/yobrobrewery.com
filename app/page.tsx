import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BEERS, BREWING_PILLARS, SITE_INFO } from '@/data/brewery';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ReleaseUpdatesForm } from '@/components/home/ReleaseUpdatesForm';
import { cn } from '@/utils/cn';

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | Small-Batch Craft Beer in ${SITE_INFO.city}`,
  description: SITE_INFO.description,
  openGraph: {
    title: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
    description: SITE_INFO.description,
    url: SITE_INFO.url,
    images: [
      {
        url: SITE_INFO.ogImage,
        width: 756,
        height: 1008,
        alt: 'Freshly poured amber craft beer in a tulip glass from Yo Bro Brewery',
      },
    ],
  },
};

export default function Home() {
  const featuredBeers = BEERS.filter((beer) => beer.featured).slice(0, 3);

  return (
    <main id="main-content" className="flex-1">
      {/* Split Hero */}
      <section className="relative overflow-hidden border-b border-charcoal-border">
        <div
          aria-hidden="true"
          className="warm-spotlight pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold sm:text-sm">
                {SITE_INFO.location} &middot; Independent Small-Batch Brewing
              </p>

              <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.98] tracking-tight text-cream sm:text-6xl lg:text-7xl">
                Yo Bro Brewery
                <span className="mt-2.5 block text-2xl font-medium tracking-[0.03em] text-brand-gold sm:text-3xl lg:text-4xl">
                  Small-Batch Craft, Dialed by Science.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-soft sm:text-lg">
                Three friends in {SITE_INFO.location} chasing cleaner malts,
                brighter hops, and tighter fermentation control — brewing
                small-batch ales and lagers crafted to pour with good company.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-brand-red-deep px-7 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
                >
                  Explore Our Beers
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-charcoal-border bg-charcoal-surface px-7 py-3 text-sm font-semibold tracking-wide text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
                >
                  Meet the Brewers
                </Link>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-charcoal-border pt-6">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    Origin
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-cream sm:text-xl">
                    Arizona
                  </dd>
                </div>
                <div className="border-l border-charcoal-border pl-4">
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    Cold Crash
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-cream sm:text-xl">
                    34&deg;F Glycol
                  </dd>
                </div>
                <div className="border-l border-charcoal-border pl-4">
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    Batch Size
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-cream sm:text-xl">
                    Small Batch
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal-surface shadow-2xl">
                  <Image
                    src="/yb_beer_glass.webp"
                    alt="Glowing amber Yo Bro Brewery craft beer with dense creamy foam in a tulip glass on a kegerator drip tray"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[50%_50%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                        Fresh Draft Pour
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-cream">
                        Golden-Amber Clarity &middot; Fountain Hills Tap
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brews 3-Card Strip */}
      <section
        aria-labelledby="featured-brews-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                From the Brewhouse
              </p>
              <h2
                id="featured-brews-heading"
                className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-cream sm:text-4xl"
              >
                Featured Brews
              </h2>
            </div>

            <Link
              href="/products"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-brand-gold transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
            >
              <span>View Full Tap List ({BEERS.length})</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredBeers.map((beer) => (
              <article
                key={beer.id}
                className="craft-panel group flex flex-col overflow-hidden rounded-xl transition-colors hover:border-brand-gold/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                  <Image
                    src={beer.image}
                    alt={beer.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={cn(
                      'object-cover transition-transform duration-500 group-hover:scale-105',
                      beer.imagePosition
                    )}
                  />
                  <div className="absolute left-3 top-3">
                    <StatusBadge status={beer.status} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-muted">
                    <span>{beer.style}</span>
                    <span>{beer.batchCode}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-cream">
                    {beer.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {beer.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-charcoal-border pt-4">
                    <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-cream-soft">
                      <span>ABV {beer.abv}</span>
                      <span className="text-charcoal-border">&bull;</span>
                      <span>{beer.ibu} IBU</span>
                    </div>

                    <Link
                      href={`/products?beer=${beer.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-gold transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
                    >
                      <span>Tasting Notes</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Brew Craft & Process Band */}
      <section
        aria-labelledby="how-we-brew-heading"
        className="border-y border-charcoal-border bg-charcoal-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                Craft &amp; Process
              </p>
              <h2
                id="how-we-brew-heading"
                className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-cream sm:text-4xl"
              >
                How We Brew
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Great beer sits right where art meets measurement. Every batch
                goes through tight temperature control, honest sensory testing,
                and relentless refinement before it ever hits a tap.
              </p>

              <ol className="mt-8 divide-y divide-charcoal-border border-y border-charcoal-border">
                {BREWING_PILLARS.map((pillar) => (
                  <li key={pillar.step} className="py-5">
                    <div className="flex items-start gap-4">
                      <span className="font-display text-lg font-bold tracking-wider text-brand-gold">
                        {pillar.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-cream">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-gold transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
                >
                  <span>Read the Founders&apos; Stories</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <figure className="overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/yb_fermentor.webp"
                    alt="Ss Brewtech 304 stainless conical fermentor and digital glycol chiller controlling cold-crash temperatures"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-[50%_45%]"
                  />
                </div>
                <figcaption className="border-t border-charcoal-border px-4 py-3.5 text-xs leading-relaxed text-muted">
                  <strong className="font-semibold text-cream">
                    Precision Cold Side:
                  </strong>{' '}
                  Jacketed 304 stainless conical unitank paired with digital
                  glycol temperature control.
                </figcaption>
              </figure>

              <figure className="flex flex-col justify-between overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal">
                <div className="relative aspect-[4/3] w-full sm:flex-1 sm:aspect-auto sm:min-h-[280px]">
                  <Image
                    src="/yb_brews.webp"
                    alt="Chilled amber small-batch bottles sealed with color-coded red, green, and gold crown caps"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-[50%_50%]"
                  />
                </div>
                <figcaption className="border-t border-charcoal-border px-4 py-3.5 text-xs leading-relaxed text-muted">
                  <strong className="font-semibold text-cream">
                    Split-Batch Trials:
                  </strong>{' '}
                  Color-coded crown caps let us compare yeast strains and hop
                  schedules side by side.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Release Updates & Social Follow Band */}
      <ReleaseUpdatesForm />
    </main>
  );
}

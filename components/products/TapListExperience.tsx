'use client';

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AiOutlineClose,
  AiOutlineLeft,
  AiOutlineRight,
} from 'react-icons/ai';
import {
  BEERS,
  BEER_STATUS_FILTERS,
  GALLERY_PHOTOS,
  type Beer,
  type BeerStatus,
} from '@/data/brewery';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/utils/cn';

type StatusFilter = 'All' | BeerStatus;

function subscribeToPopState(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

function getBeerQuerySnapshot() {
  return new URLSearchParams(window.location.search).get('beer');
}

function getBeerQueryServerSnapshot() {
  return null;
}

export function TapListExperience() {
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('All');
  const [manualSelectedBeer, setManualSelectedBeer] = useState<Beer | null>(
    null
  );
  const [dismissedQueryBeerId, setDismissedQueryBeerId] = useState<
    string | null
  >(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const queryBeerId = useSyncExternalStore(
    subscribeToPopState,
    getBeerQuerySnapshot,
    getBeerQueryServerSnapshot
  );

  const selectedBeer =
    manualSelectedBeer ??
    (queryBeerId && queryBeerId !== dismissedQueryBeerId
      ? (BEERS.find((item) => item.id === queryBeerId) ?? null)
      : null);

  const beerModalCloseRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filteredBeers =
    activeFilter === 'All'
      ? BEERS
      : BEERS.filter((beer) => beer.status === activeFilter);

  const countForFilter = (filter: StatusFilter) =>
    filter === 'All'
      ? BEERS.length
      : BEERS.filter((beer) => beer.status === filter).length;

  const openBeerModal = (
    beer: Beer,
    triggerElement?: HTMLElement | null
  ) => {
    lastFocusedRef.current =
      triggerElement ?? (document.activeElement as HTMLElement | null);
    setManualSelectedBeer(beer);
  };

  const closeBeerModal = useCallback(() => {
    setManualSelectedBeer(null);
    if (queryBeerId) {
      setDismissedQueryBeerId(queryBeerId);
    }
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, [queryBeerId]);

  const openLightbox = (
    index: number,
    triggerElement?: HTMLElement | null
  ) => {
    lastFocusedRef.current =
      triggerElement ?? (document.activeElement as HTMLElement | null);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!selectedBeer && lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (selectedBeer) {
      requestAnimationFrame(() => beerModalCloseRef.current?.focus());
    } else if (lightboxIndex !== null) {
      requestAnimationFrame(() => lightboxCloseRef.current?.focus());
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (selectedBeer) {
          closeBeerModal();
        } else if (lightboxIndex !== null) {
          closeLightbox();
        }
        return;
      }

      if (lightboxIndex !== null) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
          );
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          setLightboxIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedBeer, lightboxIndex, closeBeerModal, closeLightbox]);

  const activePhoto =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <>
      {/* Filterable Tap List Section */}
      <section aria-labelledby="tap-list-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                id="tap-list-heading"
                className="font-display text-2xl font-bold uppercase tracking-tight text-cream sm:text-3xl"
              >
                Small-Batch Tap List
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Select any brew to inspect its malt bill, hop schedule, and full
                tasting notes.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter beers by status"
              className="flex flex-wrap gap-2"
            >
              {BEER_STATUS_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                const count = countForFilter(filter);
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={cn(
                      'inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal',
                      isSelected
                        ? 'border-brand-gold bg-brand-gold text-charcoal'
                        : 'border-charcoal-border bg-charcoal-surface text-cream hover:border-brand-gold/60 hover:text-brand-gold'
                    )}
                  >
                    <span>{filter}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 text-xs',
                        isSelected
                          ? 'bg-charcoal/15 text-charcoal'
                          : 'bg-charcoal text-muted'
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBeers.map((beer) => (
              <motion.article
                key={beer.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="craft-panel group flex flex-col overflow-hidden rounded-xl transition-colors hover:border-brand-gold/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                  <Image
                    src={beer.image}
                    alt={beer.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

                  <dl className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-charcoal-border bg-charcoal/70 px-3.5 py-2.5 text-xs">
                    <div>
                      <dt className="uppercase tracking-wider text-muted">
                        ABV
                      </dt>
                      <dd className="mt-0.5 font-display text-base font-semibold text-cream">
                        {beer.abv}
                      </dd>
                    </div>
                    <div className="border-l border-charcoal-border pl-3">
                      <dt className="uppercase tracking-wider text-muted">
                        IBU
                      </dt>
                      <dd className="mt-0.5 font-display text-base font-semibold text-cream">
                        {beer.ibu}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={(event) => openBeerModal(beer, event.currentTarget)}
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-charcoal-border bg-charcoal px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-brand-gold hover:bg-charcoal-elevated hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
                  >
                    Tasting Notes &amp; Specs
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Photo Brewhouse Gallery */}
      <section
        aria-labelledby="brewhouse-gallery-heading"
        className="border-t border-charcoal-border bg-charcoal-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
              Real Photography &middot; Zero Stock
            </p>
            <h2
              id="brewhouse-gallery-heading"
              className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-cream sm:text-4xl"
            >
              Inside the Brewhouse
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Six snapshots from our brew days — from Batch #1 and keg-hopped
              trials to glycol-controlled unitank fermentation. Click any photo
              to inspect in full screen.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_PHOTOS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={(event) => openLightbox(index, event.currentTarget)}
                className="group flex flex-col overflow-hidden rounded-xl border border-charcoal-border bg-charcoal text-left transition-colors hover:border-brand-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={cn(
                      'object-cover transition-transform duration-500 group-hover:scale-105',
                      photo.objectPosition
                    )}
                  />
                </div>
                <div className="flex-1 p-4">
                  <p className="font-display text-lg font-semibold uppercase tracking-wide text-cream transition-colors group-hover:text-brand-gold">
                    {photo.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Beer Tasting Notes Modal */}
      <AnimatePresence>
        {selectedBeer && (
          <motion.div
            key="beer-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeBeerModal();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="beer-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-charcoal-border bg-charcoal-surface shadow-2xl"
            >
              <button
                ref={beerModalCloseRef}
                type="button"
                onClick={closeBeerModal}
                aria-label="Close tasting notes"
                className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-border bg-charcoal/90 text-xl text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              >
                <AiOutlineClose aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative aspect-[4/3] w-full bg-charcoal md:col-span-5 md:aspect-auto md:min-h-[380px]">
                  <Image
                    src={selectedBeer.image}
                    alt={selectedBeer.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 320px"
                    className={cn('object-cover', selectedBeer.imagePosition)}
                  />
                </div>

                <div className="p-6 sm:p-7 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 pr-10">
                    <StatusBadge status={selectedBeer.status} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {selectedBeer.batchCode}
                    </span>
                  </div>

                  <h3
                    id="beer-modal-title"
                    className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-cream"
                  >
                    {selectedBeer.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-gold">
                    {selectedBeer.style}
                  </p>

                  <dl className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-charcoal-border bg-charcoal p-3.5 text-xs">
                    <div>
                      <dt className="uppercase tracking-wider text-muted">
                        ABV
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-semibold text-cream">
                        {selectedBeer.abv}
                      </dd>
                    </div>
                    <div className="border-l border-charcoal-border pl-3">
                      <dt className="uppercase tracking-wider text-muted">
                        IBU
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-semibold text-cream">
                        {selectedBeer.ibu}
                      </dd>
                    </div>
                    <div className="border-l border-charcoal-border pl-3">
                      <dt className="uppercase tracking-wider text-muted">
                        Yeast
                      </dt>
                      <dd className="mt-0.5 text-xs font-semibold leading-snug text-cream">
                        {selectedBeer.yeast}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 space-y-4">
                    <div>
                      <h4 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                        Tasting Notes
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-cream-soft">
                        {selectedBeer.tastingNotes}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <h4 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                          Malt Bill
                        </h4>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {selectedBeer.malts.map((malt) => (
                            <li
                              key={malt}
                              className="rounded-md border border-charcoal-border bg-charcoal px-2.5 py-1 text-xs text-cream-soft"
                            >
                              {malt}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                          Hop Schedule
                        </h4>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {selectedBeer.hops.map((hop) => (
                            <li
                              key={hop}
                              className="rounded-md border border-charcoal-border bg-charcoal px-2.5 py-1 text-xs text-cream-soft"
                            >
                              {hop}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-lg border-l-2 border-brand-red bg-charcoal/80 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Brewer&apos;s Note
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-cream-soft">
                        {selectedBeer.brewerNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard-Navigable Gallery Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Brewhouse photo ${lightboxIndex + 1} of ${GALLERY_PHOTOS.length}: ${activePhoto.title}`}
          >
            <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal-surface shadow-2xl">
              <div className="flex items-center justify-between border-b border-charcoal-border px-4 py-3 sm:px-6">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-brand-gold">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length} &middot;{' '}
                  <span className="text-cream">{activePhoto.title}</span>
                </p>
                <button
                  ref={lightboxCloseRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo lightbox"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-charcoal-border bg-charcoal text-lg text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  <AiOutlineClose aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[55vh] max-h-[600px] min-h-[280px] w-full bg-charcoal">
                <Image
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              <div className="flex flex-col gap-4 border-t border-charcoal-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-sm leading-relaxed text-cream-soft">
                  {activePhoto.caption}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                          GALLERY_PHOTOS.length
                      )
                    }
                    aria-label="Previous photo"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-charcoal-border bg-charcoal text-lg text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                  >
                    <AiOutlineLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % GALLERY_PHOTOS.length
                      )
                    }
                    aria-label="Next photo"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-charcoal-border bg-charcoal text-lg text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                  >
                    <AiOutlineRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

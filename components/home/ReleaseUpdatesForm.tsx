'use client';

import React, { useState } from 'react';
import { AiOutlineInstagram } from 'react-icons/ai';
import { FaYoutube } from 'react-icons/fa';
import { SITE_INFO } from '@/data/brewery';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ReleaseUpdatesForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address to join release updates.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (for example, brewer@example.com).');
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      id="updates"
      aria-labelledby="updates-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="craft-panel relative overflow-hidden rounded-2xl p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
                Small-Batch Drops &middot; {SITE_INFO.city}
              </p>
              <h2
                id="updates-heading"
                className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-cream sm:text-4xl"
              >
                Get Release Updates
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                Every keg and bottled split-batch is brewed in limited runs.
                Sign up to hear when fresh pours hit the tap list, or follow
                along on brew days.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.socials.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-charcoal-border bg-charcoal px-4 py-2.5 text-sm font-medium text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
                >
                  <AiOutlineInstagram className="text-lg" aria-hidden="true" />
                  <span>Follow {SITE_INFO.socials.instagram.handle}</span>
                </a>
                <a
                  href={SITE_INFO.socials.youtube.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-charcoal-border bg-charcoal px-4 py-2.5 text-sm font-medium text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
                >
                  <FaYoutube className="text-lg" aria-hidden="true" />
                  <span>Watch {SITE_INFO.socials.youtube.handle}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              {submittedEmail ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#2C6B43] bg-[#122419]/85 p-6"
                >
                  <p className="font-display text-lg font-semibold uppercase tracking-wide text-[#86EFAC]">
                    You&apos;re on the Tap Alert List
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cream-soft">
                    Thanks for checking in with{' '}
                    <span className="font-semibold text-cream">
                      {submittedEmail}
                    </span>
                    . Follow us on Instagram or YouTube above for live brew-day
                    pours while we roll out automated release alerts.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-charcoal-border bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                  >
                    Use Another Email
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl border border-charcoal-border bg-charcoal/80 p-5 sm:p-6"
                >
                  <label
                    htmlFor="release-updates-email"
                    className="block text-sm font-semibold text-cream"
                  >
                    Email address
                  </label>
                  <p
                    id="release-updates-help"
                    className="mt-1 text-xs text-muted"
                  >
                    Small-batch release notes only — no spam, ever. Must be 21+.
                  </p>

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <input
                      id="release-updates-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@example.com"
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={
                        error
                          ? 'release-updates-error release-updates-help'
                          : 'release-updates-help'
                      }
                      className="min-h-[46px] flex-1 rounded-md border border-charcoal-border bg-charcoal-surface px-4 py-2.5 text-sm text-cream placeholder:text-muted-dark focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-md bg-brand-gold px-6 py-2.5 text-sm font-bold text-charcoal transition-colors hover:bg-brand-gold-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
                    >
                      Notify Me
                    </button>
                  </div>

                  {error && (
                    <p
                      id="release-updates-error"
                      role="alert"
                      className="mt-2.5 text-xs font-medium text-[#FCA5A5]"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

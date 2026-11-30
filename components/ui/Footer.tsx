import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AiOutlineInstagram } from 'react-icons/ai';
import { FaGithub, FaYoutube } from 'react-icons/fa';
import logo from '@/app/icon.svg';
import { SITE_INFO } from '@/data/brewery';

const EXPLORE_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Our Beers & Brewhouse' },
  { href: '/about', label: 'Meet the Brewers' },
  { href: '/#updates', label: 'Release Updates' },
] as const;

const SOCIAL_LINKS = [
  {
    name: SITE_INFO.socials.instagram.label,
    href: SITE_INFO.socials.instagram.href,
    handle: SITE_INFO.socials.instagram.handle,
    icon: AiOutlineInstagram,
  },
  {
    name: SITE_INFO.socials.youtube.label,
    href: SITE_INFO.socials.youtube.href,
    handle: SITE_INFO.socials.youtube.handle,
    icon: FaYoutube,
  },
  {
    name: SITE_INFO.socials.github.label,
    href: SITE_INFO.socials.github.href,
    handle: SITE_INFO.socials.github.handle,
    icon: FaGithub,
  },
] as const;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-charcoal-border bg-charcoal-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
            >
              <Image
                src={logo}
                alt="Yo Bro Brewery"
                width={56}
                height={38}
                className="h-10 w-auto"
              />
              <div>
                <p className="font-display text-xl font-bold uppercase tracking-[0.08em] text-cream">
                  {SITE_INFO.name}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand-gold">
                  {SITE_INFO.location}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Independent small-batch craft beer brewed by three friends in{' '}
              {SITE_INFO.location}. Built on fermentation art, disciplined
              brew-day execution, and relentless recipe iteration.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-cream">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-muted transition-colors hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-cream">
              Follow the Brew Days
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Catch fresh pours, fermentation trials, and small-batch release
              drops on our channels.
            </p>
            <ul className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Yo Bro Brewery on ${social.name}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-charcoal-border bg-charcoal text-lg text-cream transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-surface"
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-charcoal-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear}{' '}
            <Link
              href="/"
              className="font-medium text-cream transition-colors hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
            >
              {SITE_INFO.name}
            </Link>
            . All rights reserved.
          </p>
          <p className="text-muted">{SITE_INFO.ageNotice}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

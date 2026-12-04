'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { GiHamburgerMenu } from 'react-icons/gi';
import { AiOutlineClose } from 'react-icons/ai';
import logo from '@/app/icon.svg';
import { cn } from '@/utils/cn';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Our Beers' },
  { href: '/about', label: 'About' },
] as const;

const Navbar: React.FC = () => {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const showMobileNav = openPathname === pathname;

  useEffect(() => {
    if (!showMobileNav) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showMobileNav]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-charcoal-border/90 bg-charcoal/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-[72px] lg:px-8"
      >
        <Link
          href="/"
          onClick={() => setOpenPathname(null)}
          className="group flex items-center gap-3 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
        >
          <Image
            src={logo}
            alt="Yo Bro Brewery mark"
            width={52}
            height={36}
            priority
            className="h-9 w-auto transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold uppercase tracking-[0.08em] text-cream transition-colors group-hover:text-brand-gold">
              Yo Bro Brewery
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
              Fountain Hills, AZ
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative py-2 text-sm font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm',
                      isActive
                        ? 'text-cream after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-brand-red'
                        : 'text-muted hover:text-cream'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/#updates"
            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-brand-red-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          >
            Release Updates
          </Link>
        </div>

        <button
          type="button"
          onClick={() =>
            setOpenPathname((current) => (current === pathname ? null : pathname))
          }
          aria-expanded={showMobileNav}
          aria-controls="mobile-navigation"
          aria-label={
            showMobileNav ? 'Close navigation menu' : 'Open navigation menu'
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-charcoal-border bg-charcoal-surface text-xl text-cream transition-colors hover:border-brand-gold/60 hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal md:hidden"
        >
          {showMobileNav ? (
            <AiOutlineClose aria-hidden="true" />
          ) : (
            <GiHamburgerMenu aria-hidden="true" />
          )}
        </button>
      </nav>

      {showMobileNav && (
        <div
          id="mobile-navigation"
          className="border-t border-charcoal-border bg-charcoal-surface/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpenPathname(null)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[44px] items-center justify-between rounded-md px-3 py-2.5 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                        isActive
                          ? 'bg-charcoal-elevated text-cream border-l-2 border-brand-red'
                          : 'text-muted hover:bg-charcoal-elevated/70 hover:text-cream'
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                          Current
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-2 border-t border-charcoal-border">
              <Link
                href="/#updates"
                onClick={() => setOpenPathname(null)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-brand-red-deep px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              >
                Get Release Updates
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

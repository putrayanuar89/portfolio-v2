'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SiteControls } from '@/components/SiteControls';
import { useI18n } from '@/components/LocaleProvider';

interface SiteNavProps {
  /** Show the "Hire Me" button (home page only). */
  hire?: boolean;
  /** Open the hire modal. */
  onHire?: () => void;
  /** Render a "back" link instead of the full nav links. */
  back?: { href: string; label: string };
  /** Render the compact nav used by the blog (brand + back link only). */
  minimal?: boolean;
  /** Where the "Intro" link points (anchor on the home page, "/" elsewhere). */
  introHref?: string;
}

export function SiteNav({
  hire = false,
  onHire,
  back,
  minimal = false,
  introHref = '/'
}: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { m } = useI18n();

  const navLinks = [
    { label: m.nav.about, href: '/about' },
    { label: m.nav.skills, href: '/skills' },
    { label: m.nav.projects, href: '/projects' }
  ];

  if (minimal) {
    return (
      <nav className="top-nav" aria-label={m.nav.blog}>
        <Link href="/" className="brand-logo">
          ATPY.
        </Link>
        <div className="nav-right">
          <SiteControls />
          <Link href={back?.href ?? '/'} className="btn-back">
            {back?.label ?? m.nav.back}
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <>
      <nav className="top-nav" aria-label={m.nav.primary}>
        <Link href="/" className="brand-logo">
          ATPY.
        </Link>

        <div className="nav-right">
          <ul className="nav-links">
            <li>
              <a href={introHref}>{m.nav.intro}</a>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <SiteControls />

          {hire ? (
            <button type="button" className="btn-hire" onClick={onHire}>
              {m.nav.hire}
            </button>
          ) : null}

          {back ? (
            <Link href={back.href} className="btn-back">
              {back.label}
            </Link>
          ) : null}

          {hire ? (
            <button
              type="button"
              className="nav-burger"
              aria-label={m.nav.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              ☰
            </button>
          ) : null}
        </div>
      </nav>

      {hire ? (
        <div className="mobile-menu" hidden={!menuOpen}>
          <a href={introHref} onClick={() => setMenuOpen(false)}>
            {m.nav.intro}
          </a>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </>
  );
}

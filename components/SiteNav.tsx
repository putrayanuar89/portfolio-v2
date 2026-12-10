'use client';

import Link from 'next/link';
import { useState } from 'react';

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

const NAV_LINKS = [
  { label: 'About Me', href: '/about' },
  { label: 'Services & Tools', href: '/skills' },
  { label: 'Project Blog', href: '/projects' }
];

export function SiteNav({
  hire = false,
  onHire,
  back,
  minimal = false,
  introHref = '/'
}: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (minimal) {
    return (
      <nav className="top-nav" aria-label="Blog Navigation">
        <Link href="/" className="brand-logo">
          ATPY.
        </Link>
        <Link href={back?.href ?? '/'} className="btn-back">
          {back?.label ?? '← Back'}
        </Link>
      </nav>
    );
  }

  return (
    <>
      <nav className="top-nav" aria-label="Primary Navigation">
        <Link href="/" className="brand-logo">
          ATPY.
        </Link>

        <div className="nav-right">
          <ul className="nav-links">
            <li>
              <a href={introHref}>Intro</a>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          {hire ? (
            <button type="button" className="btn-hire" onClick={onHire}>
              Hire Me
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
              aria-label="Toggle Menu"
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
            Intro
          </a>
          {NAV_LINKS.map((link) => (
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

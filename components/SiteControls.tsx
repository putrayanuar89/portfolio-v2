'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { useI18n } from '@/components/LocaleProvider';
import {
  LOCALE_COOKIE,
  LOCALE_META,
  LOCALES,
  type Locale
} from '@/lib/i18n';

type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'atpy-theme';

function readTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function SiteControls() {
  const { locale, m } = useI18n();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    setTheme(readTheme());

    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        stored = null;
      }
      if (stored === 'dark' || stored === 'light') return;

      const next: Theme = event.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    };

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private mode; the theme still applies.
    }
    setTheme(next);
  }

  function changeLocale(value: string) {
    if (value === locale) return;
    const next = value as Locale;
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
    document.documentElement.lang = LOCALE_META[next].htmlLang;
    startTransition(() => router.refresh());
  }

  const themeLabel = theme === 'dark' ? m.nav.themeToLight : m.nav.themeToDark;

  return (
    <div className="nav-controls" aria-busy={isPending}>
      <select
        className="lang-switch"
        aria-label={m.nav.language}
        title={m.nav.language}
        value={locale}
        disabled={isPending}
        onChange={(event) => changeLocale(event.target.value)}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code} title={LOCALE_META[code].name}>
            {LOCALE_META[code].label}
          </option>
        ))}
      </select>

      <button
        type="button"
        className="theme-toggle"
        aria-label={themeLabel}
        title={themeLabel}
        aria-pressed={theme === 'dark'}
        onClick={toggleTheme}
      >
        <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
      </button>
    </div>
  );
}

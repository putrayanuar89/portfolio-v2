'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { MESSAGES, type Locale, type Messages } from '@/lib/i18n';

interface LocaleContextValue {
  locale: Locale;
  m: Messages;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  m: MESSAGES.en
});

export function LocaleProvider({
  locale,
  children
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ locale, m: MESSAGES[locale] }),
    [locale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): LocaleContextValue {
  return useContext(LocaleContext);
}

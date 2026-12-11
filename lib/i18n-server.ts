import { cookies } from 'next/headers';
import {
  LOCALE_COOKIE,
  MESSAGES,
  resolveLocale,
  type Locale,
  type Messages
} from '@/lib/i18n';

/**
 * Read the visitor's locale from the preference cookie.
 * Server components and route handlers only.
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return resolveLocale(store.get(LOCALE_COOKIE)?.value);
}

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}

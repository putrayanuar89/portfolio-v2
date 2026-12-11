import ch from '@/locales/ch.json';
import en from '@/locales/en.json';
import id from '@/locales/id.json';
import jp from '@/locales/jp.json';
import kr from '@/locales/kr.json';

export const LOCALES = ['en', 'id', 'jp', 'ch', 'kr'] as const;

export type Locale = (typeof LOCALES)[number];

export type Messages = typeof en;

export interface LocaleMeta {
  /** Short label shown inside the language switch. */
  label: string;
  /** Value for the <html lang> attribute. */
  htmlLang: string;
  /** Full name, used for the accessible option label. */
  name: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { label: 'ENG', htmlLang: 'en', name: 'English' },
  id: { label: 'ID', htmlLang: 'id', name: 'Bahasa Indonesia' },
  jp: { label: 'JP', htmlLang: 'ja', name: '日本語' },
  ch: { label: 'CH', htmlLang: 'zh-CN', name: '简体中文' },
  kr: { label: 'KR', htmlLang: 'ko', name: '한국어' }
};

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_COOKIE = 'atpy_locale';

export const MESSAGES: Record<Locale, Messages> = {
  en,
  id,
  jp,
  ch,
  kr
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function resolveLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/**
 * Replace `{{name}}` placeholders in a translated template string.
 */
export function format(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

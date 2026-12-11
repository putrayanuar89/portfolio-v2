import { promises as fs } from 'fs';
import path from 'path';
import { getLocale } from '@/lib/i18n-server';
import type { Locale } from '@/lib/i18n';
import type { Portfolio } from '@/lib/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const PORTFOLIO_PATH = path.join(DATA_DIR, 'portfolio.json');

async function readPortfolioFile(filePath: string): Promise<Portfolio> {
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw) as Portfolio;
}

/**
 * Load the portfolio JSON data for a locale. Translated copies live next to the
 * English source (e.g. `data/portfolio.id.json`) and fall back to English when
 * a translation file is missing.
 */
export async function getPortfolio(locale: Locale = 'en'): Promise<Portfolio> {
  if (locale !== 'en') {
    try {
      return await readPortfolioFile(path.join(DATA_DIR, `portfolio.${locale}.json`));
    } catch {
      // Fall through to the English source.
    }
  }

  return readPortfolioFile(PORTFOLIO_PATH);
}

/**
 * Load the portfolio using the visitor's saved locale cookie.
 */
export async function getLocalizedPortfolio(): Promise<Portfolio> {
  return getPortfolio(await getLocale());
}

import { promises as fs } from 'fs';
import path from 'path';
import type { Portfolio } from '@/lib/types';

const PORTFOLIO_PATH = path.join(process.cwd(), 'data', 'portfolio.json');

/**
 * Load the portfolio JSON data from disk.
 */
export async function getPortfolio(): Promise<Portfolio> {
  const raw = await fs.readFile(PORTFOLIO_PATH, 'utf8');
  return JSON.parse(raw) as Portfolio;
}

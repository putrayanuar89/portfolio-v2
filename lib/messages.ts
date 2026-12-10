import { promises as fs } from 'fs';
import path from 'path';
import type { ContactMessage } from '@/lib/types';

const MESSAGES_PATH = path.join(process.cwd(), 'data', 'messages.json');

/**
 * Append a validated inquiry message to data/messages.json.
 */
export async function saveMessage(entry: ContactMessage): Promise<void> {
  let messages: ContactMessage[] = [];

  try {
    const existing = JSON.parse(await fs.readFile(MESSAGES_PATH, 'utf8'));
    if (Array.isArray(existing)) {
      messages = existing as ContactMessage[];
    }
  } catch {
    messages = [];
  }

  messages.push(entry);
  await fs.writeFile(MESSAGES_PATH, JSON.stringify(messages, null, 2), 'utf8');
}

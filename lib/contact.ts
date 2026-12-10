import type { ContactMessage } from '@/lib/types';

export interface ContactInput {
  name: unknown;
  email: unknown;
  subject: unknown;
  message: unknown;
}

export type ValidationResult =
  | { ok: true; record: ContactMessage }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Trim, validate, and normalise a contact form submission.
 */
export function validateContact(input: ContactInput): ValidationResult {
  const cleanName = typeof input.name === 'string' ? input.name.trim() : '';
  const cleanEmail = typeof input.email === 'string' ? input.email.trim() : '';
  const cleanSubject =
    typeof input.subject === 'string' ? input.subject.trim() : 'Engineering Inquiry';
  const cleanMessage = typeof input.message === 'string' ? input.message.trim() : '';

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your name (at least 2 characters).' };
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }
  if (cleanMessage.length < 10) {
    return {
      ok: false,
      error: 'Please include a short message (at least 10 characters).'
    };
  }

  return {
    ok: true,
    record: {
      id: `msg_${Date.now()}`,
      name: cleanName.slice(0, 120),
      email: cleanEmail.slice(0, 160),
      subject: cleanSubject.slice(0, 160) || 'Engineering Inquiry',
      message: cleanMessage.slice(0, 2000),
      receivedAt: new Date().toISOString()
    }
  };
}

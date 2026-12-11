import type { ContactMessage } from '@/lib/types';

export interface ContactInput {
  name: unknown;
  email: unknown;
  subject: unknown;
  message: unknown;
}

export type ContactErrorCode = 'name' | 'email' | 'message';

export type ValidationResult =
  | { ok: true; record: ContactMessage }
  | { ok: false; error: ContactErrorCode };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Trim, validate, and normalise a contact form submission.
 * Returns an error code so callers can localise the message.
 */
export function validateContact(
  input: ContactInput,
  defaultSubject = 'Engineering Inquiry'
): ValidationResult {
  const cleanName = typeof input.name === 'string' ? input.name.trim() : '';
  const cleanEmail = typeof input.email === 'string' ? input.email.trim() : '';
  const cleanSubject =
    typeof input.subject === 'string' ? input.subject.trim() : defaultSubject;
  const cleanMessage = typeof input.message === 'string' ? input.message.trim() : '';

  if (cleanName.length < 2) {
    return { ok: false, error: 'name' };
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return { ok: false, error: 'email' };
  }
  if (cleanMessage.length < 10) {
    return { ok: false, error: 'message' };
  }

  return {
    ok: true,
    record: {
      id: `msg_${Date.now()}`,
      name: cleanName.slice(0, 120),
      email: cleanEmail.slice(0, 160),
      subject: cleanSubject.slice(0, 160) || defaultSubject,
      message: cleanMessage.slice(0, 2000),
      receivedAt: new Date().toISOString()
    }
  };
}

'use client';

import { useState, type FormEvent } from 'react';
import { useI18n } from '@/components/LocaleProvider';

interface ContactFormProps {
  submitLabel?: string;
  messageRows?: number;
  subjectPlaceholder?: string;
  messagePlaceholder?: string;
  networkError?: string;
  onSuccess?: () => void;
}

type FeedbackKind = '' | 'ok' | 'err';

interface ContactResponse {
  ok?: boolean;
  message?: string;
  error?: string;
  id?: string;
}

export function ContactForm({
  submitLabel,
  messageRows = 3,
  subjectPlaceholder,
  messagePlaceholder,
  networkError,
  onSuccess
}: ContactFormProps) {
  const { m } = useI18n();
  const labels = m.contact;
  const [kind, setKind] = useState<FeedbackKind>('');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setKind('');
    setFeedback(labels.sending);

    const fd = new FormData(form);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          email: fd.get('email'),
          subject: fd.get('subject'),
          message: fd.get('message')
        })
      });

      const data = (await res.json()) as ContactResponse;

      if (!res.ok) {
        setKind('err');
        setFeedback(data.error ?? labels.failed);
        return;
      }

      setKind('ok');
      setFeedback(data.message ?? labels.success);
      form.reset();

      if (onSuccess) {
        window.setTimeout(onSuccess, 1400);
      }
    } catch {
      setKind('err');
      setFeedback(networkError ?? labels.networkError);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row-2">
        <label>
          <span>{labels.name}</span>
          <input
            type="text"
            name="name"
            placeholder={labels.namePlaceholder}
            required
          />
        </label>
        <label>
          <span>{labels.email}</span>
          <input
            type="email"
            name="email"
            placeholder={labels.emailPlaceholder}
            required
          />
        </label>
      </div>
      <label>
        <span>{labels.subject}</span>
        <input
          type="text"
          name="subject"
          placeholder={subjectPlaceholder ?? labels.subjectPlaceholder}
        />
      </label>
      <label>
        <span>{labels.message}</span>
        <textarea
          name="message"
          rows={messageRows}
          placeholder={messagePlaceholder ?? labels.messagePlaceholder}
          required
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {submitLabel ?? labels.submit}
        </button>
        <span className={`form-feedback ${kind}`.trim()} role="status">
          {feedback}
        </span>
      </div>
    </form>
  );
}

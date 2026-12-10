'use client';

import { useState, type FormEvent } from 'react';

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
  submitLabel = 'Send Message →',
  messageRows = 3,
  subjectPlaceholder = 'Engineering Role / Project Collaboration',
  messagePlaceholder = 'Tell me about your engineering project or team...',
  networkError = 'Network error. Please try again.',
  onSuccess
}: ContactFormProps) {
  const [kind, setKind] = useState<FeedbackKind>('');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setKind('');
    setFeedback('Sending...');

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
        setFeedback(data.error ?? 'Submission failed.');
        return;
      }

      setKind('ok');
      setFeedback(data.message ?? 'Thanks! Your inquiry has been received.');
      form.reset();

      if (onSuccess) {
        window.setTimeout(onSuccess, 1400);
      }
    } catch {
      setKind('err');
      setFeedback(networkError);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row-2">
        <label>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="you@company.com" required />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input type="text" name="subject" placeholder={subjectPlaceholder} />
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={messageRows}
          placeholder={messagePlaceholder}
          required
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {submitLabel}
        </button>
        <span className={`form-feedback ${kind}`.trim()} role="status">
          {feedback}
        </span>
      </div>
    </form>
  );
}

import { useState, type FormEvent } from 'react';
import Section from '../ui/Section';
import { site } from '../../data/site';
import { sendContactMessage } from '../../services/api';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'mt-2 w-full border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      await sendContactMessage({
        name: String(data.get('name') ?? '').trim(),
        email: String(data.get('email') ?? '').trim(),
        message: String(data.get('message') ?? '').trim(),
      });
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  return (
    <Section id="contact" title="Contact">
      <p className="mb-6 text-muted">
        I’m open to frontend and software engineering roles, internships and collaborations.
      </p>
          <form onSubmit={onSubmit} className="space-y-5" aria-describedby="contact-status">
            <label className="block text-sm text-muted">
              Name
              <input name="name" required maxLength={100} autoComplete="name" className={field} />
            </label>
            <label className="block text-sm text-muted">
              Email
              <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
            </label>
            <label className="block text-sm text-muted">
              Message
              <textarea name="message" required maxLength={5000} rows={6} className={field} />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="bg-accent px-6 py-3 font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p id="contact-status" role="status" aria-live="polite" className="min-h-6 text-sm">
              {status === 'sent' && <span className="text-accent">Message sent. I’ll reply by email.</span>}
              {status === 'error' && (
                <span className="text-red-400">
                  {error} You can also email me directly at {site.email}.
                </span>
              )}
            </p>
          </form>
    </Section>
  );
}

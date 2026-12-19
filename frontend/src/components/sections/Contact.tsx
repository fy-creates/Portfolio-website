import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import { SocialIcon } from '../ui/Icons';
import { site, socials } from '../../data/site';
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
    <Section id="contact" index="05" title="Contact" intro="Let’s talk about engineering work.">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-8">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            I’m open to frontend and full-stack roles, internships and collaborations. The quickest way to reach me
            is email, or send a message here.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-3 border-b border-accent pb-1 font-display text-lg text-fg transition-colors hover:text-accent"
          >
            <Mail size={18} /> {site.email}
          </a>
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <SocialIcon id={s.id} width={16} height={16} /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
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
        </Reveal>
      </div>
    </Section>
  );
}

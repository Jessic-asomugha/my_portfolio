import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { Reveal } from './Reveal';

interface CopyRowProps {
  label: string;
  value: string;
  icon: 'email' | 'phone' | 'address';
}

function CopyRow({ label, value, icon }: CopyRowProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; leave quietly without breaking UI
    }
  };

  return (
    <div className="flex items-start justify-between gap-4 border-b border-forest-hairline py-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 text-forest-muted" aria-hidden="true">
          {icon === 'email' && <Mail className="h-4 w-4" />}
          {icon === 'phone' && <Phone className="h-4 w-4" />}
          {icon === 'address' && <MapPin className="h-4 w-4" />}
        </span>
        <div>
          <dt className="text-xs font-medium text-forest-muted">{label}</dt>
          <dd className="mt-0.5 font-mono text-sm text-forest-ink break-all">{value}</dd>
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label.toLowerCase()}`}
        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border border-forest-hairline bg-forest-surface px-3 py-1.5 text-xs font-medium text-forest-ink transition-colors duration-150 hover:border-forest-muted"
      >
        {copied ? (
          <span className="animate-fade-in inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copied</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5">
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy</span>
          </span>
        )}
      </button>
    </div>
  );
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [errorExiting, setErrorExiting] = useState(false);
  const [submittedDraft, setSubmittedDraft] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);
  const [draftExiting, setDraftExiting] = useState(false);
  const errorTimerRef = useRef<number | null>(null);
  const draftTimerRef = useRef<number | null>(null);

  const dismissError = () => {
    if (!error) {
      return;
    }
    setErrorExiting(true);
    if (errorTimerRef.current) {
      window.clearTimeout(errorTimerRef.current);
    }
    errorTimerRef.current = window.setTimeout(() => {
      setError(null);
      setErrorExiting(false);
    }, 220);
  };

  const clearDraftWithFade = () => {
    setDraftExiting(true);
    if (draftTimerRef.current) {
      window.clearTimeout(draftTimerRef.current);
    }
    draftTimerRef.current = window.setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmittedDraft(null);
      setDraftExiting(false);
    }, 220);
  };

  useEffect(() => {
    return () => {
      if (errorTimerRef.current) {
        window.clearTimeout(errorTimerRef.current);
      }
      if (draftTimerRef.current) {
        window.clearTimeout(draftTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorExiting(false);
      setError('Please complete your name, email address, and message before continuing.');
      setSubmittedDraft(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorExiting(false);
      setError('Please enter a valid email address.');
      setSubmittedDraft(null);
      return;
    }

    dismissError();
    const subject = `Project or role inquiry from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setDraftExiting(false);
    setSubmittedDraft({ subject, body, mailtoHref });
  };

  return (
    <section
      id="contact"
      className="bg-forest-band text-forest-ink transition-colors duration-200"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-16">
        {/* Direct contact details sliding softly from left */}
        <Reveal variant="slide-left" className="lg:col-span-5">
          <p className="font-mono text-xs text-forest-muted">Get in touch</p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-forest-ink md:text-4xl"
          >
            Let’s build something <em className="font-normal italic">useful</em> together.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-forest-secondary">
            Available for full-stack roles and client web projects. Reach out directly or prepare a message with the form.
          </p>

          <dl className="mt-8 border-t border-forest-hairline">
            <CopyRow label="Email" value={PROFILE.email} icon="email" />
            <CopyRow label="Phone" value={PROFILE.phone} icon="phone" />
            <CopyRow label="Address" value={PROFILE.address} icon="address" />

            <div className="flex items-start justify-between gap-4 border-b border-forest-hairline py-4">
              <div>
                <dt className="text-xs font-medium text-forest-muted">GitHub</dt>
                <dd className="mt-0.5 font-mono text-sm text-forest-ink break-all">
                  {PROFILE.githubUrl}
                </dd>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
                className="group inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md border border-forest-hairline bg-forest-surface px-3 py-1.5 text-xs font-medium text-forest-ink transition-colors hover:border-forest-muted"
              >
                <span>Open</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </dl>
        </Reveal>

        {/* Elevated form card with subtle grow reveal */}
        <Reveal variant="grow" delayMs={80} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="shadow-elevated rounded-2xl border border-border-hairline bg-surface p-6 text-ink transition-colors duration-200 md:p-9"
          >
            <h3 className="font-display text-2xl font-medium text-ink">
              Send a message
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              Runs in the browser and prepares an email draft to {PROFILE.email}.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (error) dismissError();
                  }}
                  className="mt-1.5 block min-h-11 w-full rounded-md border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent-text focus:outline-none"
                  placeholder="Jane Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) dismissError();
                  }}
                  className="mt-1.5 block min-h-11 w-full rounded-md border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent-text focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-ink"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (error) dismissError();
                }}
                className="mt-1.5 block w-full resize-y rounded-md border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent-text focus:outline-none"
                placeholder="Share details about your role, project scope, or timeline."
              />
            </div>

            {error && (
              <p
                role="alert"
                className={`${
                  errorExiting ? 'animate-fade-out' : 'animate-fade-in'
                } mt-4 rounded-md border border-error-border bg-error-bg px-3.5 py-2.5 text-sm text-error-text`}
              >
                {error}
              </p>
            )}

            {submittedDraft && (
              <div
                role="status"
                aria-live="polite"
                className={`${
                  draftExiting ? 'animate-fade-out' : 'animate-grow-in'
                } mt-5 rounded-md border border-accent-text/30 bg-accent-soft p-4`}
              >
                <p className="text-sm font-medium text-ink">
                  Your message draft is ready.
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Open it in your email application to send directly to{' '}
                  <span className="font-mono">{PROFILE.email}</span>.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedDraft.mailtoHref}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={clearDraftWithFade}
                    className="editorial-link min-h-10 px-2 text-xs font-medium text-ink-secondary hover:text-ink"
                  >
                    Clear form
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-accent-hover"
              >
                Prepare Message
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

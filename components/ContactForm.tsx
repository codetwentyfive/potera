'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import type { ContactField } from '@/lib/contact';
import { LIMITS } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'success' | 'error';

const emptyForm = { name: '', email: '', phone: '', message: '', confirmation: '' };

const ContactForm = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});

  const update = (field: keyof typeof emptyForm) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    setFeedback('');
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setForm(emptyForm);
        setStatus('success');
        setFeedback('Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns zeitnah bei Ihnen.');
        return;
      }

      const body = (await response.json().catch(() => null)) as {
        message?: string;
        errors?: Partial<Record<ContactField, string>>;
      } | null;
      setErrors(body?.errors ?? {});
      setStatus('error');
      setFeedback(
        response.status === 400 || response.status === 429
          ? (body?.message ?? 'Bitte prüfen Sie Ihre Eingaben.')
          : 'Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an.',
      );
    } catch {
      setStatus('error');
      setFeedback('Keine Verbindung. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.');
    }
  };

  const describedBy = (field: ContactField) => (errors[field] ? `${field}-error` : undefined);

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm font-semibold text-red-700">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold text-brand-navy">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={form.name}
            onChange={(event) => update('name')(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className="field"
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="phone" className="font-semibold text-brand-navy">
            Telefon <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            value={form.phone}
            onChange={(event) => update('phone')(event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className="field"
          />
          {fieldError('phone')}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="font-semibold text-brand-navy">
          E-Mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={LIMITS.email}
          value={form.email}
          onChange={(event) => update('email')(event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy('email')}
          className="field"
        />
        {fieldError('email')}
      </div>

      <div>
        <label htmlFor="message" className="font-semibold text-brand-navy">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={LIMITS.message}
          value={form.message}
          onChange={(event) => update('message')(event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className="field"
        />
        {fieldError('message')}
      </div>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers; only bots fill it. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="confirmation">Dieses Feld bitte leer lassen</label>
        <input
          id="confirmation"
          name="confirmation"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.confirmation}
          onChange={(event) => update('confirmation')(event.target.value)}
        />
      </div>

      <p className="text-sm text-slate-600">
        Ihre Angaben verwenden wir nur, um Ihre Anfrage zu beantworten. Mehr dazu in der{' '}
        <Link href="/privacy" className="font-semibold text-brand-deep underline underline-offset-2">
          Datenschutzrichtlinie
        </Link>
        .
      </p>

      <button type="submit" className="btn btn-primary w-full disabled:opacity-60 sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Wird gesendet …' : 'Nachricht abschicken'}
      </button>

      {/* Always in the DOM so screen readers announce the text when it appears. */}
      <p
        role="status"
        aria-live="polite"
        className={
          feedback
            ? `rounded-lg px-4 py-3 font-semibold ${
                status === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
              }`
            : undefined
        }
      >
        {feedback}
      </p>
    </form>
  );
};

export default ContactForm;

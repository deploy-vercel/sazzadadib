// components/contact/ContactForm.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/lib/config/site';
import { cn } from '@/lib/utils';

type Field = 'name' | 'email' | 'subject' | 'message';
type Status = 'idle' | 'sending' | 'sent';

const EMPTY = { name: '', email: '', subject: '', message: '', company: '' };

const CHECKS: Partial<Record<Field, (value: string) => string | undefined>> = {
  name: (value) => (value.trim() ? undefined : 'Please enter your name.'),
  email: (value) => {
    if (!value.trim()) return 'Please enter your email address, so I can write back.';
    // The same test the API route applies
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? undefined
      : 'That address looks incomplete. It should look like name@example.com.';
  },
  message: (value) => (value.trim() ? undefined : 'Please write a message.'),
};
const ORDER: Field[] = ['name', 'email', 'subject', 'message'];

interface TextFieldProps {
  name: Field;
  label: string;
  hint?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
}

function TextField({ name, label, hint, value, error, onChange, onBlur, type = 'text', autoComplete, required, multiline }: TextFieldProps) {
  const shared = {
    id: name,
    name,
    value,
    required,
    autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${name}-error` : undefined,
    onBlur,
    className: cn(
      'block w-full rounded-none border-b bg-transparent py-2.5 text-[1.1875rem] leading-[1.4] transition-colors outline-none',
      'focus:border-ink focus:bg-raised focus:shadow-[0_1px_0_0_var(--ink)]',
      error ? 'border-ink' : 'border-edge hover:border-ink'
    ),
  };
  return (
    <div>
      <label htmlFor={name} className="flex justify-between gap-4 text-soft">
        {label}
        {hint && <span className="type-note">{hint}</span>}
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} onChange={(event) => onChange(event.target.value)} className={cn(shared.className, 'field-sizing-content min-h-36 resize-y')} />
      ) : (
        <input {...shared} type={type} onChange={(event) => onChange(event.target.value)} />
      )}
      {error && (
        <p id={`${name}-error`} className="type-note mt-1.5">
          <span className="box-decoration-clone bg-now px-1.5 pt-0.5 text-on-now">{error}</span>
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [failure, setFailure] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  const check = (field: Field, value: string) => CHECKS[field]?.(value);

  const update = (field: Field) => (value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    // Once a problem has been pointed out, it goes away as soon as it is fixed
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: check(field, value) }));
  };

  const leave = (field: Field) => () => {
    if (form[field]) setErrors((previous) => ({ ...previous, [field]: check(field, form[field]) }));
  };

  const pickTopic = (next: string) => {
    // Keep a subject that was typed by hand
    if (!form.subject || form.subject === topic) setForm((previous) => ({ ...previous, subject: next }));
    setTopic(next);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = Object.fromEntries(
      ORDER.map((field) => [field, check(field, form[field])]).filter(([, problem]) => problem)
    ) as Partial<Record<Field, string>>;
    setErrors(found);
    setFailure('');
    const first = ORDER.find((field) => found[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setStatus('sent');
      setForm(EMPTY);
      setTopic('');
    } catch (error) {
      setStatus('idle');
      const known = error instanceof Error && !(error instanceof TypeError) && !(error instanceof SyntaxError);
      setFailure(
        known && error.message
          ? error.message
          : `The message could not be sent. Please check your connection, or write to ${siteConfig.email}.`
      );
    }
  };

  if (status === 'sent') {
    return (
      <div className="border-l-[0.6rem] border-now py-2 pl-6">
        <h2 ref={doneRef} tabIndex={-1} className="type-section outline-none">
          Your message is on its way.
        </h2>
        <p className="type-lead mt-3 max-w-[28em] text-soft">Thank you for writing. I will reply by email as soon as I can.</p>
        <Button variant="outline" className="mt-7" onClick={() => setStatus('idle')}>
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-9">
      <fieldset>
        <legend className="mb-2.5 text-soft">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {siteConfig.openTo.map((option) => (
            <label key={option} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={option}
                checked={topic === option}
                onChange={() => pickTopic(option)}
                className="peer sr-only"
              />
              <span className="marker block border border-edge px-3.5 pt-2.5 pb-2 leading-none peer-checked:border-transparent peer-checked:bg-now peer-checked:text-on-now peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
        <TextField name="name" label="Your name" value={form.name} error={errors.name} onChange={update('name')} onBlur={leave('name')} autoComplete="name" required />
        <TextField name="email" label="Your email" type="email" value={form.email} error={errors.email} onChange={update('email')} onBlur={leave('email')} autoComplete="email" required />
      </div>
      <TextField name="subject" label="Subject" hint="Optional" value={form.subject} onChange={update('subject')} onBlur={leave('subject')} />
      <TextField name="message" label="Message" value={form.message} error={errors.message} onChange={update('message')} onBlur={leave('message')} required multiline />

      {/* Honeypot: people never see this field, bots tend to fill in every one */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input
          type="text"
          id="company"
          name="company"
          value={form.company}
          onChange={(event) => setForm((previous) => ({ ...previous, company: event.target.value }))}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button type="submit" disabled={status === 'sending'} className="min-w-44" icon={<ArrowRight size={18} strokeWidth={2} aria-hidden />}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </Button>
        <div role="alert" className="max-w-[30em] flex-1 basis-64">
          {failure && (
            <p>
              <span className="box-decoration-clone bg-now px-1.5 pt-0.5 text-on-now">{failure}</span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

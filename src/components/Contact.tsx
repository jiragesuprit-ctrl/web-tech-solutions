import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Mail, Phone, Send, AlertCircle, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { FOUNDERS, WHATSAPP_LINK } from '../data/site';
import { supabase } from '../lib/supabase';

const EMAIL_PLACEHOLDER = 'hello@webtechsolutions.in';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', phone: '', message: '' };

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (form.phone.trim() && !/^[+\d][\d\s-]{6,14}$/.test(form.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (form.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus('sending');
    const { error } = await supabase.from('inquiries').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(INITIAL_FORM);
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-sky-400/60 focus:bg-white/[0.06] ${
      hasError ? 'border-red-400/60' : 'border-white/10'
    }`;

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title={
            <>
              Have an Idea? <span className="text-gradient">Let's Build It Together.</span>
            </>
          }
          subtitle="Drop an enquiry and we'll reply within a day, or reach a founder directly on WhatsApp."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left: info */}
          <div className="space-y-5 lg:col-span-2">
            <div className="reveal rounded-3xl glass p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Clock className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">Get In Touch</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                We work remotely with clients everywhere.
                <br />
                <span className="text-slate-500">Fast replies, clear communication, honest timelines.</span>
              </p>

              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">Email</p>
                  <a href={`mailto:${EMAIL_PLACEHOLDER}`} className="text-sm text-slate-300 transition-colors hover:text-sky-400">
                    {EMAIL_PLACEHOLDER}
                  </a>
                </div>
              </div>
            </div>
            {/* Founder quick contacts */}
            <div className="reveal space-y-3 rounded-3xl glass p-7">
              <h3 className="font-display text-lg font-semibold text-white">Talk To A Founder</h3>
              {FOUNDERS.map((f) => (
                <div key={f.name} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] p-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold text-white bg-gradient-to-br ${f.accent}`}
                    >
                      {f.initials}
                    </span>
                    <div className="overflow-hidden">
                      <p className="truncate text-sm font-medium text-white">{f.name}</p>
                      <p className="truncate text-xs text-slate-500">{f.role}</p>
                    </div>
                  </div>
                  {f.phone && (
                    <a
                      href={WHATSAPP_LINK(f.phone, `Hi ${f.name}, I visited the Web Tech Solutions website and have an enquiry.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${f.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 transition-all duration-300 hover:bg-emerald-500 hover:text-white"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal rounded-3xl glass p-7 sm:p-9 lg:col-span-3">
            {status === 'success' ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-16 w-16 text-emerald-400" />
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">Message Sent!</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                  Thank you for reaching out. A member of our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-7 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="e.g. Priya Sharma"
                      className={inputClass(errors.name)}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-300">
                      Phone (optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="e.g. 98765 43210"
                      className={inputClass(errors.phone)}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    className={inputClass(errors.email)}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell us about your project — a website, a wedding invitation, branding…"
                    className={`${inputClass(errors.message)} resize-none`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    Something went wrong while sending. Please try again or reach us on WhatsApp.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-sky-500/25 transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

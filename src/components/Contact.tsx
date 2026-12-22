import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Copy,
  Download,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICES } from '../data/content';
import { Reveal } from './Reveal';

interface ContactProps {
  preselectedService?: string;
}

interface FormState {
  fullName: string;
  email: string;
  companyName: string;
  serviceRequired: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  serviceRequired?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ preselectedService }) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    companyName: '',
    serviceRequired: preselectedService || '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ready' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        serviceRequired: preselectedService,
      }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select the service you are inquiring about.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please share brief project details (at least 15 characters).';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${form.serviceRequired} — ${form.fullName}`
    );
    const body = encodeURIComponent(
      [
        `Hello PIXORAPEAK PRIVATE LIMITED Team,`,
        ``,
        `Full Name: ${form.fullName}`,
        `Email: ${form.email}`,
        `Company: ${form.companyName || 'Not specified'}`,
        `Service Required: ${form.serviceRequired}`,
        ``,
        `Project Message:`,
        form.message,
      ].join('\n')
    );
    return `mailto:${COMPANY_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please correct the highlighted fields below.');
      return;
    }

    if (COMPANY_CONFIG.contactFormEndpoint) {
      try {
        setStatus('submitting');
        const response = await fetch(COMPANY_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!response.ok) {
          throw new Error('Failed to submit inquiry.');
        }
        setStatus('ready');
        setStatusMessage(
          'Your inquiry has been submitted. Our team will respond shortly.'
        );
      } catch {
        setStatus('error');
        setStatusMessage(
          `Direct submission could not reach the server. Please email us directly at ${COMPANY_CONFIG.email}.`
        );
      }
      return;
    }

    const ref = `PIX-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setReferenceId(ref);
    setStatus('ready');
    setStatusMessage(
      `Inquiry Submitted! Thank you, ${form.fullName.trim()} — your request for ${form.serviceRequired} (Ref: ${ref}) has been prepared for PIXORAPEAK PRIVATE LIMITED.`
    );
  };

  const handleResetForm = () => {
    setForm({
      fullName: '',
      email: '',
      companyName: '',
      serviceRequired: '',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    setStatusMessage('');
    setReferenceId(null);
  };

  const handleDownloadInquiry = () => {
    const ref = referenceId || `PIX-${new Date().getFullYear()}`;
    const content = [
      `PIXORAPEAK PRIVATE LIMITED — INQUIRY RECEIPT`,
      `Reference ID: ${ref}`,
      `Date: ${new Date().toLocaleString()}`,
      `---------------------------------------------`,
      `Full Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Company: ${form.companyName || 'Not specified'}`,
      `Service Required: ${form.serviceRequired}`,
      ``,
      `Message:`,
      form.message,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ref}-Inquiry.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    const summary = [
      `To: ${COMPANY_CONFIG.email}`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Company: ${form.companyName || 'N/A'}`,
      `Service: ${form.serviceRequired}`,
      `Message: ${form.message}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    '317A, Tower B, Spaze-1, Tech Park, Gurgaon, Haryana, India 122018'
  )}`;

  return (
    <section
      id="contact"
      className="py-14 sm:py-18 bg-[#EFE9DF] text-[#23211D]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
            Get in Touch
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#23211D]">
            Let&apos;s Create Something Exceptional
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-[#5C554D]">
            Have a project idea or business challenge? Connect with{' '}
            {COMPANY_CONFIG.name} and let&apos;s build a solution together.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Contact Info + Clean Interactive Map Card */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B88A5A]">
                Direct Channels
              </p>
              <h3 className="mt-1.5 text-xl font-semibold text-[#25231F]">
                {COMPANY_CONFIG.name}
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25231F] text-[#B88A5A]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6258]">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_CONFIG.email}`}
                      className="mt-0.5 block break-all text-sm sm:text-base font-medium text-[#25231F] hover:text-[#B88A5A] transition-colors"
                    >
                      {COMPANY_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25231F] text-[#B88A5A]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6258]">
                      Phone
                    </p>
                    <a
                      href={COMPANY_CONFIG.phoneHref}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-[#25231F] hover:text-[#B88A5A] transition-colors"
                    >
                      {COMPANY_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25231F] text-[#B88A5A]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6258]">
                      Registered Office
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#25231F]">
                      {COMPANY_CONFIG.registeredAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#CBB99D] text-[#1A1815]">
                    <Building2 className="h-5 w-5 text-[#9E6B36]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6258]">
                      Branch Office
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#25231F]">
                      {COMPANY_CONFIG.branchOfficeAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map in Actual Map Format */}
            <div className="overflow-hidden rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] text-[#23211D]">
              <div className="h-64 sm:h-72 w-full bg-[#E4DDD1]">
                <iframe
                  title="PIXORAPEAK PRIVATE LIMITED Registered Office Map — Spaze-1 Tech Park, Gurugram"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    'Spaze I-Tech Park, Sector 49, Gurgaon, Haryana 122018'
                  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#23211D]/10 bg-[#F7F3EC]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67B48]">
                    Gurugram Tech Corridor
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#23211D]">
                    317A, Tower B, Spaze-1, Tech Park
                  </p>
                  <p className="text-xs text-[#5C554D]">
                    Gurgaon, Haryana – 122018, India
                  </p>
                </div>

                <a
                  href={mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#23211D] px-4 py-2 text-xs font-semibold text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-8 lg:p-9"
            >
              <h3 className="text-2xl font-semibold text-[#23211D]">
                Start a Project Conversation
              </h3>
              <p className="mt-1.5 text-sm text-[#5C554D]">
                Share your goals and required capability. Fields marked with{' '}
                <span className="text-[#A67B48]">*</span> are required.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Full Name <span className="text-[#A67B48]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="e.g. Aarav Sharma"
                    className={`mt-2 w-full rounded-lg border bg-[#EFE9DF] px-4 py-3 text-sm text-[#23211D] placeholder:text-[#5C554D]/65 focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48] ${
                      errors.fullName ? 'border-red-600' : 'border-[#23211D]/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Email Address <span className="text-[#A67B48]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className={`mt-2 w-full rounded-lg border bg-[#EFE9DF] px-4 py-3 text-sm text-[#23211D] placeholder:text-[#5C554D]/65 focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48] ${
                      errors.email ? 'border-red-600' : 'border-[#23211D]/15'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="Your organization (optional)"
                    className="mt-2 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-4 py-3 text-sm text-[#23211D] placeholder:text-[#5C554D]/65 focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                  />
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Service Required <span className="text-[#A67B48]">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    required
                    value={form.serviceRequired}
                    onChange={(e) => {
                      setForm({ ...form, serviceRequired: e.target.value });
                      if (errors.serviceRequired) {
                        setErrors({ ...errors, serviceRequired: undefined });
                      }
                    }}
                    className={`mt-2 w-full rounded-lg border bg-[#EFE9DF] px-4 py-3 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48] ${
                      errors.serviceRequired ? 'border-red-600' : 'border-[#23211D]/15'
                    }`}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="General Technology Partnership">
                      General Technology Partnership
                    </option>
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1.5 text-xs text-red-700">
                      {errors.serviceRequired}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                >
                  Message <span className="text-[#A67B48]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell us about your project scope, timeline, or technical challenge..."
                  className={`mt-2 w-full rounded-lg border bg-[#EFE9DF] px-4 py-3 text-sm text-[#23211D] placeholder:text-[#5C554D]/65 focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48] ${
                    errors.message ? 'border-red-600' : 'border-[#23211D]/15'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                )}
              </div>

              {/* Validation / Colorful Submitted Confirmation */}
              {status !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 rounded-xl border p-5 text-sm ${
                    status === 'error'
                      ? 'border-red-400 bg-red-50 text-red-950'
                      : 'border-[#2D6A4F] bg-[#1B4332] text-[#ECFDF5]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {status === 'error' ? (
                      <AlertCircle className="h-5 w-5 shrink-0 text-red-700 mt-0.5" />
                    ) : (
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#40916C] text-[#FFFFFF]">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>
                    )}
                    <div className="flex-1">
                      {status === 'ready' && (
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-md bg-[#40916C]/35 border border-[#74C69D]/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#B7E4C7]">
                            Submitted
                          </span>
                          <span className="inline-flex items-center rounded-md bg-[#C5965E]/25 border border-[#C5965E]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#FDE68A]">
                            {form.serviceRequired}
                          </span>
                        </div>
                      )}
                      <p className="font-medium leading-relaxed">{statusMessage}</p>
                      {status === 'ready' && !COMPANY_CONFIG.contactFormEndpoint && (
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#C5965E] px-4 py-2 text-xs font-bold text-[#1D1B18] hover:bg-[#F7F3EC] transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Send via Email App
                          </a>
                          <button
                            type="button"
                            onClick={handleDownloadInquiry}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-[#ECFDF5] hover:bg-white/20 transition-colors"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download Receipt
                          </button>
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-[#ECFDF5] hover:bg-white/20 transition-colors"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            {copied ? 'Copied!' : 'Copy Brief'}
                          </button>
                          <button
                            type="button"
                            onClick={handleResetForm}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C5965E]/45 px-4 py-2 text-xs font-semibold text-[#FDE68A] hover:bg-[#C5965E]/15 transition-colors"
                          >
                            New Inquiry
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5C554D]">
                  Or reach us directly at{' '}
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="font-semibold text-[#23211D] underline decoration-[#A67B48]"
                  >
                    {COMPANY_CONFIG.email}
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#23211D] px-7 py-3.5 text-sm font-semibold text-[#F7F3EC] transition-colors duration-200 hover:bg-[#A67B48] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67B48]"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

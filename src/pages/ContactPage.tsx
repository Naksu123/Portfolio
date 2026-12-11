import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { PageTransition } from '../components/layout/PageTransition';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { CONTACT_DATA } from '../data/contact';

const TOPIC_PRESETS = [
  'OJT / Internship Opportunity',
  'Software / Web Project',
  'Academic Collaboration',
  'General Inquiry',
];

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPIC_PRESETS[0]);
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFormStatus({ type: 'error', text: 'Please complete your name, email, and message.' });
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      setFormStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setFormStatus({
      type: 'success',
      text: `Message prepared for ${CONTACT_DATA.email}. You can also launch your mail client directly below.`,
    });
  };

  const mailtoHref = `mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
    `[Portfolio · ${topic}] Message from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${message}\n\n---\nFrom: ${name || 'Visitor'} (${senderEmail || 'No email entered'})`
  )}`;

  return (
    <PageTransition>
      <DashboardHeader
        eyebrow="Contact & Social Media"
        title="Get in Touch"
        subtitle={CONTACT_DATA.availabilityNote}
        stats={[
          { label: 'Direct Email', value: 'Verified' },
          { label: 'Location', value: 'Bacolod City' },
        ]}
      />

      <section className="bg-[var(--paper)] py-14 text-[var(--ink-dark)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Direct Contact & Social Directory */}
            <div className="space-y-6 lg:col-span-5">
              {/* Email Card */}
              <div className="rounded-xl border border-[var(--sage-dark)] bg-[var(--charcoal)] p-6 text-[var(--ink-light)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs tracking-wider text-[var(--sage-light)] uppercase">
                    Professional Email
                  </span>
                  <span className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-light-muted)]">
                    <MapPin className="h-3 w-3 text-[var(--sage-light)]" />
                    {CONTACT_DATA.location}
                  </span>
                </div>

                <p className="mt-3 break-all font-display text-xl font-bold text-[var(--ink-light)] sm:text-2xl">
                  {CONTACT_DATA.email}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="inline-flex items-center gap-2 rounded-md bg-[var(--sage)] px-4 py-2.5 font-display text-xs font-semibold text-[var(--charcoal-deep)] transition hover:bg-[var(--sage-light)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Me</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] px-4 py-2.5 font-mono-tech text-xs text-[var(--ink-light)] transition hover:border-[var(--sage)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--sage-light)]" />
                        <span className="text-[var(--sage-light)]">Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Accounts Directory */}
              <div className="rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--paper-border)] pb-3">
                  <h2 className="font-display text-base font-bold text-[var(--ink-dark)]">
                    Social Media & Developer Profiles
                  </h2>
                  <span className="font-mono-tech text-xs font-medium text-[var(--sage-dark)]">
                    0{CONTACT_DATA.socials.length} Verified Links
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {CONTACT_DATA.socials.map((social) =>
                    social.status === 'configured' && social.url ? (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg border border-[var(--paper-border-strong)] bg-white px-4 py-3 transition hover:border-[var(--sage-dark)]"
                      >
                        <div>
                          <span className="block font-display text-sm font-semibold text-[var(--ink-dark)]">
                            {social.platform}
                          </span>
                          <span className="font-mono-tech text-xs text-[var(--sage-dark)]">
                            {social.handleOrLabel}
                          </span>
                        </div>
                        <ExternalLink className="h-4 w-4 text-[var(--sage-dark)]" />
                      </a>
                    ) : (
                      <div
                        key={social.id}
                        className="placeholder-frame flex items-center justify-between rounded-lg px-4 py-3"
                      >
                        <div>
                          <span className="block font-display text-sm font-semibold text-[var(--ink-dark)]">
                            {social.platform}
                          </span>
                          <span className="font-mono-tech text-[11px] text-[var(--placeholder-ink)]">
                            {social.handleOrLabel}
                          </span>
                        </div>
                        <PlaceholderBadge label="Pending URL" />
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Resume Download */}
              <a
                href={CONTACT_DATA.resumePath}
                download="Lemuel_Ballaran_Resume.pdf"
                className="flex items-center justify-between rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-5 transition hover:border-[var(--sage-dark)] hover:bg-white"
              >
                <div>
                  <span className="block font-display text-sm font-bold text-[var(--ink-dark)]">
                    Curriculum Vitae / Resume
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-dark-muted)]">
                    Lemuel_Ballaran_Resume.pdf
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--charcoal)] text-[var(--sage-light)]">
                  <FileDown className="h-4 w-4" />
                </span>
              </a>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[var(--ink-dark)]">
                  Send a Direct Message
                </h2>
                <p className="mt-1.5 text-sm text-[var(--ink-dark-muted)]">
                  Compose your inquiry below to validate your message and send directly to{' '}
                  <span className="font-mono-tech text-[var(--sage-dark)]">
                    {CONTACT_DATA.email}
                  </span>
                  .
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <span className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                      Topic
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {TOPIC_PRESETS.map((preset) => {
                        const active = topic === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setTopic(preset)}
                            aria-pressed={active}
                            className={`rounded-md border px-3 py-1.5 font-mono-tech text-xs transition ${
                              active
                                ? 'border-[var(--sage-dark)] bg-[var(--sage-tint)] font-semibold text-[var(--sage-dark)]'
                                : 'border-[var(--paper-border-strong)] bg-white text-[var(--ink-dark-muted)] hover:border-[var(--sage-dark)]'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-dark)] focus:border-[var(--sage-dark)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-dark)] focus:border-[var(--sage-dark)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your OJT role, project, or collaboration..."
                      className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-dark)] focus:border-[var(--sage-dark)] focus:outline-none"
                    />
                  </div>

                  {formStatus && (
                    <div
                      role="status"
                      className={`rounded-md border px-4 py-3 text-sm ${
                        formStatus.type === 'success'
                          ? 'border-[var(--sage-dark)] bg-[var(--sage-tint)] text-[var(--sage-dark)]'
                          : 'border-red-700/40 bg-red-50 text-red-800'
                      }`}
                    >
                      <p>{formStatus.text}</p>
                      {formStatus.type === 'success' && (
                        <a
                          href={mailtoHref}
                          className="mt-2 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold underline"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open prefilled email in mail app</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="font-mono-tech text-xs text-[var(--ink-dark-muted)] underline-offset-4 hover:text-[var(--sage-dark)] hover:underline"
                    >
                      Prefer direct mailto? Click here
                    </a>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--charcoal)] px-5 py-3 font-display text-sm font-semibold text-[var(--ink-light)] transition hover:bg-[var(--sage-dark)]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Prepare & Send Message</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, FileDown, Mail } from 'lucide-react';
import { CONTACT_DATA } from '../../data/contact';
import { PROFILE_DATA } from '../../data/profile';
import { NAV_ITEMS } from './Navbar';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="border-t border-[var(--charcoal-border)] bg-[var(--charcoal-deep)] text-[var(--ink-light)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--sage-border)] bg-[var(--charcoal-elevated)] font-display text-sm font-bold text-[var(--sage-light)]">
                {PROFILE_DATA.monogram}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-[var(--ink-light)]">
                  {PROFILE_DATA.fullName}
                </p>
                <p className="font-mono-tech text-xs text-[var(--ink-light-subtle)]">
                  {PROFILE_DATA.educationStatus} · {PROFILE_DATA.school}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-light-muted)]">
              Aspiring Web Developer focused on building clean, responsive, user-friendly web
              applications, full-stack systems, and modern interfaces. Open for OJT, internship, and
              web development opportunities.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--sage-border)] bg-[var(--sage-tint)] px-3.5 py-2 font-mono-tech text-xs font-medium text-[var(--sage-light)] transition hover:bg-[var(--sage)] hover:text-[var(--charcoal-deep)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{CONTACT_DATA.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] px-3 py-2 font-mono-tech text-xs text-[var(--ink-light-muted)] transition hover:border-[var(--sage)] hover:text-[var(--ink-light)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--sage-light)]" />
                    <span className="text-[var(--sage-light)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--ink-light-subtle)] uppercase">
              Dashboards
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--ink-light-muted)] transition hover:text-[var(--sage-light)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--ink-light-subtle)] uppercase">
              Credentials & Links
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={PROFILE_DATA.resumePath}
                download="Lemuel_Ballaran_Resume.pdf"
                className="inline-flex items-center justify-between rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] px-3.5 py-2.5 text-sm text-[var(--ink-light)] transition hover:border-[var(--sage)]"
              >
                <span>Download Resume</span>
                <FileDown className="h-4 w-4 text-[var(--sage-light)]" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-between rounded-md border border-[var(--charcoal-border)] px-3.5 py-2.5 text-sm text-[var(--ink-light-muted)] transition hover:border-[var(--sage-border)] hover:text-[var(--ink-light)]"
              >
                <span>Socials & Contact Form</span>
                <span className="font-mono-tech text-xs text-[var(--sage-light)]">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--charcoal-border)] pt-6 font-mono-tech text-xs text-[var(--ink-light-subtle)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved.</p>
          <p>Dark Charcoal · Warm Off-White · Subtle Sage Architecture</p>
        </div>
      </div>
    </footer>
  );
}

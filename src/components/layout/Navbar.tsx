import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown, Menu, X } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Education', to: '/education' },
  { label: 'Hobbies', to: '/hobbies' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3 text-[var(--ink-light)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sage)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--sage-border)] bg-[var(--charcoal-elevated)] font-display text-sm font-bold tracking-tight text-[var(--sage-light)] transition group-hover:border-[var(--sage)] group-hover:bg-[var(--sage)] group-hover:text-[var(--charcoal-deep)]">
            {PROFILE_DATA.monogram}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-semibold tracking-tight text-[var(--ink-light)]">
              {PROFILE_DATA.fullName}
            </span>
            <span className="block font-mono-tech text-[10px] tracking-wider text-[var(--ink-light-subtle)] uppercase">
              BSIT · UNO-R
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--ink-light)]'
                    : 'text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute right-2.5 bottom-0.5 left-2.5 h-[2px] rounded-full bg-[var(--sage-light)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE_DATA.resumePath}
            download="Lemuel_Ballaran_Resume.pdf"
            className="hidden items-center gap-2 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] px-3.5 py-2 font-mono-tech text-xs font-medium text-[var(--ink-light)] transition hover:border-[var(--sage)] hover:text-[var(--sage-light)] sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-[var(--sage-light)]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] text-[var(--ink-light)] transition hover:border-[var(--sage)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[var(--charcoal-border)] bg-[var(--charcoal)] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between rounded-md px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'border border-[var(--sage-border)] bg-[var(--sage-tint)] text-[var(--sage-light)]'
                        : 'text-[var(--ink-light-muted)] hover:bg-[var(--charcoal-elevated)] hover:text-[var(--ink-light)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage-light)]" />}
                  </Link>
                );
              })}
              <a
                href={PROFILE_DATA.resumePath}
                download="Lemuel_Ballaran_Resume.pdf"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] px-3.5 py-2.5 font-mono-tech text-xs font-medium text-[var(--ink-light)]"
              >
                <FileDown className="h-4 w-4 text-[var(--sage-light)]" />
                <span>Download Resume (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

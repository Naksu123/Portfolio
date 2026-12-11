import { type ReactNode } from 'react';

interface DashboardHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  stats?: { label: string; value: string }[];
  children?: ReactNode;
  editorial?: boolean;
}

/**
 * Consistent dark charcoal architectural header shared across all dedicated dashboards.
 */
export function DashboardHeader({
  eyebrow,
  title,
  subtitle,
  stats,
  children,
  editorial = false,
}: DashboardHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--charcoal-border)] bg-[var(--charcoal-deep)] bg-architectural-grid text-[var(--ink-light)]">
      <div className="bg-studio-lighting pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-widest text-[var(--sage-light)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage-light)]" />
              <span>{eyebrow}</span>
            </div>

            <h1
              className={`mt-3 tracking-tight text-[var(--ink-light)] ${
                editorial
                  ? 'font-serif-editorial text-4xl italic sm:text-5xl lg:text-6xl'
                  : 'font-display text-3xl font-bold sm:text-4xl lg:text-5xl'
              }`}
            >
              {title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-light-muted)] sm:text-lg">
              {subtitle}
            </p>
          </div>

          {stats && stats.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)]/85 px-4 py-3"
                >
                  <p className="font-mono-tech text-[11px] tracking-wider text-[var(--ink-light-subtle)] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[var(--ink-light)]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

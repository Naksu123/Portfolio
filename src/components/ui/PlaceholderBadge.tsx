import { PencilLine } from 'lucide-react';

interface PlaceholderBadgeProps {
  label?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Distinct badge marking editable placeholder data so unverified slots
 * are never mistaken for confirmed facts.
 */
export function PlaceholderBadge({
  label = 'Editable Placeholder',
  tone = 'light',
  className = '',
}: PlaceholderBadgeProps) {
  const toneClasses =
    tone === 'dark'
      ? 'border-[rgba(214,188,146,0.45)] bg-[rgba(154,129,92,0.16)] text-[var(--placeholder-ink-light)]'
      : 'border-[var(--placeholder-border)] bg-[var(--placeholder-bg)] text-[var(--placeholder-ink)]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-0.5 font-mono-tech text-[11px] font-medium tracking-wide uppercase ${toneClasses} ${className}`}
    >
      <PencilLine className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

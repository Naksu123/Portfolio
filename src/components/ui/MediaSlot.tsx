import { useState } from 'react';
import { Expand, ImagePlus, ZoomIn } from 'lucide-react';
import { LightboxModal } from './LightboxModal';
import { PlaceholderBadge } from './PlaceholderBadge';

interface MediaSlotProps {
  src: string | null;
  alt: string;
  caption?: string;
  placeholderTitle: string;
  placeholderHint: string;
  aspectClass?: string;
  tone?: 'light' | 'dark';
  monogramFallback?: string;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  variant?: 'default' | 'certificate' | 'portrait' | 'logo';
  onInspect?: () => void;
}

/**
 * Displays a verified image with lightbox zoom, archival certificate matting,
 * studio portrait framing, or a clear editable placeholder slot.
 */
export function MediaSlot({
  src,
  alt,
  caption,
  placeholderTitle,
  placeholderHint,
  aspectClass = 'aspect-[4/3]',
  tone = 'light',
  monogramFallback,
  fit = 'cover',
  objectPosition = 'object-center',
  variant = 'default',
  onInspect,
}: MediaSlotProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleOpen = () => {
    if (onInspect) {
      onInspect();
    } else {
      setLightboxOpen(true);
    }
  };

  if (src) {
    if (variant === 'certificate') {
      return (
        <>
          <button
            type="button"
            onClick={handleOpen}
            aria-label={`View full certificate: ${alt}`}
            className={`group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg border p-3 text-left transition ${
              tone === 'dark'
                ? 'border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] hover:border-[var(--sage)]'
                : 'border-[var(--paper-border-strong)] bg-[#EAE5DB] hover:border-[var(--sage-dark)]'
            } ${aspectClass}`}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={`max-h-full max-w-full rounded-sm ${
                fit === 'cover' ? 'h-full w-full object-cover' : 'object-contain'
              } ${objectPosition} shadow-[0_8px_24px_-8px_rgba(24,26,25,0.32)] transition duration-300 group-hover:scale-[1.015]`}
            />
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)]/90 px-2.5 py-1 font-mono-tech text-[10px] text-[var(--ink-light)] shadow-sm transition group-hover:border-[var(--sage)] group-hover:text-[var(--sage-light)]">
              <ZoomIn className="h-3 w-3" />
              <span>View Full</span>
            </span>
          </button>
          {caption && (
            <p
              className={`mt-2 font-mono-tech text-xs ${
                tone === 'dark' ? 'text-[var(--ink-light-muted)]' : 'text-[var(--ink-dark-muted)]'
              }`}
            >
              {caption}
            </p>
          )}
          {!onInspect && (
            <LightboxModal
              image={lightboxOpen ? { src, caption: caption ?? alt } : null}
              onClose={() => setLightboxOpen(false)}
            />
          )}
        </>
      );
    }

    if (variant === 'portrait') {
      return (
        <>
          <div
            className={`group relative overflow-hidden rounded-xl border border-[var(--paper-border-strong)] bg-white p-2.5 shadow-[0_14px_34px_-18px_rgba(24,26,25,0.28)]`}
          >
            <div className={`relative overflow-hidden rounded-lg bg-[#F7F6F2] ${aspectClass}`}>
              <img
                src={src}
                alt={alt}
                className={`h-full w-full ${
                  fit === 'contain' ? 'object-contain' : 'object-cover'
                } ${objectPosition} transition duration-500 group-hover:scale-[1.02]`}
              />
              <button
                type="button"
                onClick={handleOpen}
                aria-label={`Inspect ${alt}`}
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)]/85 px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-light)] opacity-90 transition hover:border-[var(--sage)] hover:text-[var(--sage-light)]"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Inspect</span>
              </button>
            </div>
            {caption && (
              <div className="mt-2.5 flex items-center justify-between px-1 pb-0.5">
                <span className="font-mono-tech text-[11px] font-medium text-[var(--ink-dark-muted)]">
                  {caption}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage-dark)]" />
              </div>
            )}
          </div>
          {!onInspect && (
            <LightboxModal
              image={lightboxOpen ? { src, caption: caption ?? alt } : null}
              onClose={() => setLightboxOpen(false)}
            />
          )}
        </>
      );
    }

    if (variant === 'logo') {
      return (
        <>
          <div
            className={`group relative flex items-center justify-center overflow-hidden rounded-xl border border-[var(--paper-border-strong)] bg-white p-5 shadow-sm ${aspectClass}`}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-[1.03]"
            />
          </div>
          {caption && (
            <p
              className={`mt-2 text-center font-mono-tech text-xs ${
                tone === 'dark' ? 'text-[var(--ink-light-muted)]' : 'text-[var(--ink-dark-muted)]'
              }`}
            >
              {caption}
            </p>
          )}
        </>
      );
    }

    return (
      <>
        <div
          className={`group relative overflow-hidden rounded-lg border ${
            tone === 'dark'
              ? 'border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)]'
              : 'border-[var(--paper-border-strong)] bg-[var(--paper-muted)]'
          } ${aspectClass}`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className={`h-full w-full ${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            } ${objectPosition} transition duration-500 group-hover:scale-[1.03]`}
          />
          <button
            type="button"
            onClick={handleOpen}
            aria-label={`Inspect ${alt}`}
            className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)]/85 px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-light)] opacity-90 transition hover:border-[var(--sage)] hover:text-[var(--sage-light)]"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Inspect</span>
          </button>
        </div>
        {caption && (
          <p
            className={`mt-2 font-mono-tech text-xs ${
              tone === 'dark' ? 'text-[var(--ink-light-muted)]' : 'text-[var(--ink-dark-muted)]'
            }`}
          >
            {caption}
          </p>
        )}
        {!onInspect && (
          <LightboxModal
            image={lightboxOpen ? { src, caption: caption ?? alt } : null}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div
      className={`placeholder-frame relative flex flex-col items-center justify-center overflow-hidden rounded-lg p-5 text-center ${aspectClass} ${
        tone === 'dark'
          ? 'border-[rgba(214,188,146,0.38)] bg-[rgba(154,129,92,0.08)]'
          : ''
      }`}
    >
      {monogramFallback ? (
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--sage-border)] bg-[var(--charcoal)] font-display text-xl font-bold tracking-tight text-[var(--ink-light)]">
          {monogramFallback}
        </div>
      ) : (
        <div
          className={`mb-3 flex h-11 w-11 items-center justify-center rounded-md border ${
            tone === 'dark'
              ? 'border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] text-[var(--sage-light)]'
              : 'border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] text-[var(--sage-dark)]'
          }`}
        >
          <ImagePlus className="h-5 w-5" aria-hidden="true" />
        </div>
      )}

      <PlaceholderBadge tone={tone} label="Image Slot · Editable" className="mb-2" />
      <p
        className={`font-display text-sm font-semibold ${
          tone === 'dark' ? 'text-[var(--ink-light)]' : 'text-[var(--ink-dark)]'
        }`}
      >
        {placeholderTitle}
      </p>
      <p
        className={`mt-1 max-w-xs font-mono-tech text-[11px] leading-relaxed ${
          tone === 'dark' ? 'text-[var(--ink-light-muted)]' : 'text-[var(--ink-dark-muted)]'
        }`}
      >
        {placeholderHint}
      </p>
    </div>
  );
}

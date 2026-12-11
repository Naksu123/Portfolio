import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface LightboxModalProps {
  image: { src: string; caption?: string; subtitle?: string } | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  counterLabel?: string;
}

export function LightboxModal({
  image,
  onClose,
  onPrev,
  onNext,
  counterLabel,
}: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={image.caption ?? 'Image preview'}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative flex max-h-[92vh] max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top controls */}
            <div className="mb-2.5 flex items-center justify-between gap-4 px-1">
              <div className="min-w-0">
                {counterLabel && (
                  <span className="font-mono-tech text-[11px] tracking-wider text-[var(--sage-light)] uppercase">
                    {counterLabel}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous image"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)] text-[var(--ink-light)] transition hover:border-[var(--sage)] hover:text-[var(--sage-light)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next image"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)] text-[var(--ink-light)] transition hover:border-[var(--sage)] hover:text-[var(--sage-light)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)] text-[var(--ink-light)] transition hover:border-[var(--sage)] hover:text-[var(--sage-light)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-[#111211] p-2">
              <img
                src={image.src}
                alt={image.caption ?? 'Preview'}
                className="max-h-[73vh] w-auto rounded object-contain"
              />
            </div>

            {(image.caption || image.subtitle) && (
              <div className="mt-3 px-1">
                {image.caption && (
                  <p className="font-display text-sm font-semibold text-[var(--ink-light)]">
                    {image.caption}
                  </p>
                )}
                {image.subtitle && (
                  <p className="mt-0.5 font-mono-tech text-xs text-[var(--ink-light-muted)]">
                    {image.subtitle}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

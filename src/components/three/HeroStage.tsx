import { Suspense, lazy, useEffect, useState } from 'react';
import { type HeroLens } from './HeroScene3D';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

const LENS_OPTIONS: { id: HeroLens; label: string; caption: string }[] = [
  { id: 'all', label: 'All Systems', caption: 'Integrated BSIT Architecture' },
  { id: 'web-mobile', label: 'Web & Mobile', caption: 'Interactive Interfaces & Apps' },
  { id: 'cloud', label: 'Cloud', caption: 'AWS Cloud Computing Focus' },
  { id: 'data', label: 'Data Science', caption: 'Analysis & Valuation Modeling' },
];

function ArchitecturalFallback({ lens }: { lens: HeroLens }) {
  const active = LENS_OPTIONS.find((item) => item.id === lens) ?? LENS_OPTIONS[0];
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <svg
        viewBox="0 0 240 240"
        className="h-52 w-52 text-[var(--sage-light)]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="96" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        <ellipse
          cx="120"
          cy="120"
          rx="98"
          ry="40"
          transform="rotate(-24 120 120)"
          stroke="#F4F1EA"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="86"
          ry="34"
          transform="rotate(28 120 120)"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <polygon
          points="120,64 168,94 168,146 120,176 72,146 72,94"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(125,155,132,0.12)"
        />
        <line x1="72" y1="94" x2="168" y2="146" stroke="currentColor" strokeOpacity="0.45" />
        <line x1="168" y1="94" x2="72" y2="146" stroke="currentColor" strokeOpacity="0.45" />
      </svg>
      <p className="mt-3 font-mono-tech text-xs text-[var(--sage-light)]">{active.caption}</p>
    </div>
  );
}

export function HeroStage() {
  const [lens, setLens] = useState<HeroLens>('all');
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setCanRenderWebGL(false);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  const currentLens = LENS_OPTIONS.find((item) => item.id === lens) ?? LENS_OPTIONS[0];

  return (
    <div className="relative flex flex-col">
      <div className="relative h-[340px] w-full overflow-hidden rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)]/85 sm:h-[420px] lg:h-[460px]">
        {/* Subtle calibration corner ticks */}
        <div
          className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-light-subtle)]"
          aria-hidden="true"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--sage-light)]" />
          <span>INTERACTIVE 3D STAGE</span>
        </div>

        <div
          className="pointer-events-none absolute top-4 right-4 z-10 rounded border border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/80 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-[var(--sage-light)] uppercase"
          aria-live="polite"
        >
          {currentLens.caption}
        </div>

        {canRenderWebGL ? (
          <WebGLErrorBoundary fallback={<ArchitecturalFallback lens={lens} />}>
            <Suspense fallback={<ArchitecturalFallback lens={lens} />}>
              <HeroScene3D lens={lens} />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <ArchitecturalFallback lens={lens} />
        )}

        <div className="pointer-events-none absolute bottom-3 left-4 font-mono-tech text-[10px] text-[var(--ink-light-subtle)]">
          Move cursor to tilt · Switch domain layers below
        </div>
      </div>

      {/* Domain Lens Switcher */}
      <div
        role="group"
        aria-label="3D sculpture domain layer switcher"
        className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {LENS_OPTIONS.map((option) => {
          const active = option.id === lens;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setLens(option.id)}
              aria-pressed={active}
              className={`rounded-md border px-3 py-2 text-left transition ${
                active
                  ? 'border-[var(--sage)] bg-[var(--sage-tint)] text-[var(--ink-light)]'
                  : 'border-[var(--charcoal-border)] bg-[var(--charcoal)] text-[var(--ink-light-muted)] hover:border-[var(--charcoal-border-strong)] hover:text-[var(--ink-light)]'
              }`}
            >
              <span className="block font-display text-xs font-semibold">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

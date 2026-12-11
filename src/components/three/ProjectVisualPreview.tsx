import { useState } from 'react';
import { BookOpen, Cloud, Database, Layers, Monitor, Smartphone, TrendingUp } from 'lucide-react';
import { type ProjectItem } from '../../data/projects';
import { MediaSlot } from '../ui/MediaSlot';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { WattipidPhone3D } from './WattipidPhone3D';

interface ProjectVisualPreviewProps {
  project: ProjectItem;
  mode?: 'card' | 'detail';
}

/**
 * Renders verified project previews/screenshots, and for Wattipid in detail mode
 * lets visitors switch between the live web platform preview and the interactive 3D phone UI.
 */
export function ProjectVisualPreview({ project, mode = 'card' }: ProjectVisualPreviewProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [wattipidView, setWattipidView] = useState<'platform' | 'phone3d'>('platform');

  const showWattipidToggle = project.previewTheme === 'mobile-3d' && mode === 'detail';

  if (project.screenshots.length > 0 && !(showWattipidToggle && wattipidView === 'phone3d')) {
    const activeShot = project.screenshots[activeShotIndex] ?? project.screenshots[0];
    const isContainedLogo = activeShot.fit === 'contain';

    return (
      <div className="space-y-3">
        {showWattipidToggle && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] text-[var(--ink-light-muted)] uppercase">
              Preview Stage
            </span>
            <div className="inline-flex rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] p-0.5">
              <button
                type="button"
                onClick={() => setWattipidView('platform')}
                className="inline-flex items-center gap-1.5 rounded bg-[var(--sage)] px-3 py-1 font-mono-tech text-[11px] font-semibold text-[var(--charcoal-deep)]"
              >
                <Monitor className="h-3 w-3" />
                <span>Live Platform Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setWattipidView('phone3d')}
                className="inline-flex items-center gap-1.5 rounded px-3 py-1 font-mono-tech text-[11px] text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
              >
                <Smartphone className="h-3 w-3" />
                <span>Interactive 3D Mobile UI</span>
              </button>
            </div>
          </div>
        )}

        {isContainedLogo ? (
          <div
            className={`overflow-hidden rounded-xl border border-[var(--charcoal-border-strong)] bg-[#070707] p-6 ${
              mode === 'detail' ? 'aspect-[16/9]' : 'aspect-[16/10]'
            } flex items-center justify-center`}
          >
            <img
              src={activeShot.src}
              alt={`${project.title} — ${activeShot.caption}`}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ) : (
          <MediaSlot
            src={activeShot.src}
            alt={`${project.title} — ${activeShot.caption}`}
            caption={activeShot.caption}
            placeholderTitle={project.title}
            placeholderHint="Update screenshots in src/data/projects.ts"
            aspectClass={mode === 'detail' ? 'aspect-[16/9]' : 'aspect-[16/10]'}
            fit="cover"
            tone="dark"
          />
        )}

        {isContainedLogo && (
          <p className="font-mono-tech text-xs text-[var(--ink-light-muted)]">
            {activeShot.caption}
          </p>
        )}

        {project.screenshots.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {project.screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveShotIndex(idx)}
                className={`rounded border px-2.5 py-1 font-mono-tech text-[11px] transition ${
                  idx === activeShotIndex
                    ? 'border-[var(--sage)] bg-[var(--sage-tint)] text-[var(--sage-light)]'
                    : 'border-[var(--charcoal-border)] text-[var(--ink-light-muted)] hover:border-[var(--charcoal-border-strong)]'
                }`}
              >
                0{idx + 1} · {shot.caption}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (project.previewTheme === 'mobile-3d') {
    return (
      <div className="space-y-3">
        {showWattipidToggle && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] text-[var(--ink-light-muted)] uppercase">
              Preview Stage
            </span>
            <div className="inline-flex rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] p-0.5">
              <button
                type="button"
                onClick={() => setWattipidView('platform')}
                className="inline-flex items-center gap-1.5 rounded px-3 py-1 font-mono-tech text-[11px] text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
              >
                <Monitor className="h-3 w-3" />
                <span>Live Platform Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setWattipidView('phone3d')}
                className="inline-flex items-center gap-1.5 rounded bg-[var(--sage)] px-3 py-1 font-mono-tech text-[11px] font-semibold text-[var(--charcoal-deep)]"
              >
                <Smartphone className="h-3 w-3" />
                <span>Interactive 3D Mobile UI</span>
              </button>
            </div>
          </div>
        )}
        <div className="rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] bg-architectural-grid p-5 sm:p-7">
          <WattipidPhone3D compact={mode === 'card'} />
        </div>
      </div>
    );
  }

  if (project.previewTheme === 'cloud') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)] bg-architectural-grid p-6 text-[var(--ink-light)]">
        <div className="flex items-center justify-between border-b border-[var(--charcoal-border)] pb-3">
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-[var(--sage-light)]" />
            <span className="font-mono-tech text-xs text-[var(--ink-light)]">
              Cloud Web Interface
            </span>
          </div>
          <PlaceholderBadge tone="dark" label="Preview · Editable" />
        </div>
      </div>
    );
  }

  if (project.previewTheme === 'lms') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--paper-border-strong)] bg-[#FAF6EC] p-6 text-[var(--ink-dark)]">
        <div className="flex items-center justify-between border-b border-[rgba(24,26,25,0.1)] pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[var(--sage-dark)]" />
            <span className="font-display text-sm font-semibold">
              Early Childhood LMS · Ages 4–6
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewTheme === 'datascience') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] p-6 text-[var(--ink-light)]">
        <div className="flex items-center justify-between border-b border-[var(--charcoal-border)] pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[var(--sage-light)]" />
            <span className="font-mono-tech text-xs">AutoValuate · Data Science Pipeline</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] p-6 text-[var(--ink-light)]">
      <div className="flex items-center justify-between border-b border-[var(--charcoal-border)] pb-3">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-[var(--sage-light)]" />
          <span className="font-mono-tech text-xs">
            NAEK Piso WiFi · Inventory & Equipment Ledger
          </span>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]">
        <div className="grid grid-cols-3 border-b border-[var(--charcoal-border)] px-3.5 py-2 font-mono-tech text-[10px] text-[var(--sage-light)] uppercase">
          <span>Record Module</span>
          <span>Scope</span>
          <span>Status</span>
        </div>
        {[
          ['Product & Equipment Records', 'Structured CRUD', 'Core Scope'],
          ['Inventory Monitoring', 'Stock & item tracking', 'Core Scope'],
          ['Database Management', 'Organized relational records', 'SE Subject'],
        ].map(([mod, scope, status]) => (
          <div
            key={mod}
            className="grid grid-cols-3 border-b border-[var(--charcoal-border)]/60 px-3.5 py-2.5 text-xs last:border-b-0"
          >
            <span className="flex items-center gap-1.5 font-medium text-[var(--ink-light)]">
              <Layers className="h-3 w-3 text-[var(--sage-light)]" />
              {mod}
            </span>
            <span className="text-[var(--ink-light-muted)]">{scope}</span>
            <span className="font-mono-tech text-[11px] text-[var(--sage-light)]">{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

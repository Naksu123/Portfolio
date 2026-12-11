import { useMemo, useState } from 'react';
import { Camera, MapPin } from 'lucide-react';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { PageTransition } from '../components/layout/PageTransition';
import { LightboxModal } from '../components/ui/LightboxModal';
import { MediaSlot } from '../components/ui/MediaSlot';
import { HOBBIES, HOBBY_CATEGORIES } from '../data/hobbies';

interface PhotoEntry {
  src: string;
  caption: string;
  subtitle: string;
}

/**
 * Editorial magazine layout — intentionally distinct from the structured Projects dashboard.
 */
export function HobbiesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? HOBBIES
      : HOBBIES.filter((h) => h.category === selectedCategory);

  const leadItem =
    filtered.find((h) => h.editorialLayout === 'feature-lead') ??
    filtered.find((h) => h.editorialLayout === 'split-editorial');
  const splitItems = filtered.filter(
    (h) => h.id !== leadItem?.id && h.editorialLayout === 'split-editorial'
  );
  const galleryItem = filtered.find((h) => h.editorialLayout === 'gallery-plate');

  const allPhotos = useMemo<PhotoEntry[]>(() => {
    const list: PhotoEntry[] = [];
    for (const hobby of HOBBIES) {
      if (hobby.coverImage) {
        list.push({
          src: hobby.coverImage,
          caption: hobby.title,
          subtitle: `${hobby.location ?? hobby.category} · ${hobby.category}`,
        });
      }
      for (const shot of hobby.galleryImages) {
        list.push({
          src: shot.src,
          caption: shot.title,
          subtitle: `${shot.location} · ${hobby.category}`,
        });
      }
    }
    return list;
  }, []);

  const openPhoto = (src: string | null) => {
    if (!src) return;
    const idx = allPhotos.findIndex((p) => p.src === src);
    if (idx >= 0) setLightboxIndex(idx);
  };

  const activePhoto = lightboxIndex !== null ? allPhotos[lightboxIndex] ?? null : null;

  return (
    <PageTransition>
      <DashboardHeader
        eyebrow="Personal Journal & Editorial"
        title="Life Outside the Code"
        subtitle="Capturing golden-hour horizons across Canlaon’s mountain ridges and unwinding along the waterfront at BREDCO Port in Bacolod City."
        editorial
        stats={[
          { label: 'Captured Photos', value: `0${allPhotos.length}` },
          { label: 'Locations', value: 'Canlaon · BREDCO' },
        ]}
      >
        <div
          role="group"
          aria-label="Filter hobbies by category"
          className="flex flex-wrap gap-2"
        >
          {HOBBY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-md border px-3.5 py-1.5 font-mono-tech text-xs transition ${
                  active
                    ? 'border-[var(--sage)] bg-[var(--sage)] font-semibold text-[var(--charcoal-deep)]'
                    : 'border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] text-[var(--ink-light-muted)] hover:border-[var(--sage-border)] hover:text-[var(--ink-light)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </DashboardHeader>

      {/* Lead & Split Editorial Spreads — Warm Off-White */}
      {(leadItem || splitItems.length > 0) && (
        <section className="bg-[var(--paper)] py-14 text-[var(--ink-dark)] sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--paper-border-strong)] pb-4">
              <span className="flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-dark-muted)] uppercase">
                <Camera className="h-3.5 w-3.5 text-[var(--sage-dark)]" />
                <span>Scenic Photography & Golden Hour Journal</span>
              </span>
              <span className="font-mono-tech text-xs text-[var(--sage-dark)]">
                Click any photograph to inspect full frame
              </span>
            </div>

            {leadItem && (
              <article className="grid items-center gap-8 rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <MediaSlot
                    src={leadItem.coverImage}
                    alt={leadItem.title}
                    placeholderTitle="Lead Hobby Photograph"
                    placeholderHint="Drop photo in public/assets/hobbies/"
                    aspectClass="aspect-[16/10] max-h-[340px] w-full"
                    tone="light"
                    onInspect={() => openPhoto(leadItem.coverImage)}
                  />
                </div>

                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-xs font-semibold text-[var(--sage-dark)]">
                      NO. {leadItem.issueNumber}
                    </span>
                    <span className="rounded border border-[var(--paper-border-strong)] bg-[var(--paper)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--ink-dark-muted)]">
                      {leadItem.category}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif-editorial text-3xl leading-tight text-[var(--ink-dark)] sm:text-4xl">
                    {leadItem.title}
                  </h2>

                  {leadItem.location && (
                    <p className="mt-2 flex items-center gap-1.5 font-mono-tech text-xs text-[var(--sage-dark)]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{leadItem.location}</span>
                    </p>
                  )}

                  <blockquote className="mt-4 border-l-2 border-[var(--sage-dark)] pl-4 font-serif-editorial text-lg italic text-[var(--sage-dark)] sm:text-xl">
                    {leadItem.pullQuote}
                  </blockquote>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dark-muted)] sm:text-base">
                    {leadItem.description}
                  </p>
                </div>
              </article>
            )}

            {/* Two-Column Magazine Feature Spread */}
            {splitItems.length > 0 && (
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {splitItems.map((hobby) => (
                  <article
                    key={hobby.id}
                    className="flex flex-col justify-between rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-5"
                  >
                    <div>
                      <MediaSlot
                        src={hobby.coverImage}
                        alt={hobby.title}
                        placeholderTitle={`Hobby ${hobby.issueNumber} Photo`}
                        placeholderHint="Drop photo in public/assets/hobbies/"
                        aspectClass="aspect-[4/3] max-h-[290px] w-full"
                        tone="light"
                        onInspect={() => openPhoto(hobby.coverImage)}
                      />
                      <div className="mt-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tech text-xs font-semibold text-[var(--sage-dark)]">
                            NO. {hobby.issueNumber}
                          </span>
                          <span className="rounded border border-[var(--paper-border-strong)] bg-[var(--paper)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink-dark-muted)]">
                            {hobby.category}
                          </span>
                          {hobby.location && (
                            <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-dark-muted)]">
                              <MapPin className="h-3 w-3 text-[var(--sage-dark)]" />
                              {hobby.location}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 font-serif-editorial text-2xl text-[var(--ink-dark)] sm:text-3xl">
                          {hobby.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-dark-muted)]">
                          {hobby.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Photographic Contact Sheet Band — Dark Charcoal */}
      {galleryItem && (
        <section className="border-t border-[var(--charcoal-border)] bg-[var(--charcoal)] py-16 text-[var(--ink-light)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--charcoal-border)] pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-tech text-xs text-[var(--sage-light)] uppercase">
                  NO. {galleryItem.issueNumber} · {galleryItem.category}
                  {galleryItem.location ? ` · ${galleryItem.location}` : ''}
                </span>
                <h2 className="mt-2 font-serif-editorial text-3xl italic sm:text-4xl">
                  {galleryItem.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--ink-light-muted)]">
                  {galleryItem.description}
                </p>
              </div>
              <span className="font-mono-tech text-xs text-[var(--sage-light)]">
                0{galleryItem.galleryImages.length} Frames
              </span>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {galleryItem.galleryImages.map((shot) => (
                <article
                  key={shot.src}
                  className="rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)] p-5"
                >
                  <MediaSlot
                    src={shot.src}
                    alt={shot.caption}
                    placeholderTitle="Scenic Snapshot"
                    placeholderHint="Add to galleryImages in src/data/hobbies.ts"
                    aspectClass="aspect-[4/3] max-h-[270px] w-full"
                    tone="dark"
                    onInspect={() => openPhoto(shot.src)}
                  />
                  <div className="mt-4">
                    <p className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--sage-light)]">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{shot.location}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif-editorial text-2xl text-[var(--ink-light)]">
                      {shot.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-muted)]">
                      {shot.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <LightboxModal
        image={activePhoto}
        counterLabel={
          lightboxIndex !== null && allPhotos.length > 0
            ? `Photo ${lightboxIndex + 1} of ${allPhotos.length}`
            : undefined
        }
        onClose={() => setLightboxIndex(null)}
        onPrev={
          allPhotos.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev - 1 + allPhotos.length) % allPhotos.length
                )
            : undefined
        }
        onNext={
          allPhotos.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % allPhotos.length
                )
            : undefined
        }
      />
    </PageTransition>
  );
}

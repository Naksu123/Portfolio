import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  LayoutGrid,
  List,
  Plus,
  X,
} from 'lucide-react';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { PageTransition } from '../components/layout/PageTransition';
import { LightboxModal } from '../components/ui/LightboxModal';
import { MediaSlot } from '../components/ui/MediaSlot';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import {
  ACHIEVEMENTS,
  ACHIEVEMENT_CATEGORIES,
  type AchievementCategory,
  type AchievementItem,
} from '../data/achievements';

export function AchievementsPage() {
  const [items, setItems] = useState<AchievementItem[]>(ACHIEVEMENTS);
  const [category, setCategory] = useState<'All' | AchievementCategory>('All');
  const [ascending, setAscending] = useState(true);
  const [viewMode, setViewMode] = useState<'timeline' | 'gallery'>('timeline');
  const [expandedId, setExpandedId] = useState<string | null>(
    ACHIEVEMENTS.find((a) => !a.isPlaceholder)?.id ?? null
  );
  const [builderOpen, setBuilderOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Draft form state for easily previewing & exporting a new achievement
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState<AchievementCategory>('College');
  const [draftDate, setDraftDate] = useState('');
  const [draftIssuer, setDraftIssuer] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftDetail, setDraftDetail] = useState('');
  const [draftImage, setDraftImage] = useState<string | null>(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const verifiedCount = useMemo(
    () => items.filter((item) => !item.isPlaceholder).length,
    [items]
  );

  const visibleItems = useMemo(() => {
    const filtered =
      category === 'All'
        ? items
        : items.filter(
            (item) =>
              item.category === category || item.secondaryCategories?.includes(category)
          );
    return [...filtered].sort((a, b) =>
      ascending ? a.sortOrder - b.sortOrder : b.sortOrder - a.sortOrder
    );
  }, [items, category, ascending]);

  const certificateGalleryItems = useMemo(
    () => visibleItems.filter((item) => Boolean(item.certificateImage)),
    [visibleItems]
  );

  const activeLightboxItem =
    lightboxIndex !== null ? certificateGalleryItems[lightboxIndex] ?? null : null;

  const openLightboxForItem = (itemId: string) => {
    const idx = certificateGalleryItems.findIndex((entry) => entry.id === itemId);
    if (idx >= 0) setLightboxIndex(idx);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDraftImage(URL.createObjectURL(file));
  };

  const generatedSnippet = `{
  id: 'ach-${Date.now()}',
  title: '${(draftTitle || 'Achievement Title').replace(/'/g, "\\'")}',
  category: '${draftCategory}',
  dateLabel: '${(draftDate || '2026').replace(/'/g, "\\'")}',
  sortOrder: ${items.length + 1},
  issuerOrSchool: '${(draftIssuer || 'University of Negros Occidental–Recoletos').replace(/'/g, "\\'")}',
  description: '${(draftDescription || 'Description of achievement').replace(/'/g, "\\'")}',
  details: ['${(draftDetail || 'Supporting detail').replace(/'/g, "\\'")}'],
  certificateImage: '/assets/certificates/your-certificate.jpg',
  orientation: 'landscape',
  isPlaceholder: false,
},`;

  const handleAddPreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    const newEntry: AchievementItem = {
      id: `ach-preview-${Date.now()}`,
      title: draftTitle.trim(),
      category: draftCategory,
      dateLabel: draftDate.trim() || 'Date Pending',
      sortOrder: items.length + 1,
      issuerOrSchool: draftIssuer.trim() || 'Issuer Pending',
      description: draftDescription.trim() || 'Added in local preview.',
      details: draftDetail.trim() ? [draftDetail.trim()] : [],
      certificateImage: draftImage,
      orientation: 'landscape',
      isPlaceholder: false,
    };
    setItems((prev) => [...prev, newEntry]);
    setExpandedId(newEntry.id);
    setDraftTitle('');
    setDraftDate('');
    setDraftIssuer('');
    setDraftDescription('');
    setDraftDetail('');
    setDraftImage(null);
    setBuilderOpen(false);
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(generatedSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2200);
    } catch {
      setCopiedSnippet(false);
    }
  };

  return (
    <PageTransition>
      <DashboardHeader
        eyebrow="Achievements Dashboard"
        title="Chronological Achievements & Certificates"
        subtitle="Verified academic honors, TESDA/DepEd training, On-the-Job Training completion, leadership recognition, and UNO-R Dean's List citations from Senior High School through College."
        stats={[
          { label: 'Verified Certificates', value: `${verifiedCount}` },
          { label: 'Categories', value: '05' },
        ]}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter achievements by category"
            className="flex flex-wrap gap-2"
          >
            {ACHIEVEMENT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-md border px-3 py-1.5 font-mono-tech text-xs transition ${
                    active
                      ? 'border-[var(--sage)] bg-[var(--sage)] font-semibold text-[var(--charcoal-deep)]'
                      : 'border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] text-[var(--ink-light-muted)] hover:border-[var(--sage-border)] hover:text-[var(--ink-light)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* View Mode Switcher */}
            <div
              role="group"
              aria-label="Achievements layout view"
              className="inline-flex rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('timeline')}
                aria-pressed={viewMode === 'timeline'}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono-tech text-xs transition ${
                  viewMode === 'timeline'
                    ? 'bg-[var(--sage)] font-semibold text-[var(--charcoal-deep)]'
                    : 'text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Timeline</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                aria-pressed={viewMode === 'gallery'}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono-tech text-xs transition ${
                  viewMode === 'gallery'
                    ? 'bg-[var(--sage)] font-semibold text-[var(--charcoal-deep)]'
                    : 'text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Certificate Wall</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAscending((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] px-3 py-2 font-mono-tech text-xs text-[var(--ink-light)] transition hover:border-[var(--sage)]"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-[var(--sage-light)]" />
              <span>{ascending ? 'Chronological (2022 → 2026)' : 'Latest First'}</span>
            </button>

            <button
              type="button"
              onClick={() => setBuilderOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--sage)] px-3.5 py-2 font-display text-xs font-semibold text-[var(--charcoal-deep)] transition hover:bg-[var(--sage-light)]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Achievement</span>
            </button>
          </div>
        </div>
      </DashboardHeader>

      <section className="bg-[var(--paper)] py-14 text-[var(--ink-dark)] sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--paper-border)] pb-4">
            <p className="font-mono-tech text-xs text-[var(--ink-dark-muted)]">
              Showing {visibleItems.length} entries ({certificateGalleryItems.length} certificates
              with images — click any certificate to inspect full-screen)
            </p>
          </div>

          {/* Interactive Add Achievement Helper Drawer */}
          {builderOpen && (
            <div className="mb-10 rounded-xl border border-[var(--sage-dark)] bg-[var(--paper-elevated)] p-6 shadow-md">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--paper-border)] pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--ink-dark)]">
                    Add & Preview Achievement
                  </h2>
                  <p className="mt-1 text-xs text-[var(--ink-dark-muted)]">
                    Preview a new record immediately on your timeline and copy the TypeScript entry to
                    persist it in <code className="font-mono-tech">src/data/achievements.ts</code>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBuilderOpen(false)}
                  aria-label="Close builder"
                  className="rounded p-1 text-[var(--ink-dark-muted)] hover:bg-[var(--paper-muted)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAddPreview} className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    Achievement Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="e.g., Dean's List Recognition"
                    className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--sage-dark)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    Category
                  </label>
                  <select
                    value={draftCategory}
                    onChange={(e) => setDraftCategory(e.target.value as AchievementCategory)}
                    className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--sage-dark)] focus:outline-none"
                  >
                    {ACHIEVEMENT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    Date / Academic Year
                  </label>
                  <input
                    type="text"
                    value={draftDate}
                    onChange={(e) => setDraftDate(e.target.value)}
                    placeholder="e.g., May 2025"
                    className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--sage-dark)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    School / Issuing Organization
                  </label>
                  <input
                    type="text"
                    value={draftIssuer}
                    onChange={(e) => setDraftIssuer(e.target.value)}
                    placeholder="e.g., UNO-R / Organization"
                    className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--sage-dark)] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={draftDescription}
                    onChange={(e) => setDraftDescription(e.target.value)}
                    placeholder="Describe the achievement or certificate..."
                    className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--sage-dark)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    Additional Note (Expandable)
                  </label>
                  <input
                    type="text"
                    value={draftDetail}
                    onChange={(e) => setDraftDetail(e.target.value)}
                    placeholder="e.g., Credential ID or citation note"
                    className="mt-1.5 w-full rounded-md border border-[var(--paper-border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--sage-dark)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                    Preview Certificate Image (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="mt-1.5 block w-full text-xs text-[var(--ink-dark-muted)] file:mr-3 file:rounded file:border-0 file:bg-[var(--charcoal)] file:px-3 file:py-1.5 file:font-mono-tech file:text-xs file:text-[var(--ink-light)]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 sm:col-span-2">
                  <button
                    type="button"
                    onClick={copySnippet}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--paper-border-strong)] bg-white px-3.5 py-2 font-mono-tech text-xs text-[var(--ink-dark)] hover:border-[var(--sage-dark)]"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--sage-dark)]" />
                        <span>Copied TypeScript Snippet</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy TypeScript Snippet</span>
                      </>
                    )}
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[var(--charcoal)] px-4 py-2 font-display text-xs font-semibold text-[var(--ink-light)] hover:bg-[var(--sage-dark)]"
                  >
                    <span>Add to Timeline Preview</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {viewMode === 'gallery' ? (
            /* Curated Certificate Wall View */
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificateGalleryItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-4 transition hover:border-[var(--sage-dark)]"
                >
                  <div>
                    <MediaSlot
                      src={item.certificateImage}
                      alt={item.title}
                      placeholderTitle="Certificate Evidence"
                      placeholderHint="Drop image in public/assets/certificates/"
                      aspectClass="aspect-[4/3]"
                      fit="contain"
                      variant="certificate"
                      tone="light"
                      onInspect={() => openLightboxForItem(item.id)}
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded border border-[var(--paper-border-strong)] bg-[var(--paper)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--sage-dark)]">
                        {item.category}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[var(--ink-dark-muted)]">
                        {item.dateLabel}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-base font-bold leading-snug text-[var(--ink-dark)]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="mt-2 font-mono-tech text-[11px] text-[var(--ink-dark-muted)]">
                    {item.issuerOrSchool}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            /* Chronological Timeline View */
            <div className="relative space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-[2px] before:bg-[var(--paper-border-strong)] sm:pl-10 sm:before:left-3.5">
              {visibleItems.map((item) => {
                const expanded = expandedId === item.id;
                return (
                  <article
                    key={item.id}
                    className={`relative rounded-xl border p-6 transition ${
                      item.isPlaceholder
                        ? 'border-[var(--paper-border-strong)] bg-[var(--paper-elevated)]'
                        : 'border-[var(--paper-border-strong)] bg-white shadow-sm hover:border-[var(--sage-dark)]'
                    }`}
                  >
                    {/* Timeline Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[35px] ${
                        item.isPlaceholder
                          ? 'border-[var(--placeholder-ink)] bg-[var(--paper)]'
                          : 'border-[var(--sage-dark)] bg-[var(--sage-dark)]'
                      }`}
                    />

                    <div className="grid items-start gap-6 md:grid-cols-12">
                      <div className="md:col-span-7">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-[var(--paper-border-strong)] bg-[var(--paper)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--sage-dark)]">
                            {item.category}
                          </span>
                          {item.secondaryCategories?.map((subCat) => (
                            <span
                              key={subCat}
                              className="rounded border border-[var(--paper-border)] bg-[var(--paper-elevated)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-dark-muted)]"
                            >
                              {subCat}
                            </span>
                          ))}
                          <span className="font-mono-tech text-xs font-medium text-[var(--ink-dark-muted)]">
                            {item.dateLabel}
                          </span>
                          {item.isPlaceholder ? (
                            <PlaceholderBadge />
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-sm border border-[var(--sage-border)] bg-[var(--sage-tint)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--sage-dark)]">
                              <CheckCircle2 className="h-3 w-3" />
                              <span>Verified</span>
                            </span>
                          )}
                        </div>

                        <h2 className="mt-3 font-display text-xl font-bold text-[var(--ink-dark)]">
                          {item.title}
                        </h2>
                        <p className="mt-1 flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-dark-muted)]">
                          <Award className="h-3.5 w-3.5 shrink-0 text-[var(--sage-dark)]" />
                          <span>{item.issuerOrSchool}</span>
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dark-muted)]">
                          {item.description}
                        </p>

                        {item.details.length > 0 && (
                          <div className="mt-4">
                            <button
                              type="button"
                              onClick={() => setExpandedId(expanded ? null : item.id)}
                              aria-expanded={expanded}
                              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[var(--sage-dark)] hover:underline"
                            >
                              <span>
                                {expanded
                                  ? 'Hide Signatories & Details'
                                  : 'View Signatories & Details'}
                              </span>
                              {expanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            {expanded && (
                              <ul className="mt-3 space-y-1.5 rounded-md border border-[var(--paper-border)] bg-[var(--paper)] p-3.5 text-xs text-[var(--ink-dark-muted)]">
                                {item.details.map((detail) => (
                                  <li key={detail} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--sage-dark)]" />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-5">
                        <MediaSlot
                          src={item.certificateImage}
                          alt={`${item.title} certificate`}
                          placeholderTitle="Certificate Evidence"
                          placeholderHint="Drop image in public/assets/certificates/ and link in src/data/achievements.ts"
                          aspectClass={
                            item.orientation === 'portrait'
                              ? 'aspect-[3/3.6]'
                              : 'aspect-[4/3]'
                          }
                          fit="contain"
                          variant="certificate"
                          tone="light"
                          onInspect={
                            item.certificateImage
                              ? () => openLightboxForItem(item.id)
                              : undefined
                          }
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        image={
          activeLightboxItem && activeLightboxItem.certificateImage
            ? {
                src: activeLightboxItem.certificateImage,
                caption: activeLightboxItem.title,
                subtitle: `${activeLightboxItem.issuerOrSchool} · ${activeLightboxItem.dateLabel}`,
              }
            : null
        }
        counterLabel={
          lightboxIndex !== null && certificateGalleryItems.length > 0
            ? `Certificate ${lightboxIndex + 1} of ${certificateGalleryItems.length}`
            : undefined
        }
        onClose={() => setLightboxIndex(null)}
        onPrev={
          certificateGalleryItems.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === null
                    ? 0
                    : (prev - 1 + certificateGalleryItems.length) %
                      certificateGalleryItems.length
                )
            : undefined
        }
        onNext={
          certificateGalleryItems.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % certificateGalleryItems.length
                )
            : undefined
        }
      />
    </PageTransition>
  );
}

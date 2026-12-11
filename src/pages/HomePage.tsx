import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Compass,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { HeroStage } from '../components/three/HeroStage';
import { WattipidPhone3D } from '../components/three/WattipidPhone3D';
import { MediaSlot } from '../components/ui/MediaSlot';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { TiltCard3D } from '../components/ui/TiltCard3D';
import { PROFILE_DATA } from '../data/profile';
import { PROJECTS } from '../data/projects';

export function HomePage() {
  const featuredSlugs = ['wattipid', 'a-little-step', 'autovaluate'];
  const featuredProjects = PROJECTS.filter((p) => featuredSlugs.includes(p.slug));
  const otherProjects = PROJECTS.filter((p) => !featuredSlugs.includes(p.slug));

  const scrollToAbout = () => {
    const el = document.getElementById('about-me');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageTransition>
      {/* 1. IMMERSIVE DARK CHARCOAL 3D HERO */}
      <section className="relative overflow-hidden border-b border-[var(--charcoal-border)] bg-[var(--charcoal-deep)] bg-architectural-grid text-[var(--ink-light)]">
        <div className="bg-studio-lighting pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Identity & Intro */}
            <div className="lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-md border border-[var(--sage-border)] bg-[var(--sage-tint)] px-3 py-1.5 font-mono-tech text-xs text-[var(--sage-light)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage-light)]" />
                <span>
                  {PROFILE_DATA.educationStatus} · {PROFILE_DATA.school}
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[var(--ink-light)] sm:text-5xl lg:text-6xl">
                {PROFILE_DATA.fullName}
              </h1>

              <p className="mt-3 font-serif-editorial text-2xl italic text-[var(--sage-light)] sm:text-3xl">
                {PROFILE_DATA.title}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-light-muted)] sm:text-lg">
                {PROFILE_DATA.shortIntro}
              </p>

              {/* Focus Area Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE_DATA.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-light-muted)]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              {/* Primary Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--sage)] px-5 py-3 font-display text-sm font-semibold text-[var(--charcoal-deep)] transition hover:bg-[var(--sage-light)]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={scrollToAbout}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] px-5 py-3 font-display text-sm font-medium text-[var(--ink-light)] transition hover:border-[var(--sage)] hover:text-[var(--sage-light)]"
                >
                  <span>About Me</span>
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--charcoal-border)] px-5 py-3 font-display text-sm font-medium text-[var(--ink-light-muted)] transition hover:border-[var(--sage-border)] hover:text-[var(--ink-light)]"
                >
                  <Mail className="h-4 w-4 text-[var(--sage-light)]" />
                  <span>Contact Me</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive 3D Stage */}
            <div className="lg:col-span-6">
              <HeroStage />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME — WARM OFF-WHITE EDITORIAL SECTION */}
      <section
        id="about-me"
        className="border-b border-[var(--paper-border)] bg-[var(--paper)] py-20 text-[var(--ink-dark)] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Portrait & Identity Sheet */}
            <div className="lg:col-span-5">
              <MediaSlot
                src={PROFILE_DATA.profileImage}
                alt={`${PROFILE_DATA.fullName} Portrait`}
                caption="Lemuel A. Ballaran · 4th-Year BSIT · UNO-R"
                placeholderTitle="Personal Portrait Slot"
                placeholderHint={PROFILE_DATA.profileImagePrompt}
                aspectClass="aspect-[4/4.2]"
                tone="light"
                variant="portrait"
                objectPosition="object-top"
                monogramFallback={PROFILE_DATA.monogram}
              />

              <div className="mt-5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-5">
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--paper-border)] pb-2.5">
                    <dt className="font-mono-tech text-xs text-[var(--ink-dark-muted)] uppercase">
                      Institution
                    </dt>
                    <dd className="text-right font-medium text-[var(--ink-dark)]">
                      {PROFILE_DATA.school}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--paper-border)] pb-2.5">
                    <dt className="font-mono-tech text-xs text-[var(--ink-dark-muted)] uppercase">
                      Program & Year
                    </dt>
                    <dd className="text-right font-medium text-[var(--ink-dark)]">
                      {PROFILE_DATA.educationStatus}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono-tech text-xs text-[var(--ink-dark-muted)] uppercase">
                      Location
                    </dt>
                    <dd className="text-right font-medium text-[var(--ink-dark)]">
                      {PROFILE_DATA.location}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Narrative & Dashboard Portals */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  01 / About Me
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl">
                  Building functional, user-friendly web experiences with clarity.
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-dark-muted)] sm:text-lg">
                  {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Dedicated Dashboard Directory Links */}
              <div className="mt-10">
                <p className="font-mono-tech text-xs tracking-wider text-[var(--ink-dark-subtle)] uppercase">
                  Explore Dedicated Dashboards
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      to: '/projects',
                      icon: FolderKanban,
                      title: 'Projects Dashboard',
                      desc: '4 academic & technical projects with interactive previews',
                    },
                    {
                      to: '/achievements',
                      icon: Award,
                      title: 'Achievements Timeline',
                      desc: 'Chronological records from high school to college',
                    },
                    {
                      to: '/education',
                      icon: GraduationCap,
                      title: 'Educational Background',
                      desc: 'Academic journey & UNO-R BSIT standing',
                    },
                    {
                      to: '/hobbies',
                      icon: Compass,
                      title: 'Hobbies & Life Outside Code',
                      desc: 'Editorial visual journal & personal interests',
                    },
                  ].map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <Link
                        key={portal.to}
                        to={portal.to}
                        className="group flex items-start gap-3.5 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-4 transition hover:border-[var(--sage-dark)] hover:bg-white"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--paper-border)] bg-[var(--paper)] text-[var(--sage-dark)] transition group-hover:bg-[var(--sage-dark)] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <span className="flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--ink-dark)]">
                            {portal.title}
                            <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-[var(--ink-dark-muted)]">
                            {portal.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED PROJECTS SHOWCASE — DARK CHARCOAL BAND */}
      <section className="border-b border-[var(--charcoal-border)] bg-[var(--charcoal)] py-20 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--charcoal-border)] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-light)] uppercase">
                02 / Selected Works
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Featured Projects Preview
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-light-muted)] sm:text-base">
                A curated preview of my four core projects spanning Capstone IoT energy management,
                kindergarten LMS, data science, and inventory software engineering.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[var(--sage-border)] bg-[var(--sage-tint)] px-4 py-2.5 font-display text-sm font-semibold text-[var(--sage-light)] transition hover:bg-[var(--sage)] hover:text-[var(--charcoal-deep)]"
            >
              <span>View All 4 Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Asymmetric Grid: Featured Wattipid Interactive 3D + 2 Editorial Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {featuredProjects.map((project) => {
              if (project.slug === 'wattipid') {
                return (
                  <div
                    key={project.slug}
                    className="rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-deep)] p-6 sm:p-8 lg:col-span-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs text-[var(--sage-light)] uppercase">
                        {project.indexLabel} · {project.category}
                      </span>
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--sage-light)] underline-offset-4 hover:underline"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        <Link
                          to={`/projects/${project.slug}`}
                          className="font-mono-tech text-xs text-[var(--ink-light-muted)] underline-offset-4 hover:text-[var(--sage-light)] hover:underline"
                        >
                          Open Case Study →
                        </Link>
                      </div>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink-light)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-muted)]">
                      {project.tagline}
                    </p>
                    <p className="mt-2 font-mono-tech text-[11px] text-[var(--sage-light)]">
                      Languages: {project.languages.join(' · ')}
                    </p>
                    <div className="mt-6">
                      <WattipidPhone3D compact />
                    </div>
                  </div>
                );
              }

              return null;
            })}

            <div className="flex flex-col gap-6 lg:col-span-5">
              {featuredProjects
                .filter((p) => p.slug !== 'wattipid')
                .map((project) => (
                  <TiltCard3D key={project.slug} maxTilt={3.5}>
                    <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--charcoal-border-strong)] bg-[var(--charcoal-elevated)] p-6">
                      <div>
                        <span className="font-mono-tech text-xs text-[var(--sage-light)] uppercase">
                          {project.indexLabel} · {project.category}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold text-[var(--ink-light)]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-muted)]">
                          {project.overview}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-light-muted)]">
                          {project.highlights.slice(0, 3).map((hl) => (
                            <li key={hl} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--sage-light)]" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-[var(--charcoal-border)] pt-4">
                        <span className="font-mono-tech text-[11px] text-[var(--ink-light-subtle)]">
                          {project.languages.join(' · ')}
                        </span>
                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--ink-light)] hover:text-[var(--sage-light)]"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[var(--sage-light)] hover:underline"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                ))}
            </div>
          </div>

          {/* Remaining Project Quick Index Bar */}
          <div className="mt-6 grid gap-4">
            {otherProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group flex items-center justify-between gap-4 rounded-lg border border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/80 px-5 py-4 transition hover:border-[var(--sage)]"
              >
                <div>
                  <span className="font-mono-tech text-[11px] text-[var(--sage-light)] uppercase">
                    {project.indexLabel} · {project.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-semibold text-[var(--ink-light)] group-hover:text-[var(--sage-light)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--ink-light-muted)]">{project.tagline}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-light-subtle)] transition group-hover:translate-x-1 group-hover:text-[var(--sage-light)]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL SKILLS PREVIEW — WARM OFF-WHITE */}
      <section className="bg-[var(--paper)] py-20 text-[var(--ink-dark)] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                03 / Technical Foundation
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Skills & Areas of Study
              </h2>
            </div>
            <PlaceholderBadge label="Editable in src/data/profile.ts" />
          </div>

          <p className="mt-3 max-w-2xl text-sm text-[var(--ink-dark-muted)]">
            {PROFILE_DATA.editableSkillsNote}
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE_DATA.skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-lg border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-6"
              >
                <div className="flex items-center justify-between border-b border-[var(--paper-border)] pb-3">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--sage-dark)]">
                    {group.index}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[var(--ink-dark-subtle)]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[var(--ink-dark)]">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-dark-muted)]">{group.subtitle}</p>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-2 border-b border-dashed border-[var(--paper-border)] pb-2 text-sm last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-[var(--ink-dark)]">{item.name}</span>
                      {item.note && (
                        <span className="font-mono-tech text-[11px] text-[var(--ink-dark-subtle)]">
                          {item.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Code2, ExternalLink, FolderGit2 } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { ProjectVisualPreview } from '../components/three/ProjectVisualPreview';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { PROJECTS } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const currentIdx = index >= 0 ? index : 0;

  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <PageTransition>
      {/* Dark Charcoal Header & Interactive Showcase Stage */}
      <section className="border-b border-[var(--charcoal-border)] bg-[var(--charcoal-deep)] bg-architectural-grid text-[var(--ink-light)]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-light-muted)] transition hover:text-[var(--sage-light)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Projects Dashboard</span>
            </Link>

            <span className="font-mono-tech text-xs text-[var(--sage-light)] uppercase">
              Project {project.indexLabel} / 0{PROJECTS.length}
            </span>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-block rounded border border-[var(--sage-border)] bg-[var(--sage-tint)] px-3 py-1 font-mono-tech text-xs text-[var(--sage-light)]">
                {project.category}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-light-muted)] sm:text-lg">
                {project.tagline}
              </p>
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[var(--sage)] px-5 py-3 font-display text-sm font-semibold text-[var(--charcoal-deep)] transition hover:bg-[var(--sage-light)]"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--charcoal-border-strong)] bg-[var(--charcoal)] px-4 py-3 font-mono-tech text-xs font-medium text-[var(--ink-light)] transition hover:border-[var(--sage)]"
                  >
                    <FolderGit2 className="h-4 w-4 text-[var(--sage-light)]" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="mt-10">
            <ProjectVisualPreview project={project} mode="detail" />
          </div>
        </div>
      </section>

      {/* Warm Off-White Structured Breakdown */}
      <section className="bg-[var(--paper)] py-14 text-[var(--ink-dark)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Narrative Column */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-dark)] sm:text-lg">
                  {project.overview}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-6">
                <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  Purpose & Objectives
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-dark-muted)] sm:text-base">
                  {project.purposeAndObjectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage-dark)]" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-6">
                <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  Key Features & Scope Highlights
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-dark)] sm:text-base">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage-dark)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                    Role & Contributions
                  </h2>
                  {project.roleAndContributions.isPlaceholder && <PlaceholderBadge />}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dark-muted)] sm:text-base">
                  {project.roleAndContributions.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[var(--ink-dark-muted)]">
                  {project.roleAndContributions.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          project.roleAndContributions.isPlaceholder
                            ? 'bg-[var(--placeholder-ink)]'
                            : 'bg-[var(--sage-dark)]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar Metadata */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Programming Languages Card */}
              <div className="rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-6">
                <h2 className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Programming Languages</span>
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded border border-[var(--sage-border)] bg-[var(--sage-tint)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--sage-dark)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technologies & Tools Card */}
              <div className="rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-6">
                <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  Frameworks, Hardware & Tools
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className={`rounded px-2.5 py-1.5 font-mono-tech text-xs ${
                        tech.verified
                          ? 'border border-[var(--paper-border-strong)] bg-[var(--paper)] text-[var(--ink-dark)]'
                          : 'border border-dashed border-[var(--placeholder-border)] bg-[var(--placeholder-bg)] text-[var(--placeholder-ink)]'
                      }`}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Links Card */}
              <div className="rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-6">
                <h2 className="font-mono-tech text-xs font-semibold tracking-widest text-[var(--sage-dark)] uppercase">
                  Direct Access Links
                </h2>
                <div className="mt-4 space-y-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md bg-[var(--charcoal)] px-4 py-3 text-sm font-semibold text-[var(--ink-light)] transition hover:bg-[var(--sage-dark)]"
                    >
                      <span>Open Live Website</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <div className="placeholder-frame rounded-md px-4 py-3 text-xs text-[var(--placeholder-ink)]">
                      <span className="block font-semibold">Live Website Link</span>
                      <span className="mt-0.5 block font-mono-tech text-[11px]">
                        Offline / Academic Software Engineering Build
                      </span>
                    </div>
                  )}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[var(--paper-border-strong)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--ink-dark)] hover:border-[var(--sage-dark)]"
                    >
                      <span className="flex items-center gap-2">
                        <FolderGit2 className="h-4 w-4 text-[var(--sage-dark)]" />
                        GitHub Repository
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <div className="placeholder-frame rounded-md px-4 py-3 text-xs text-[var(--placeholder-ink)]">
                      <span className="block font-semibold">GitHub Repository Link</span>
                      <span className="mt-0.5 block font-mono-tech text-[11px]">
                        [Editable: Add repoUrl in src/data/projects.ts]
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </aside>
          </div>

          {/* Smooth Project-to-Project Switcher */}
          <div className="mt-14 grid gap-4 border-t border-[var(--paper-border-strong)] pt-8 sm:grid-cols-2">
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex items-center justify-between rounded-lg border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-5 transition hover:border-[var(--sage-dark)]"
            >
              <div>
                <span className="font-mono-tech text-[11px] text-[var(--ink-dark-subtle)] uppercase">
                  ← Previous Project
                </span>
                <p className="mt-1 font-display text-base font-bold text-[var(--ink-dark)] group-hover:text-[var(--sage-dark)]">
                  {prevProject.title}
                </p>
              </div>
              <ArrowLeft className="h-4 w-4 text-[var(--ink-dark-subtle)] transition group-hover:-translate-x-1" />
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between rounded-lg border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] p-5 text-right transition hover:border-[var(--sage-dark)]"
            >
              <ArrowRight className="h-4 w-4 text-[var(--ink-dark-subtle)] transition group-hover:translate-x-1" />
              <div>
                <span className="font-mono-tech text-[11px] text-[var(--ink-dark-subtle)] uppercase">
                  Next Project →
                </span>
                <p className="mt-1 font-display text-base font-bold text-[var(--ink-dark)] group-hover:text-[var(--sage-dark)]">
                  {nextProject.title}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

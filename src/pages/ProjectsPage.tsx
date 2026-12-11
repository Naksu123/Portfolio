import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { PageTransition } from '../components/layout/PageTransition';
import { ProjectVisualPreview } from '../components/three/ProjectVisualPreview';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { TiltCard3D } from '../components/ui/TiltCard3D';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectFilterCategory } from '../data/projects';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>('All');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategory === selectedCategory);

  return (
    <PageTransition>
      <DashboardHeader
        eyebrow="Projects Dashboard"
        title="Selected Software & Academic Projects"
        subtitle="Four distinct projects spanning Early Childhood Learning Management Systems, Data Science, Capstone IoT Energy Management, and Inventory Software Engineering."
        stats={[
          { label: 'Total Projects', value: `0${PROJECTS.length}` },
          { label: 'Live Deployed', value: '03' },
        ]}
      >
        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-md border px-3.5 py-2 font-mono-tech text-xs transition ${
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

      <section className="bg-[var(--paper)] py-14 text-[var(--ink-dark)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--paper-border)] pb-4">
            <p className="font-mono-tech text-xs text-[var(--ink-dark-muted)]">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
            <p className="font-mono-tech text-xs text-[var(--sage-dark)]">
              Click “Visit Live Site” on any deployed project to open it directly
            </p>
          </div>

          <div className="space-y-10">
            {filteredProjects.map((project) => {
              const isExpanded = expandedSlug === project.slug;
              return (
                <TiltCard3D key={project.slug} maxTilt={2}>
                  <article className="overflow-hidden rounded-xl border border-[var(--paper-border-strong)] bg-[var(--paper-elevated)] shadow-sm">
                    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
                      {/* Left Visual Preview Stage */}
                      <div className="lg:col-span-6">
                        <ProjectVisualPreview project={project} mode="card" />
                      </div>

                      {/* Right Project Information */}
                      <div className="flex flex-col justify-between lg:col-span-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--sage-dark)] uppercase">
                              {project.indexLabel} · {project.category}
                            </span>
                            {project.roleAndContributions.isPlaceholder && (
                              <PlaceholderBadge label="Role Editable" />
                            )}
                          </div>

                          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-3xl">
                            {project.title}
                          </h2>

                          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-dark-muted)] sm:text-base">
                            {project.overview}
                          </p>

                          {/* Programming Languages Identified */}
                          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-md border border-[var(--paper-border)] bg-[var(--paper)] px-3 py-2">
                            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[var(--sage-dark)] uppercase">
                              <Code2 className="h-3.5 w-3.5" />
                              Languages:
                            </span>
                            <span className="font-mono-tech text-xs font-medium text-[var(--ink-dark)]">
                              {project.languages.join(' · ')}
                            </span>
                          </div>

                          {/* Key Highlights */}
                          <div className="mt-5">
                            <h3 className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-dark-subtle)] uppercase">
                              Core Highlights
                            </h3>
                            <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-dark)]">
                              {project.highlights.map((highlight) => (
                                <li key={highlight} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage-dark)]" />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Tech Stack Tags */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech.name}
                                className={`rounded px-2.5 py-1 font-mono-tech text-[11px] ${
                                  tech.verified
                                    ? 'border border-[var(--paper-border-strong)] bg-white text-[var(--ink-dark)]'
                                    : 'border border-dashed border-[var(--placeholder-border)] bg-[var(--placeholder-bg)] text-[var(--placeholder-ink)]'
                                }`}
                              >
                                {tech.name}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions Bar */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--paper-border)] pt-5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md bg-[var(--sage-dark)] px-4 py-2.5 font-display text-xs font-semibold text-white transition hover:bg-[var(--charcoal)]"
                              >
                                <span>Visit Live Site</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}

                            <Link
                              to={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-2 rounded-md bg-[var(--charcoal)] px-4 py-2.5 font-display text-xs font-semibold text-[var(--ink-light)] transition hover:bg-[var(--sage-dark)]"
                            >
                              <span>Full Presentation</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSlug(isExpanded ? null : project.slug)
                              }
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--paper-border-strong)] bg-white px-3.5 py-2.5 font-mono-tech text-xs text-[var(--ink-dark)] transition hover:border-[var(--sage-dark)]"
                            >
                              <span>{isExpanded ? 'Hide Details' : 'Quick Expand'}</span>
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded border border-[var(--paper-border-strong)] bg-white px-3 py-1.5 font-mono-tech text-xs text-[var(--ink-dark)] hover:border-[var(--sage-dark)]"
                              >
                                <FolderGit2 className="h-3.5 w-3.5" />
                                <span>GitHub</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inline Expandable Quick-Details Drawer */}
                    {isExpanded && (
                      <div className="border-t border-[var(--paper-border)] bg-[var(--paper)] px-6 py-6 sm:px-8">
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <h4 className="font-mono-tech text-xs font-semibold text-[var(--sage-dark)] uppercase">
                              Purpose & Objectives
                            </h4>
                            <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-dark-muted)]">
                              {project.purposeAndObjectives.map((obj) => (
                                <li key={obj} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage-dark)]" />
                                  <span>{obj}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-mono-tech text-xs font-semibold text-[var(--sage-dark)] uppercase">
                                Role & Contributions
                              </h4>
                              {project.roleAndContributions.isPlaceholder && (
                                <PlaceholderBadge />
                              )}
                            </div>
                            <p className="mt-2.5 text-sm text-[var(--ink-dark-muted)]">
                              {project.roleAndContributions.summary}
                            </p>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[var(--sage-dark)] underline underline-offset-4"
                              >
                                <span>{project.liveUrl}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

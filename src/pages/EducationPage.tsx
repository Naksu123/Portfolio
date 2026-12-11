import { CheckCircle2, GraduationCap } from 'lucide-react';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { PageTransition } from '../components/layout/PageTransition';
import { MediaSlot } from '../components/ui/MediaSlot';
import { EDUCATION_RECORDS } from '../data/education';

export function EducationPage() {
  return (
    <PageTransition>
      <DashboardHeader
        eyebrow="Educational Background"
        title="Academic Journey & Foundations"
        subtitle="Chronological academic record from Elementary through Senior High School and current 4th-Year BSIT studies at University of Negros Occidental–Recoletos."
        stats={[
          { label: 'Current Level', value: '4th-Year BSIT' },
          { label: 'Academic Span', value: '2010 – Present' },
        ]}
      />

      <section className="bg-[var(--paper)] py-14 text-[var(--ink-dark)] sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-[2px] before:bg-[var(--paper-border-strong)] sm:pl-10 sm:before:left-3.5">
            {EDUCATION_RECORDS.map((record, index) => (
              <article
                key={record.id}
                className={`relative rounded-xl border p-6 sm:p-8 ${
                  index === 0
                    ? 'border-[var(--sage-dark)] bg-white shadow-sm'
                    : 'border-[var(--paper-border-strong)] bg-[var(--paper-elevated)]'
                }`}
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[25px] h-4 w-4 rounded-full border-2 border-[var(--sage-dark)] bg-[var(--sage-dark)] sm:-left-[35px]"
                />

                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--sage-dark)] uppercase">
                        {record.level}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-sm border border-[var(--sage-border)] bg-[var(--sage-tint)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--sage-dark)]">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Verified · {record.statusLabel}</span>
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-[var(--ink-dark)]">
                      {record.schoolName}
                    </h2>
                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[var(--sage-dark)]">
                      <GraduationCap className="h-4 w-4 shrink-0" />
                      <span>{record.programOrStrand}</span>
                    </p>

                    <p className="mt-2 font-mono-tech text-xs font-medium text-[var(--ink-dark-muted)]">
                      Academic Year: {record.academicYear}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dark-muted)] sm:text-base">
                      {record.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-dark-muted)] sm:text-sm">
                      {record.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage-dark)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-4">
                    <MediaSlot
                      src={record.logoImage}
                      alt={`${record.schoolName} official seal`}
                      placeholderTitle="School Logo / Campus"
                      placeholderHint="Drop logo in public/assets/education/ and update src/data/education.ts"
                      aspectClass="mx-auto aspect-square w-full max-w-[220px]"
                      fit="contain"
                      variant="logo"
                      tone="light"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/profileData';
import { Reveal } from './Reveal';

const EXPERIENCE_LEAD_INS: Record<string, string[]> = {
  'build-with-jess': [
    'End-to-end delivery',
    'Oil & gas client site',
    'Reusable component system',
    'Deployment & support',
  ],
  'shimax-homes': [
    'Sole digital officer',
    'Workflow simplification',
    'Independent ownership',
    'Operational technology',
  ],
};

export function ExperienceEducation() {
  const railRef = useRef<HTMLDivElement>(null);
  const [railDrawn, setRailDrawn] = useState(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (railDrawn) {
      return;
    }
    const node = railRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRailDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRailDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [railDrawn]);

  return (
    <section
      id="experience"
      className="border-b border-border-hairline bg-surface transition-colors duration-200"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left rail: slide gently from left */}
          <Reveal variant="slide-left" className="flex flex-col gap-10 lg:col-span-4">
            <div>
              <p className="font-mono text-xs text-accent-text">Career</p>
              <h2
                id="experience-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl"
              >
                Experience
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Independent delivery across freelance client websites and real estate digital operations.
              </p>
            </div>

            <div
              id="education"
              className="rounded-xl border border-border-hairline bg-surface-muted/65 p-6 transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="font-sans text-sm font-semibold text-ink">
                  Education
                </h3>
              </div>

              {EDUCATION.map((edu) => (
                <div key={edu.id} className="mt-4 border-t border-border-hairline pt-4">
                  <p className="font-display text-lg font-medium leading-snug text-ink">
                    {edu.degree}
                  </p>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink-muted tabular-nums">
                    {edu.date}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right column: Vertical timeline sliding gently from right */}
          <div ref={railRef} className="relative space-y-8 lg:col-span-8">
            <div
              aria-hidden="true"
              className={`timeline-rail absolute top-3 bottom-3 left-[11px] hidden w-px bg-border-strong/70 sm:block ${
                railDrawn ? 'is-drawn' : ''
              }`}
            />

            {EXPERIENCE.map((item, idx) => {
              const leads = EXPERIENCE_LEAD_INS[item.id] ?? [];
              return (
                <Reveal key={item.id} variant="slide-right" delayMs={idx * 80}>
                  <article className="relative sm:pl-10">
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 left-0 hidden h-[23px] w-[23px] items-center justify-center rounded-full border border-border-strong bg-surface sm:flex"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent-text" />
                  </span>

                  <div className="rounded-xl border border-border-hairline bg-canvas/55 p-6 transition-colors duration-200 hover:border-border-strong md:p-7">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-xl font-medium text-ink md:text-2xl">
                        {item.role}
                      </h3>
                      {item.period && (
                        <span className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap shrink-0">
                          {item.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent-text">
                      {item.organization}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-4 border-t border-border-hairline pt-5 sm:grid-cols-2">
                      {item.highlights.map((bullet, bulletIdx) => (
                        <li key={bullet} className="flex flex-col gap-1">
                          {leads[bulletIdx] && (
                            <span className="text-xs font-semibold text-ink">
                              {leads[bulletIdx]}
                            </span>
                          )}
                          <span className="text-sm leading-relaxed text-ink-secondary">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

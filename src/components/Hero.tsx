import { ArrowDownRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { HIGHLIGHT_STRIP, PROFILE, PROJECTS } from '../data/profileData';

export function Hero() {
  return (
    <section
      id="top"
      className="hero-backdrop relative overflow-hidden border-b border-border-hairline bg-canvas transition-colors duration-200"
      aria-labelledby="hero-heading"
    >
      {/* Subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="hero-arch-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 md:px-10 md:pt-20 md:pb-16 lg:pt-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: smooth fade-in */}
          <div className="animate-fade-in flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium tracking-wide text-accent-text">
                {PROFILE.fullName} · Full-Stack Developer
              </p>

              <h1
                id="hero-heading"
                className="mt-5 font-display text-[clamp(2.4rem,4.8vw,3.95rem)] font-medium leading-[1.06] tracking-[-0.025em] text-ink"
              >
                Building <em className="font-normal italic text-accent-text">practical</em>,{' '}
                production-ready digital products.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary md:text-lg">
                {PROFILE.introSummary}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover"
              >
                Contact Me
              </a>
              <a
                href="#projects"
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-border-hairline bg-surface/85 px-5 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-border-strong hover:bg-surface"
              >
                <span>View Selected Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: subtle grow-in layered portrait frame */}
          <div
            className="animate-grow-in flex lg:col-span-5"
            style={{ animationDelay: '90ms' }}
          >
            <div className="relative w-full lg:h-full">
              <div
                aria-hidden="true"
                className="hidden h-full w-full rounded-2xl border border-border-hairline bg-accent-soft/80 transition-colors duration-200 sm:block sm:translate-x-3 sm:translate-y-3"
                style={{ position: 'absolute', inset: 0 }}
              />

              <figure
                className="shadow-elevated relative flex min-h-[290px] w-full flex-col justify-between rounded-2xl border border-border-hairline bg-surface p-6 transition-colors duration-200 md:p-7 lg:h-full"
                aria-label="Profile photo placeholder"
              >
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-mono">Portrait</span>
                  <span className="font-mono" aria-hidden="true">
                    3:4
                  </span>
                </div>

                <div className="my-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface-muted/70 px-6 py-10 text-center transition-colors duration-200">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-border-hairline bg-surface text-accent-text">
                    <ImageIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-sm font-medium text-ink">
                    {PROFILE.photoPlaceholder}
                  </span>
                  <span className="mt-2 max-w-[22ch] text-xs leading-relaxed text-ink-muted">
                    Replace with your profile photo.
                  </span>
                </div>

                <figcaption className="flex items-baseline justify-between gap-4 border-t border-border-hairline pt-4 text-xs">
                  <span className="font-medium text-ink">{PROFILE.fullName}</span>
                  <span className="text-ink-muted">Shimax Homes · Build With Jess</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Immediate visual preview strip */}
        <div className="mt-14 border-t border-border-hairline pt-8 md:mt-16">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <p className="font-mono text-xs text-ink-muted">Selected work preview</p>
            <a
              href="#projects"
              className="editorial-link text-xs font-medium text-accent-text"
            >
              <span>Explore all three projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PROJECTS.map((project) => (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                className="group flex items-center gap-3.5 rounded-xl border border-border-hairline bg-surface p-2.5 transition-colors duration-200 hover:border-border-strong"
              >
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-muted">
                  <img
                    src={project.imageSrc}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-medium text-ink transition-colors duration-150 group-hover:text-accent-text">
                    {project.fallbackTitle}
                  </p>
                  <p className="truncate text-xs text-ink-muted">{project.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Full-width factual highlight row */}
        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-border-hairline pt-8 sm:grid-cols-3">
          {HIGHLIGHT_STRIP.map((item) => (
            <div key={item.label} className="flex flex-col gap-0.5">
              <dt className="text-xs font-medium text-ink-muted">{item.label}</dt>
              <dd className="text-base font-semibold text-ink">{item.value}</dd>
              <dd className="text-sm text-ink-secondary tabular-nums">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

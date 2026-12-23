import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/profileData';
import { Reveal } from './Reveal';

interface ProjectImageProps {
  project: ProjectItem;
  className?: string;
}

function ProjectImage({ project, className = '' }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [project.imageSrc]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-muted px-6 text-center ${className}`}
        role="img"
        aria-label={project.imageAlt}
      >
        <Layers className="mb-2 h-7 w-7 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-lg text-ink">{project.fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={project.imageSrc}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

export function Projects() {
  const [drawerIndex, setDrawerIndex] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | 'initial'>('initial');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [leadProject, ...secondaryProjects] = PROJECTS;
  const selectedProject = drawerIndex !== null ? PROJECTS[drawerIndex] : null;

  const openDrawer = (index: number, trigger: HTMLButtonElement) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    lastTriggerRef.current = trigger;
    setSlideDir('initial');
    setDrawerIndex(index);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setDrawerOpen(true);
      });
    });
  };

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDrawerIndex(null);
      closeTimerRef.current = null;
      lastTriggerRef.current?.focus();
    }, 340);
  }, []);

  const stepProject = useCallback(
    (direction: 'next' | 'prev') => {
      setSlideDir(direction);
      setDrawerIndex((current) => {
        if (current === null) {
          return 0;
        }
        return direction === 'next'
          ? (current + 1) % PROJECTS.length
          : (current - 1 + PROJECTS.length) % PROJECTS.length;
      });
    },
    []
  );

  useEffect(() => {
    if (drawerIndex === null) {
      return;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      } else if (event.key === 'ArrowRight') {
        stepProject('next');
      } else if (event.key === 'ArrowLeft') {
        stepProject('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerIndex, closeDrawer, stepProject]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const contentAnimClass =
    slideDir === 'next'
      ? 'animate-slide-next'
      : slideDir === 'prev'
        ? 'animate-slide-prev'
        : 'animate-fade-in';

  return (
    <section
      id="projects"
      className="border-b border-border-hairline bg-canvas transition-colors duration-200"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Reveal variant="fade" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-accent-text">Portfolio</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Practical applications spanning AI-assisted learning, LLM summarization pipelines, and full-stack e-commerce.
            </p>
          </div>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            01 — 03 Selected Works
          </p>
        </Reveal>

        {/* Lead asymmetric split showcase card (subtle grow reveal) */}
        {leadProject && (
          <Reveal variant="grow" delayMs={60} className="mt-10">
            <article
              id={`project-${leadProject.id}`}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-border-hairline bg-surface transition-colors duration-200 hover:border-border-strong lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={(event) => openDrawer(0, event.currentTarget)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted text-left lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
                aria-label={`Open details drawer for ${leadProject.title}`}
              >
                <ProjectImage
                  project={leadProject}
                  className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs text-accent-text tabular-nums">
                    {leadProject.index} · {leadProject.subtitle}
                  </p>

                  <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-ink">
                    {leadProject.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                    {leadProject.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border-hairline pt-6">
                  {leadProject.url && (
                    <a
                      href={leadProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
                    >
                      <span>{leadProject.urlLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={(event) => openDrawer(0, event.currentTarget)}
                    className="editorial-link min-h-10 text-sm font-medium text-ink transition-colors hover:text-accent-text"
                  >
                    Read overview
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary balanced 2-column cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryProjects.map((project, idx) => {
            const projectIndex = idx + 1;
            return (
              <Reveal
                key={project.id}
                variant={idx === 0 ? 'slide-left' : 'slide-right'}
                delayMs={idx * 70}
                className="flex"
              >
                <article
                  id={`project-${project.id}`}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border-hairline bg-surface transition-colors duration-200 hover:border-border-strong"
                >
                  <button
                    type="button"
                    onClick={(event) => openDrawer(projectIndex, event.currentTarget)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted text-left focus-visible:outline-offset-[-3px]"
                    aria-label={`Open details drawer for ${project.title}`}
                  >
                    <ProjectImage
                      project={project}
                      className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="font-mono text-xs text-accent-text tabular-nums">
                      {project.index} · {project.subtitle}
                    </p>

                    <h3 className="mt-2.5 font-display text-2xl font-medium leading-snug text-ink">
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary md:text-[0.95rem]">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-4">
                      <button
                        type="button"
                        onClick={(event) => openDrawer(projectIndex, event.currentTarget)}
                        className="editorial-link min-h-10 text-sm font-medium text-ink transition-colors hover:text-accent-text"
                      >
                        Read overview
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Right-side Slide-Over Project Drawer with true fade-in/out backdrop */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <div
            onClick={closeDrawer}
            aria-hidden="true"
            className={`drawer-backdrop absolute inset-0 bg-black/55 backdrop-blur-[2px] ${
              drawerOpen ? 'is-open' : ''
            }`}
          />

          <aside
            className={`drawer-panel shadow-drawer relative flex h-full w-full max-w-xl flex-col border-l border-border-hairline bg-surface ${
              drawerOpen ? 'is-open' : ''
            }`}
          >
            {/* Sticky drawer header */}
            <div className="flex items-center justify-between border-b border-border-hairline px-6 py-4">
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                Project {selectedProject.index} of 0{PROJECTS.length}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close project drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-hairline bg-canvas text-ink transition-colors hover:bg-surface-muted"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable animated content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <div key={selectedProject.id} className={contentAnimClass}>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-hairline bg-surface-muted">
                  <ProjectImage project={selectedProject} className="h-full w-full" />
                </div>

                <p className="mt-6 font-mono text-xs text-accent-text tabular-nums">
                  {selectedProject.index} · {selectedProject.subtitle}
                </p>

                <h3
                  id="project-drawer-title"
                  className="mt-2 font-display text-2xl font-medium leading-snug text-ink md:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                  {selectedProject.description}
                </p>

                {selectedProject.url && (
                  <div className="mt-8">
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
                    >
                      <span>{selectedProject.urlLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Drawer footer with Previous / Next project switcher */}
            <div className="flex items-center justify-between border-t border-border-hairline bg-canvas/70 px-6 py-4">
              <button
                type="button"
                onClick={() => stepProject('prev')}
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-text"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => stepProject('next')}
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-text"
              >
                <span>Next project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

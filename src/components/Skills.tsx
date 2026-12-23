import { useEffect, useRef, useState } from 'react';
import { ClipboardCheck, Code2, Cpu, Database, Server } from 'lucide-react';
import { SKILL_GROUPS } from '../data/profileData';
import { Reveal } from './Reveal';

const GROUP_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  ai: Cpu,
  backend: Database,
  deployment: Server,
  delivery: ClipboardCheck,
};

export function Skills() {
  const [selectedTab, setSelectedTab] = useState<string>('all');
  const [displayedGroup, setDisplayedGroup] = useState<string>('all');
  const [isExiting, setIsExiting] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleTabChange = (nextTab: string) => {
    if (nextTab === selectedTab) {
      return;
    }
    setSelectedTab(nextTab);
    setIsExiting(true);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setDisplayedGroup(nextTab);
      setIsExiting(false);
      timerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const visibleGroups =
    displayedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === displayedGroup);

  return (
    <section
      id="skills"
      className="border-b border-border-hairline bg-canvas transition-colors duration-200"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <Reveal variant="fade" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-accent-text">Capabilities</p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-ink md:text-4xl"
            >
              Skills &amp; Stack
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-secondary">
              Core languages, AI integrations, database tooling, and project delivery practices.
            </p>
          </div>

          {/* Interactive segmented filter controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1 transition-colors duration-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedTab === 'all'}
              onClick={() => handleTabChange('all')}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedTab === 'all'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => {
              const isActive = selectedTab === group.id;
              const shortLabel =
                group.id === 'frontend'
                  ? 'Frontend'
                  : group.id === 'ai'
                    ? 'AI & LLM'
                    : group.id === 'backend'
                      ? 'Backend'
                      : group.id === 'deployment'
                        ? 'Hosting'
                        : 'Delivery';
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(group.id)}
                  className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Fade-out / swap / fade-in + grow card grid */}
        <div
          className={`skill-grid-transition mt-10 grid gap-5 ${
            isExiting ? 'is-exiting' : 'is-entering'
          } ${
            displayedGroup === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'max-w-2xl grid-cols-1'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            const spanWide = displayedGroup === 'all' && idx === 1;
            return (
              <article
                key={`${displayedGroup}-${group.id}`}
                style={{ animationDelay: `${idx * 35}ms` }}
                className={`animate-grow-in flex flex-col justify-between rounded-xl border border-border-hairline bg-surface p-6 transition-colors duration-200 hover:border-border-strong ${
                  spanWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-ink">
                        {group.label}
                      </h3>
                      <p className="text-xs text-ink-muted">{group.items.length} listed</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-ink-secondary">{group.description}</p>
                </div>

                <ul
                  className={`mt-5 grid gap-x-6 gap-y-2 border-t border-border-hairline pt-4 text-sm text-ink ${
                    spanWide ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'
                  }`}
                >
                  {group.items.map((skill) => (
                    <li key={skill} className="truncate py-0.5 font-medium">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

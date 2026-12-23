import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profileData';
import { useActiveSection, useScrollProgress } from '../hooks/useScrollSpy';
import { useTheme } from '../hooks/useTheme';

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export function Header() {
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const { theme, toggleTheme } = useTheme();
  const scrollProgress = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);

  const openDrawer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDrawerMounted(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setDrawerOpen(true);
      });
    });
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDrawerMounted(false);
      closeTimerRef.current = null;
    }, 340);
  };

  useEffect(() => {
    if (!drawerMounted) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerMounted]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border-hairline bg-canvas/95 backdrop-blur-sm transition-colors duration-200">
        {/* Reading progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-full origin-left bg-accent-text/70 transition-transform duration-75 ease-linear"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:gap-8 md:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-accent-text"
          >
            {PROFILE.fullName}
          </a>

          {/* Zone 2: Primary navigation links with active underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-accent-text transition-transform duration-200 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch + primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink"
            >
              <span className="relative flex h-4 w-4 items-center justify-center">
                <Sun
                  aria-hidden="true"
                  className={`absolute h-4 w-4 transition-opacity duration-200 ${
                    isDark ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <Moon
                  aria-hidden="true"
                  className={`absolute h-4 w-4 transition-opacity duration-200 ${
                    isDark ? 'opacity-0' : 'opacity-100'
                  }`}
                />
              </span>
            </button>

            <a
              href="#contact"
              className="hidden items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent-hover md:inline-flex"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => (drawerOpen ? closeDrawer() : openDrawer())}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-hairline bg-surface text-ink transition-colors hover:bg-surface-muted md:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer with true fade-in/out backdrop */}
      {drawerMounted && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            onClick={closeDrawer}
            aria-hidden="true"
            className={`drawer-backdrop absolute inset-0 bg-black/50 backdrop-blur-[2px] ${
              drawerOpen ? 'is-open' : ''
            }`}
          />

          <nav
            id="mobile-drawer"
            aria-label="Mobile navigation"
            className={`drawer-panel shadow-drawer absolute top-0 right-0 flex h-full w-[min(82vw,320px)] flex-col justify-between border-l border-border-hairline bg-surface p-6 ${
              drawerOpen ? 'is-open' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                <span className="font-display text-base font-semibold text-ink">
                  {PROFILE.fullName}
                </span>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-hairline bg-canvas text-ink transition-colors hover:bg-surface-muted"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-4 flex flex-col">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={closeDrawer}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex min-h-12 items-center justify-between border-b border-border-hairline/70 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-accent-text'
                            : 'text-ink hover:text-accent-text'
                        }`}
                      >
                        <span>{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <a
              href="#contact"
              onClick={closeDrawer}
              className="flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </>
  );
}

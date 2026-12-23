import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profileData';

export function Footer() {
  return (
    <footer className="bg-canvas transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex flex-col gap-1">
          <a
            href="#top"
            className="font-display text-base font-semibold text-ink transition-colors hover:text-accent-text"
          >
            {PROFILE.fullName}
          </a>
          <p className="text-xs text-ink-muted">
            Full-Stack Developer
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="editorial-link text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="group inline-flex min-h-10 w-fit items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-text"
        >
          <span>Back to top</span>
          <ArrowUp
            className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}

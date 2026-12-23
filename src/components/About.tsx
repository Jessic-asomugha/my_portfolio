import { PROFILE } from '../data/profileData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="border-b border-border-hairline bg-surface transition-colors duration-200"
      aria-labelledby="about-heading"
    >
      <Reveal variant="grow" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <p className="font-mono text-xs text-accent-text">About</p>
        <h2
          id="about-heading"
          className="mt-3 max-w-4xl font-display text-[clamp(1.6rem,3vw,2.35rem)] font-medium leading-[1.24] tracking-[-0.02em] text-ink"
        >
          From translating business requirements into clean interfaces to delivering documented production applications.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border-hairline pt-10 md:grid-cols-2 md:gap-12">
          {PROFILE.aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-[58ch] text-base leading-[1.78] text-ink-secondary"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

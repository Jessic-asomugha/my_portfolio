const CORE_STACK = [
  'React',
  'JavaScript',
  'Node.js',
  'PostgreSQL',
  'Prisma',
  'Supabase',
  'Python',
  'Gemini API',
  'HuggingFace BART',
  'LangChain',
  'Vercel',
  'GitHub',
  'Truehost',
];

export function TechMarquee() {
  return (
    <div
      className="border-b border-border-hairline bg-forest-band text-forest-ink transition-colors duration-200"
      aria-label="Core technologies"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between md:gap-8 md:px-10">
        <span className="font-mono text-xs tracking-wide whitespace-nowrap shrink-0 text-forest-muted">
          Core stack
        </span>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-forest-secondary">
          {CORE_STACK.map((item, idx) => (
            <li key={item} className="inline-flex items-center gap-4">
              <span>{item}</span>
              {idx < CORE_STACK.length - 1 && (
                <span aria-hidden="true" className="text-forest-muted/50">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

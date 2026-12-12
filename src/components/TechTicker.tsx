import { techTicker } from "../data";

export default function TechTicker() {
  const items = [...techTicker, ...techTicker];

  return (
    <div className="relative z-10 border-t border-white/15 bg-ink-950 py-5">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-ink-950 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-ink-950 to-transparent"
        aria-hidden="true"
      />
      <div className="marquee-track flex w-max items-center">
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="mr-3 inline-flex shrink-0 items-center gap-3 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[13px] font-medium tracking-wide text-slate-200 transition-colors hover:border-brand-400 hover:bg-brand-500/15 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

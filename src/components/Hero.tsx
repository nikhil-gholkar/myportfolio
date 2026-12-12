import { useRef } from "react";
import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import AnimatedStat from "./AnimatedStat";
import TechTicker from "./TechTicker";
import { profile } from "../data";

const codeLines: Array<Array<{ text: string; tone: string }>> = [
  [
    { text: "const", tone: "text-brand-400" },
    { text: " engineer ", tone: "text-slate-200" },
    { text: "=", tone: "text-slate-500" },
    { text: " {", tone: "text-slate-400" },
  ],
  [
    { text: "  name:", tone: "text-sky-300" },
    { text: ' "Nikhil Gholakar",', tone: "text-emerald-300" },
  ],
  [
    { text: "  role:", tone: "text-sky-300" },
    { text: ' "Frontend Developer",', tone: "text-emerald-300" },
  ],
  [
    { text: "  stack:", tone: "text-sky-300" },
    { text: " [", tone: "text-slate-400" },
    { text: '"React"', tone: "text-emerald-300" },
    { text: ", ", tone: "text-slate-400" },
    { text: '"TypeScript"', tone: "text-emerald-300" },
    { text: ", ", tone: "text-slate-400" },
  ],
  [{ text: '    "Redux Toolkit"],', tone: "text-emerald-300" }],
  [
    { text: "  experience:", tone: "text-sky-300" },
    { text: ' "3+ years",', tone: "text-emerald-300" },
  ],
  [
    { text: "  company:", tone: "text-sky-300" },
    { text: ' "Vodafone VOIS",', tone: "text-emerald-300" },
  ],
  [
    { text: "  impact:", tone: "text-sky-300" },
    { text: ' "30% faster UI",', tone: "text-emerald-300" },
  ],
  [
    { text: "  awards:", tone: "text-sky-300" },
    { text: " 2,", tone: "text-amber-300" },
  ],
  [{ text: "};", tone: "text-slate-400" }],
];

export default function Hero() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    const node = spotlightRef.current;
    if (!node) return;
    const rect = event.currentTarget.getBoundingClientRect();
    node.style.setProperty("--x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMove}
      className="relative overflow-hidden bg-ink-950"
    >
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{
          background:
            "radial-gradient(500px circle at var(--x, 50%) var(--y, 30%), rgba(59,125,250,0.12), transparent 65%)",
        }}
        aria-hidden="true"
      />
      <div className="section-shell relative grid gap-14 pt-32 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pt-36 lg:pb-20">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to frontend opportunities
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            {profile.name}
          </h1>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg font-medium text-slate-200">
            <span className="text-brand-400">{profile.role}</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:inline-block" />
            <span className="font-mono text-sm text-slate-400">{profile.tagline}</span>
          </p>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-400">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Get in touch
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <Download size={15} />
              Resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={15} />
            {profile.location}
            <span className="mx-1 h-1 w-1 rounded-full bg-slate-700" />
            Vodafone Intelligent Solutions
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-white/10"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-[11px] text-slate-500">
                developer.ts
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-7 sm:text-[13px]">
              <code>
                {codeLines.map((line, lineIndex) => (
                  <div key={lineIndex} className="flex">
                    <span className="w-6 shrink-0 select-none text-right text-slate-700">
                      {lineIndex + 1}
                    </span>
                    <span className="pl-4">
                      {line.map((token, tokenIndex) => (
                        <span key={tokenIndex} className={token.tone}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="section-shell relative pb-14">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-ink-900/80 px-5 py-5">
              <dt className="text-2xl font-semibold text-white">
                <AnimatedStat value={stat.value} />
              </dt>
              <dd className="mt-1 text-xs font-medium tracking-wide text-slate-400">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <TechTicker />
    </section>
  );
}

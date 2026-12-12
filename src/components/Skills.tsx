import { Check, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data";

export default function Skills() {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const term = query.trim().toLowerCase();

  const groups = useMemo(() => {
    if (!term) return skillGroups;
    return skillGroups
      .map((group) => ({
        ...group,
        skills: group.skills.filter((skill) =>
          skill.toLowerCase().includes(term),
        ),
      }))
      .filter((group) => group.skills.length > 0);
  }, [term]);

  const total = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);
  const matches = groups.reduce((sum, group) => sum + group.skills.length, 0);

  const togglePick = (skill: string) => {
    setPicked((current) =>
      current.includes(skill)
        ? current.filter((item) => item !== skill)
        : [...current, skill],
    );
  };

  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Skills"
            title="The stack I work with every day"
            description="Frontend engineering, state management, AI/LLM integration and the delivery tooling around them."
          />

          <div className="relative w-full md:max-w-xs">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a skill, e.g. Redux"
              aria-label="Search skills"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-10 pl-10 text-sm text-ink-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="font-mono text-xs text-slate-500" aria-live="polite">
            {term
              ? `${matches} of ${total} skills match “${query.trim()}”`
              : `${total} skills across ${skillGroups.length} areas`}
          </p>
          <p className="font-mono text-xs text-slate-400">
            Click a skill to mark it
          </p>
          {picked.length > 0 ? (
            <button
              type="button"
              onClick={() => setPicked([])}
              className="rounded-md bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 transition-colors hover:bg-brand-100"
            >
              {picked.length} marked · clear
            </button>
          ) : null}
        </div>

        {groups.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-ink-900">No skill found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try “React”, “API”, “Firebase” or “AI”.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {groups.map((group, groupIndex) => (
              <Reveal key={group.title} delay={groupIndex * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/70">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-ink-900">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-slate-400">
                      {group.skills.length}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill, skillIndex) => {
                      const isPicked = picked.includes(skill);
                      const isMatch = term.length > 0;
                      return (
                        <button
                          key={`${term}-${skill}`}
                          type="button"
                          onClick={() => togglePick(skill)}
                          aria-pressed={isPicked}
                          style={{
                            animationDelay: `${Math.min(skillIndex * 35, 300)}ms`,
                          }}
                          className={`skill-pop inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11.5px] font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:translate-y-0 active:scale-95 focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:outline-none ${
                            isPicked
                              ? "border-brand-600 bg-brand-600 text-white shadow-sm shadow-brand-600/25 hover:bg-brand-700"
                              : isMatch
                                ? "border-brand-300 bg-brand-50 text-brand-700 hover:border-brand-500 hover:bg-brand-100"
                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-400 hover:bg-white hover:text-brand-700"
                          }`}
                        >
                          {isPicked ? <Check size={12} strokeWidth={3} /> : null}
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

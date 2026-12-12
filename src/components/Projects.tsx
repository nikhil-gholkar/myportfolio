import { ArrowUpRight, ChevronDown, Layers } from "lucide-react";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile, projects } from "../data";
import type { Project } from "../data";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/70 sm:p-8">
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
          <Layers size={19} />
        </span>
        <span className="font-mono text-xs font-medium text-slate-300">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-ink-900">{project.name}</h3>
      <p className="mt-1 text-sm font-medium text-brand-700">{project.subtitle}</p>
      <p className="mt-3 text-[14.5px] leading-6 text-slate-600">
        {project.description}
      </p>

      <div
        className={`grid overflow-hidden transition-all duration-300 ${
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="space-y-2 overflow-hidden">
          {project.points.map((point) => (
            <li
              key={point}
              className="flex gap-2.5 text-[13.5px] leading-6 text-slate-500"
            >
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md py-1 text-[13px] font-semibold text-brand-700 hover:text-brand-600"
      >
        {open ? "Hide details" : "Show details"}
        <ChevronDown
          size={15}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-slate-200 bg-white/60 py-20 sm:py-24"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            label="Projects"
            title="Selected work"
            description="Production apps built end to end — UI, state, data and deployment."
          />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700"
          >
            More on GitHub
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 100} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

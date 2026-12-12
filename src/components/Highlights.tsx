import { Award, Bug, Cpu, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import AnimatedStat from "./AnimatedStat";
import { highlights } from "../data";

const icons: Record<string, LucideIcon> = {
  award: Award,
  zap: Zap,
  cpu: Cpu,
  bug: Bug,
};

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="scroll-mt-24 border-y border-slate-200 bg-white/60 py-20 sm:py-24"
    >
      <div className="section-shell">
        <SectionHeading
          label="Highlights"
          title="Results I delivered"
          description="Each number comes from my work at Vodafone VOIS."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={index * 90}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/70">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon size={18} />
                  </span>
                  <p className="mt-4 text-3xl font-semibold tracking-tight text-ink-900">
                    <AnimatedStat value={item.value} />
                  </p>
                  <h3 className="mt-2 text-sm font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

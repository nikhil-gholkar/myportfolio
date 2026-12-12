import { GraduationCap, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading label="Education" title="Academic background" />

        <Reveal className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <GraduationCap size={19} />
            </span>
            <div>
              <h3 className="text-base font-semibold text-ink-900">
                {education.school}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{education.degree}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin size={13} />
                {education.location}
              </p>
            </div>
          </div>
          <span className="self-start rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-600 sm:self-center">
            {education.period}
          </span>
        </Reveal>
      </div>
    </section>
  );
}

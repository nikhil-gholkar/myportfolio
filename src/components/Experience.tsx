import { Building2, CalendarDays, Check, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label="Experience"
          title="Professional experience"
        />

        <div className="mt-10 space-y-8">
          {experience.map((job) => (
            <Reveal
              key={job.company}
              className="relative rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-white">
                      <Building2 size={16} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-ink-900">
                        {job.role}
                      </h3>
                      <p className="text-sm font-medium text-brand-700">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-500">{job.companyDetail}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1.5 text-slate-600">
                    <CalendarDays size={13} />
                    {job.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} />
                    {job.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 p-6 sm:p-8 sm:pt-6">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <p className="text-[14.5px] leading-6 text-slate-600">{point}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

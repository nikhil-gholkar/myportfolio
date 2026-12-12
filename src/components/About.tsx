import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "../data";

const details = [
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
  },
  {
    icon: Sparkles,
    label: "Focus",
    value: "React · TypeScript · AI tooling",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label="About"
          title="Frontend engineering with measurable impact"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <p className="text-[15px] leading-7 text-slate-600">
              I build enterprise web applications with <strong className="font-semibold text-ink-900">React, TypeScript and Redux</strong>.
              For the last 3+ years I have worked at Vodafone Intelligent Solutions (VOIS), where I turn design systems and API contracts into
              reusable components that stay fast at scale.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              My work focuses on performance and correctness: lazy loading, code splitting and memoization cut page work by 30%, and a cleaner
              Redux Toolkit and Context API structure reduced UI bugs by 20%. I also use AI-assisted workflows — GitHub Copilot, Graphify and
              agentic coding tools — to reduce repeated work and keep delivery steady.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              I work in Agile/Scrum teams with Azure DevOps, from sprint planning to CI/CD. Two back-to-back Star Awards recognise my project
              delivery and frontend contributions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <CopyEmail email={profile.email} />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-ink-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
              >
                <Mail size={15} />
                Write to me
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <h3 className="font-mono text-xs font-medium tracking-[0.18em] text-slate-500 uppercase">
              Details
            </h3>
            <dl className="mt-6 space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-0.5 truncate text-sm font-medium text-ink-900">
                      {href ? (
                        <a
                          href={href}
                          className="transition-colors hover:text-brand-700"
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

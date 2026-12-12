import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import CopyEmail from "./CopyEmail";
import { profile } from "../data";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink-950 scroll-mt-24">
      <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[110px]"
        aria-hidden="true"
      />

      <div className="section-shell relative py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brand-400" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-brand-400 uppercase">
                Contact
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let&apos;s talk about your frontend team
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-400">
              I am open to frontend developer roles where React, TypeScript and
              performance matter. Send me the role details and I will reply
              quickly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-slate-100"
              >
                <Mail size={16} />
                {profile.email}
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <CopyEmail email={profile.email} dark />
            </div>
          </div>

          <div className="grid gap-3 self-start sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={`tel:${profile.phoneHref}`}
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300">
                <Phone size={16} />
              </span>
              <span>
                <span className="block text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                  Phone
                </span>
                <span className="text-sm font-medium text-slate-200">
                  {profile.phone}
                </span>
              </span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300">
                <Github size={16} />
              </span>
              <span>
                <span className="block text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                  GitHub
                </span>
                <span className="text-sm font-medium text-slate-200">
                  nikhil-gholkar
                </span>
              </span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300">
                <Linkedin size={16} />
              </span>
              <span>
                <span className="block text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                  LinkedIn
                </span>
                <span className="text-sm font-medium text-slate-200">
                  nikhil-gholakar
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © {year} {profile.name}. Built with React, TypeScript and Tailwind CSS.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {profile.location} · Open to opportunities
          </p>
        </div>
      </div>
    </footer>
  );
}

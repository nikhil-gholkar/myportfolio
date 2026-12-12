import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { navLinks, profile } from "../data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const line = window.scrollY + 140;
      let current = "";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= line) current = link.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  const iconClass = solid
    ? "text-slate-500 hover:bg-slate-100 hover:text-brand-700"
    : "text-slate-300 hover:bg-white/10 hover:text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-slate-200/80 bg-white/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className={`flex items-center gap-2.5 text-sm font-semibold tracking-tight ${
            solid ? "text-ink-900" : "text-white"
          }`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 font-mono text-xs text-white">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">Nikhil Gholakar</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative text-sm font-medium transition-colors ${
                solid
                  ? active === link.id
                    ? "text-brand-700"
                    : "text-slate-600 hover:text-brand-700"
                  : active === link.id
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-brand-500 transition-all duration-300 ${
                  active === link.id ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${iconClass}`}
          >
            <Mail size={17} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className={`hidden h-9 w-9 items-center justify-center rounded-lg transition-colors sm:flex ${iconClass}`}
          >
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className={`hidden h-9 w-9 items-center justify-center rounded-lg transition-colors sm:flex ${iconClass}`}
          >
            <Linkedin size={17} />
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden ${iconClass}`}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-slate-200 bg-white transition-[max-height] duration-300 md:hidden ${
          menuOpen ? "max-h-96 border-t" : "max-h-0"
        }`}
      >
        <div className="section-shell flex flex-col py-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              className={`rounded-lg px-2 py-3 text-sm font-medium transition-colors ${
                active === link.id
                  ? "text-brand-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

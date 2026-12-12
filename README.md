# Nikhil Gholakar — Portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS and Vite.
Content is taken from `Resume.pdf`.

## Commands

```bash
npm install     # install dependencies
npm run dev     # start local dev server
npm run build   # typecheck and build to dist/
npm run preview # preview the production build
```

## Interactive features

- Scroll progress bar at the top.
- Active section highlight in the nav, plus a mobile menu.
- Fade-in on scroll for cards and sections.
- Count-up numbers for stats and highlights.
- Skill search box with live match count.
- "Show details" toggle on each project card.
- Copy email button (About and Contact).
- Tech stack ticker in the hero.
- Back-to-top button.
- Resume download button (file at `public/Resume.pdf`).

## Structure

- `src/data.ts` — all resume content (profile, highlights, skills, experience, projects, education).
- `src/components/` — page sections: Nav, Hero, About, Highlights, Skills, Experience, Projects, Education, Contact, plus small UI parts.
- `src/hooks/useInView.ts` — viewport detection for the scroll animations.
- `src/index.css` — Tailwind import, theme tokens (brand blue, ink navy, Inter + JetBrains Mono fonts), ticker animation.

## Edit content

Change text in `src/data.ts` only. The sections read from that file.

## Deploy

Static site. Install `dist/` on Vercel, Netlify, GitHub Pages or Firebase Hosting.

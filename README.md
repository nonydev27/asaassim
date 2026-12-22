# Elizabeth Asaassim — Portfolio

Personal portfolio for Elizabeth Asaassim, penetration tester and offensive security practitioner based in Accra, Ghana.

Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All content lives in `src/data/`, so updating the site never means touching components:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, bio, location, email, social links, nav items, hero stats |
| `skills.ts` | Skill groups |
| `experience.ts` | Experience timeline |
| `projects.ts` | Project cards |
| `highlights.ts` | Awards, talks, communities |
| `mentorship.ts` | Mentorship section and the thank-you note |
| `news.ts` | RSS/Atom feeds for the live News carousel (cached hourly, see `src/lib/news.ts`) |

Photos live in `public/images/elizabeth/` and are imported in `profile.ts` (`photos.portrait` for the hero, `photos.candid` for About, `photos.speaking` for Highlights). To swap one, replace the file or change the import.

## Project structure

```
src/
├── app/                 # layout, page, global styles
├── components/
│   ├── layout/          # Navbar, MobileMenu, Footer
│   ├── sections/        # One file per page section
│   ├── hero/            # HeroPortrait, ScrambleText, TypedRoles, HeroStats, TerminalCard
│   ├── news/            # NewsCarousel
│   ├── about/           # ProfileCard
│   ├── skills/          # SkillCard
│   ├── experience/      # TimelineItem
│   ├── projects/        # ProjectCard
│   ├── highlights/      # HighlightCard
│   └── ui/              # Container, Section, Button, Card, Tag, Icon, Reveal, Spotlight...
├── data/                # Site content
├── lib/                 # news.ts: fetches and parses the news feeds
├── hooks/               # useReveal (scroll animation)
└── types/               # Shared TypeScript types
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No environment variables needed.

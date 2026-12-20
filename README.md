# Elizabeth Asaasim — Portfolio

Personal portfolio for Elizabeth Asaasim, penetration tester and offensive security practitioner based in Accra, Ghana.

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

To add a photo, put it in `public/` and set `photo` in `profile.ts`.

## Project structure

```
src/
├── app/                 # layout, page, global styles
├── components/
│   ├── layout/          # Navbar, MobileMenu, Footer
│   ├── sections/        # One file per page section
│   ├── hero/            # TerminalCard, TerminalLine, HeroStats
│   ├── about/           # ProfileCard
│   ├── skills/          # SkillCard
│   ├── experience/      # TimelineItem
│   ├── projects/        # ProjectCard
│   ├── highlights/      # HighlightCard
│   └── ui/              # Container, Section, Button, Card, Tag, Icon, Reveal...
├── data/                # Site content
├── hooks/               # useReveal (scroll animation)
└── types/               # Shared TypeScript types
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No environment variables needed.

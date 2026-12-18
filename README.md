# Emmanuel Idowu — Software Engineer Portfolio

A premium, dark, responsive developer portfolio built with **React, TypeScript, Tailwind CSS, Framer Motion and Lucide**.

## Stack

- React 19 + TypeScript
- Tailwind CSS v4 (Vite plugin)
- Framer Motion (restrained, reduced-motion aware)
- React Router (project case-study pages)
- Lucide + custom inline brand icons

## Features

- Sticky navbar with animated mobile drawer and scroll-spy
- Hero with animated code panel and availability status
- Skills, Experience (SIWES timeline), Education, Design sections
- Featured final-year ML project with case study + pipeline visualization
- Project detail pages, 404 page
- Command palette (`⌘K` / `Ctrl K`)
- Working contact form (Formspree), validated with success/error states
- Résumé download, SEO metadata, sitemap, robots.txt, structured data

## Theme switch

Preserve the full-screen, oil-like wipe when switching between light and dark mode. The irregular wipe starts at the toggle and spreads across the screen in both directions. Switch instantly when reduced motion is enabled.

## Getting started

```bash
npm install
npm run dev
```

## Contact form

1. Create a form at [formspree.io](https://formspree.io).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT`.

```bash
cp .env.example .env
```

## Configuration

All personal content lives in `src/data/`:

- `src/data/site.ts` — name, email, résumé URL, social links, contact endpoint
- `src/data/skills.ts` — skill categories
- `src/data/experience.ts` — experience + education
- `src/data/projects.ts` — projects + case studies

Set `url: ''` on any social link to hide it.

## Build

```bash
npm run build
npm run preview
```

Deploy-ready for Vercel (`vercel.json`) and Netlify (`public/_redirects`).

Place the current résumé PDF at `public/resume.pdf`; the site serves it at `/resume.pdf`.

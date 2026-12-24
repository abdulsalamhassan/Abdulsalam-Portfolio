# Abdulsalam H. Shiikhow: Portfolio

Personal portfolio with selected work, project case studies, experience and education.

Live site: https://abdulsalamh.vercel.app

## Tech stack

- Next.js (App Router) and React
- TypeScript
- Plain CSS with design tokens (`app/globals.css`)
- Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Updating content

Profile details, projects, experience, university features and education live in `lib/data.ts`.
Adding an entry to `PROJECTS` also creates its case study page at `/projects/<slug>` and its sitemap entry. The home page card uses the entry's `card` field, with its image in `public/projects/`.

## Configuration

`SITE_CONFIG.siteUrl` in `lib/data.ts` is the public address of the site. Canonical links, share previews, the sitemap, robots.txt and structured data all use it, so change it there when the domain changes.

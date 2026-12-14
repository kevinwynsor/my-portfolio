# Progress

## 2026-12-14: feature SaaS products (for full-stack SaaS applications)
- Added CartDash + Oishii as first projects; new optional `url` on project type.
- Projects with `url` = full-width card + "Visit site" link, above the 2-col grid.
- Projects section + nav moved above Experience so recruiters see products first.
- Role, title, meta description, summary now "Full-Stack Developer".
- Skills: web stack first; mainframe/batch/file transfer/blockchain last. Added REST APIs, Prisma, PostgreSQL, Supabase, Vercel.
- Fixed Contact nav link: `Section` takes optional `id`.
- Build passes; checked at 375px and 1280px.
- Reworded CartDash + Oishii descriptions (more professional); CartDash = "ongoing prototype", no live-shop/seller usage claims.
- Smaller projects (no `url`) now in `components/Carousel.tsx`: CSS scroll-snap + arrows, no new packages, no autoplay. Build passes; tested at 375px and 1280px.
- Screenshots on CartDash + Oishii cards: `components/Screenshots.tsx`, `screenshots` field in resume.ts, files in `public/projects/` (1600x1000 WebP). Taken from local copies with made-up data, never the live DBs. Tested at 375px and 1280px.
- Constellation stories in the side space (`components/Constellation.tsx`, text = `stories` in resume.ts): one per section, hover/click/focus shows it, only at 1280px and wider. Why: fill empty sides, add personality. Oishii story must not mention the business. Tested at 375, 1024, 1280, 1920px.
- Constellations are now made-up shapes matching each story (Duo, Stockroom, Car, Warning, Shuttlecock) instead of real ones.
- Day mode: click the moon/sun (hero) or the menu icon (`components/theme.tsx`). Night = default, choice saved in localStorage, set before paint by `app/theme-script.ts`. All colors = CSS variables in `app/globals.css` (night + day), used as Tailwind names (`text-ink`, `bg-card`...); never hardcode hex. `day:` variant in tailwind.config.ts.
- Removed Experience + Skills sections (owner's call). Data still in resume.ts, unused. Their stories (`cobol`, `env`) moved to the left side of Projects.
- Day mode: constellations become bird flocks (same shapes, extra birds along the lines via `flockOf` in Constellation.tsx; flap/bob in Constellation.module.css). Dotted lines only on hover/focus. Night unchanged.
- CartDash + Oishii cards: Prototype badge, Problem, My role, and "How I built it" (`components/CaseStudy.tsx`, text = `caseStudy` in resume.ts). Claims checked against both codebases; keep "Starred features" to things that work ("Not built yet" list removed, owner's call). No GitHub links until owner confirms the repos are public.
- Hero "Get in touch" scrolls to the contact section at the bottom (was a mailto link).
- Contact box = 3 columns (email, LinkedIn, GitHub) with icons and dividers, stacked on phones (`components/ContactLinks.tsx`, links from `profile` in resume.ts).

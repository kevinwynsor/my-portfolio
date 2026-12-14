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

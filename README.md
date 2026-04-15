# Babelash Architecture Studio

Award-worthy architect portfolio — Next.js 14 (App Router), Tailwind, Framer Motion, Supabase.

## Stack

- **Next.js 14** App Router, React 18, TypeScript
- **Tailwind CSS** with custom design tokens (charcoal / ivory / gold / concrete)
- **Framer Motion** for hero, reveal, page transitions, lightbox
- **Supabase** — Postgres + Auth + Storage with full RLS
- **Vercel** ready

## Pages

- `/` Home — cinematic hero with parallax, philosophy, featured projects, awards marquee, testimonials
- `/portfolio` Filterable grid with staggered reveal
- `/portfolio/[slug]` Case study: hero, narrative, specs sidebar, lightbox gallery, next-project nav
- `/about` Bio, timeline, expertise, pullquote, CV download
- `/services` Six services + process ribbon
- `/contact` Form (writes to Supabase) + studio info + map
- `/journal` + `/journal/[slug]` Blog
- `/admin` Password-gated CMS (projects, posts, inbox, CV upload)

## Local development

```bash
npm install
cp .env.local.example .env.local  # fill in NEXT_PUBLIC_SUPABASE_* keys
npm run dev
```

## Supabase

The schema, buckets, RLS, and seed data are already provisioned on project `uzajmzxufrayxeywcsrp`. If re-provisioning from scratch:

1. Apply `supabase/migrations/*` (or recreate via SQL editor).
2. Buckets: `portfolio`, `blog`, `cv` (all public-read, authenticated-write).
3. Create an admin user: **Supabase dashboard → Authentication → Add user** (email + password). Then sign in at `/admin/login`.

## Deploying to Vercel

```bash
npm i -g vercel   # once, if not installed
vercel            # follow prompts; link/create project
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add NEXT_PUBLIC_SITE_URL
vercel --prod
```

Or connect the GitHub repo to Vercel in the dashboard — env vars can be added in **Project Settings → Environment Variables**.

## Admin user (first time)

1. Supabase dashboard → Authentication → Users → **Add user** (confirmed, with password).
2. Visit `/admin/login`, sign in, manage projects / posts / inbox / CV.

## Customization

- **Brand tokens** — `tailwind.config.ts` (`charcoal`, `ivory`, `gold`, `concrete`)
- **Copy** — Home sections in `components/home/*`, About timeline in `app/about/page.tsx`
- **Awards ticker** — `components/home/AwardsMarquee.tsx`
- **Testimonials** — `components/home/Testimonials.tsx`

## Accessibility & performance

- Semantic landmarks (`header`, `main`, `footer`, `aside`, `article`)
- Reduced-motion respect via Framer Motion defaults; scroll progress + parallax only
- Next/Image with `sizes` and priority on hero
- Dark-mode class strategy, no layout shift on toggle
- Static generation for project pages, ISR (60s) for lists
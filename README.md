# E-Kizere

**Icyizere gitangirira hano.**

E-Kizere is a Rwanda-first digital support platform being built to make reliable information, learning, community support, and pathways to professional help easier to access.

## Languages
Kinyarwanda first, with English and French planned throughout the experience.

## Technology
- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- Supabase PostgreSQL and Supabase Auth
- OpenStreetMap / Leaflet for the support map
- Vercel or another compatible host for deployment

## Getting started

1. Install Node.js (LTS).
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase Project URL and publishable/anon key to `.env.local`.
5. Start the development server: `npm run dev`.
6. Open `http://localhost:3000`.

Never commit `.env.local`, API keys, or passwords. The browser may use only the Supabase publishable/anon key; never expose a Supabase secret or service-role key.

## Project folders

- `app/` — Next.js pages and API routes
- `components/` — reusable interface components
- `lib/supabase/` — Supabase browser and server clients
- `supabase/migrations/` — reviewed PostgreSQL schema migrations
- `types/` — shared TypeScript types
- `public/` — static assets
- `docs/` — architecture and development guidance

## Database decision

Supabase PostgreSQL is the single application database for E-Kizere. MySQL, Docker database services, and Prisma are not part of the active architecture.

Before applying SQL migrations to a live Supabase project, inspect its migration history, tables, triggers, and Row Level Security policies. Do not rerun old migrations or reset a project that may contain data.

See [Supabase setup](docs/SUPABASE_SETUP.md), [Database audit](docs/DATABASE_AUDIT_AND_PLAN.md), [Architecture](docs/ARCHITECTURE.md), and [Roadmap](docs/ROADMAP.md).

## Safety and privacy

Do not commit passwords, API keys, or private user information. Do not publish unverified support providers or present the AI companion as a replacement for qualified professionals or emergency services.

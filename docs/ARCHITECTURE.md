# E-Kizere — Architecture

## Product direction
E-Kizere is a Rwanda-first, multilingual digital support platform. The initial interface prioritizes Kinyarwanda, with English and French planned across the product.

## Planned modules
- Public information and learning centre
- Moderated community
- E-Kizere HER (women and girls)
- AI information companion with clear safety boundaries
- Verified Smart Help Map
- Connections to qualified counsellors
- Future E-Kizere Councils

## Active technology
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase PostgreSQL and Supabase Auth as the only application database/authentication platform
- OpenStreetMap with Leaflet for the support map
- Vercel or another compatible host for deployment

MySQL, Prisma, and a self-managed Docker database are not part of the active architecture.

## Important boundaries
- Do not publish unverified support locations or professional credentials.
- Do not present AI as a therapist, emergency service, or replacement for qualified professionals.
- Collect the minimum personal information necessary and protect private data.
- Keep secrets in environment variables; never commit API keys or passwords.
- Build and test one module at a time.

## Current status
The repository contains the Next.js application, Supabase browser/server clients, authentication routes, and a PostgreSQL migration draft. Supabase environment configuration must be present in the local/deployment environment for live connection. The database migration history and live schema still require inspection before applying SQL. Community database features depend on the required tables and RLS policies being present in the live Supabase project.

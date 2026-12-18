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

## Initial technology
- Next.js App Router + TypeScript
- Tailwind CSS for styling
- Supabase (PostgreSQL, authentication, and storage) — to be connected later
- OpenStreetMap with Leaflet — after support locations are verified
- Vercel or another compatible host — deployment to be configured

## Important boundaries
- Do not publish unverified support locations or professional credentials.
- Do not present AI as a therapist, emergency service, or replacement for qualified professionals.
- Collect the minimum personal information necessary and protect private data.
- Keep secrets in environment variables; never commit API keys or passwords.
- Build and test one module at a time.

## Current status
The repository contains an initial static HTML concept and a Next.js starter scaffold. Authentication, database, community, map, AI, and counselling integrations are not implemented yet.

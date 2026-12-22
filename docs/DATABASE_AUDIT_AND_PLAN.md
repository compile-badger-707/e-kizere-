# E-Kizere Database Audit and PostgreSQL Plan

## Decision
Supabase PostgreSQL is the single source of truth for application data and authentication.

## Audit findings (2026-12-22)
- The app uses Supabase Auth through `@supabase/ssr` in browser and server clients.
- `middleware.ts` refreshes Supabase sessions.
- Two SQL files exist in `supabase/migrations` and both define `public.profiles` and the `handle_new_user` trigger:
  - `0001_profiles.sql` uses `full_name` and creates permissive self-update policies.
  - `202612180001_initial_e_kizere_schema.sql` expects `display_name`, adds application tables, and creates a trigger with the same name.
- Applying both migrations in order is unsafe: the second migration attempts to create an existing profiles table and enum types; schema expectations also differ.
- The second migration contains a trigger that expects `display_name` in auth metadata. Signup currently sends both `display_name` and `full_name`.
- The repo also contains a MySQL/Prisma schema and Docker setup. These conflict with the confirmed PostgreSQL direction and should be treated as legacy until safely retired.
- `.env.example` currently documents MySQL variables but does not document the Supabase public URL and anon key used by the app.
- No live connection to the user's Supabase project was available during this repository audit. Therefore, migration application status, live table definitions, RLS state, backups, and Auth settings remain unverified.

## Safety rule
Do not run either existing SQL file again, delete tables, reset the project, or modify live data until the actual Supabase project's migration history and current schema have been inspected.

## Target database domains
1. Authentication and profiles
2. Roles and permissions
3. Community posts, comments, reports, moderation
4. Professional profiles, credentials, availability, appointments
5. Help Map facilities and verification history
6. HER resources
7. Learning resources and progress
8. Minimal counselling requests
9. Administrative audit events

## Security requirements
- Enable Row Level Security on every table exposed through the Supabase API.
- Use least-privilege policies; never trust a role supplied by client metadata.
- Users must not be able to grant themselves moderator, professional, or admin roles.
- Professional/admin access must be granted through a trusted server-side process.
- Keep sensitive counselling notes out of general-purpose tables; collect the minimum necessary data.
- Never expose service-role keys to the browser or commit secrets.
- Add retention, consent, backup, and incident-response policies before public launch.

## Next safe steps
1. Identify the Supabase project currently used by the deployed app without sharing credentials.
2. In Supabase Dashboard, inspect Database > Migrations and Database > Tables.
3. Record whether `profiles`, `community_posts`, `community_reports`, `learning_resources`, `support_locations`, `counselling_requests`, and `her_resources` exist.
4. Inspect existing policies and triggers before creating a reconciliation migration.
5. Create one forward-only migration that upgrades the actual current schema; do not rewrite migration history.
6. Test signup, email confirmation, login, profile read/update, and RLS using separate member and admin test accounts.
7. Only then build additional feature tables and application integrations.

## Not yet confirmed
- Whether either migration has been applied to the live Supabase project.
- Whether signup and email confirmation work against the live project.
- Whether RLS policies have been tested with real authenticated roles.
- Whether production backups and point-in-time recovery are enabled.

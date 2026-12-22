# E-Kizere Database Audit and PostgreSQL Plan

## Decision
Supabase PostgreSQL is the single source of truth for application data and authentication. MySQL and Prisma have been removed from the active application configuration.

## Repository cleanup completed (2026-12-22)
- `.env.example` now documents Supabase URL and publishable/anon key, plus optional server-side AI/admin variables.
- `package.json` no longer includes Prisma dependencies or database scripts.
- Removed the MySQL Docker Compose setup, Prisma client helper, Prisma schema, and obsolete MySQL setup guide.
- Updated the README and added Supabase setup guidance.
- `.gitignore` already excludes `.env.local`; keep real values there and never commit it.
- This cleanup changes the GitHub repository only. It does not connect the live Supabase project or apply database migrations.

## Migration conflict requiring live inspection
Two SQL files remain in `supabase/migrations` and both define `public.profiles` and the `handle_new_user` trigger:
- `0001_profiles.sql` uses `full_name` and creates permissive self-update policies.
- `202612180001_initial_e_kizere_schema.sql` creates `profiles` with `display_name`, adds application tables, and creates a trigger with the same name.

Applying both migrations in order is unsafe: the second migration attempts to create an existing profiles table and enum types; schema expectations and policies also differ. Do not run either file blindly or change historical migration files until the live migration history is known.

The later migration's signup trigger expects `display_name` in auth metadata. Signup currently sends both `display_name` and `full_name`.

No live connection to the user's Supabase project was available during this repository audit. Migration application status, live table definitions, RLS state, backups, and Auth settings remain unverified.

## Safety rule
Do not run either existing SQL file again, delete tables, reset the project, or modify live data until the actual Supabase project's migration history and current schema have been inspected. Prepare a forward-only reconciliation migration for the actual live state and test it on a separate development project first.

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
1. Open the intended Supabase project and inspect Database > Migrations and Database > Tables.
2. Record whether `profiles`, `community_posts`, `community_reports`, `learning_resources`, `support_locations`, `counselling_requests`, and `her_resources` exist.
3. Inspect existing columns, policies, triggers, grants, and migration history.
4. Determine which historical migration, if any, has already been applied.
5. Create one forward-only reconciliation migration for the actual live schema; do not rewrite migration history.
6. Test signup, email confirmation, login, profile read/update, and RLS using separate member and admin test accounts.
7. Only then build additional feature tables and application integrations.

## Not yet confirmed
- Whether either migration has been applied to the live Supabase project.
- Whether signup and email confirmation work against the live project.
- Whether RLS policies have been tested with real authenticated roles.
- Whether production backups and point-in-time recovery are enabled.

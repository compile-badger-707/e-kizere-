# E-Kizere Database Setup

## Database decision
Supabase PostgreSQL is the single database for E-Kizere. Keep the Supabase URL and publishable/anon key in `.env.local`; never commit secrets or expose a service-role key in browser code.

## Initial schema
The single initial migration is:
`supabase/migrations/202612220001_e_kizere_initial_schema.sql`

It creates profiles, community posts and reports, learning resources, verified support locations, minimal counselling requests, and HER resources. It enables Row Level Security (RLS), applies least-privilege policies, and creates a profile automatically after Supabase Auth signup.

The previous two SQL files were consolidated because both defined `profiles` and the same Auth trigger with incompatible profile columns. Do not run the old files; they have been removed from the active migrations folder.

## Apply it
1. Open the intended Supabase project.
2. Go to **SQL Editor** and create a new query.
3. Copy the complete contents of `supabase/migrations/202612220001_e_kizere_initial_schema.sql`.
4. Run it once and confirm Supabase reports success.
5. Then test signup, email confirmation, login, community post submission, and RLS using test accounts before adding real users or publishing real support locations.

## Security boundaries
- Members cannot assign themselves moderator/admin roles or approve community posts.
- Community posts are visible publicly only after approval; authors can see their own pending posts.
- Reports are private to their submitters.
- Learning and HER content is public only when published.
- Help-map locations are public only when both verified and published.
- Counselling requests are private to the requester and intentionally store minimal intake information. Do not collect crisis narratives or medical records in this table.
- Staff moderation and professional access must be added later through reviewed server-side permissions, not broad client policies.

## Important
The `rls_auto_enable()` helper function is not the schema itself and does not replace policies. The migration explicitly enables RLS on every application table. Do not delete the helper function or create a new event trigger for it as part of this setup.

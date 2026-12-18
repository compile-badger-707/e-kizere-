# E-Kizere database design (v1)

This is the initial data model for the Supabase PostgreSQL database.

## Tables
- `profiles`: public-facing display name, preferred language, and basic application role; linked to Supabase Auth.
- `community_posts`: moderated community posts. New posts start as pending and are not visible in the public feed until approved.
- `community_reports`: member reports of community posts.
- `learning_resources`: multilingual educational resources.
- `support_locations`: support providers and locations. Public visibility requires both verification and publication.
- `counselling_requests`: minimal private intake request. This is not a clinical record or emergency channel.
- `her_resources`: reviewed E-Kizere HER educational resources.

## Security principles
- Row Level Security (RLS) is enabled on every table.
- Members can access their own profile and counselling requests.
- Community posts require moderation before public display.
- Do not expose counselling requests to other users or the public.
- Do not publish unverified support providers.
- Never place Supabase service-role keys or passwords in GitHub.
- Do not collect sensitive details unless a reviewed service design and privacy policy justify them.

## Not included yet
- Staff/counsellor access workflow and role assignment process.
- Direct messages, comments, reactions, payments, AI chat history, file uploads, and council governance.
- Production privacy policy, retention schedule, safeguarding process, and professional-provider verification.

## Applying the migration
Review `supabase/migrations/202612180001_initial_e_kizere_schema.sql`, then apply it in the Supabase SQL Editor or with the Supabase CLI once the project is ready. Do not apply twice manually; migrations should be tracked by the CLI in later development.

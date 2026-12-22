# E-Kizere database design (v1)

This is the intended initial data model for the Supabase PostgreSQL database. It is a design reference, not proof that these tables already exist in the live project.

## Tables
- `profiles`: public-facing display name, preferred language, and basic application role; linked to Supabase Auth.
- `community_posts`: moderated community posts. New posts start as pending and are not visible in the public feed until approved.
- `community_reports`: member reports of community posts.
- `learning_resources`: multilingual educational resources.
- `support_locations`: support providers and locations. Public visibility requires both verification and publication.
- `counselling_requests`: minimal private intake request. This is not a clinical record or emergency channel.
- `her_resources`: reviewed E-Kizere HER educational resources.

## Security principles
- Row Level Security (RLS) must be enabled and tested on every table exposed through the Supabase API.
- Members should access only their own profile and counselling requests.
- Community posts require moderation before public display.
- Do not expose counselling requests to other users or the public.
- Do not publish unverified support providers.
- Never place Supabase secret/service-role keys or passwords in GitHub.
- Do not collect sensitive details unless a reviewed service design and privacy policy justify them.

## Not included yet
- Staff/counsellor access workflow and secure role assignment process.
- Direct messages, comments, reactions, payments, AI chat history, file uploads, and council governance.
- Production privacy policy, retention schedule, safeguarding process, and professional-provider verification.

## Applying migrations — critical
There are two historical SQL files in `supabase/migrations` that both create `public.profiles` and the `handle_new_user` trigger, with incompatible profile columns and policies. Applying both blindly can fail or leave a mismatched schema.

Do not run either file until the live Supabase project's migration history, tables, columns, triggers, grants, and RLS policies have been inspected. Determine which migration, if any, was previously applied, then prepare a forward-only reconciliation migration for the actual live database. Never reset or delete live data to resolve a migration conflict.

See [Database audit and plan](DATABASE_AUDIT_AND_PLAN.md).

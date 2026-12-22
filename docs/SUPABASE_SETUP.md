# Supabase PostgreSQL setup

Supabase PostgreSQL is the only application database used by E-Kizere.

## 1. Configure local environment

1. Open the E-Kizere repository in GitHub Codespaces.
2. Copy the example file: `cp .env.example .env.local`.
3. In Supabase Dashboard, open **Project Settings → API**.
4. Copy the Project URL into `NEXT_PUBLIC_SUPABASE_URL`.
5. Copy the publishable key (or legacy anon key) into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Save `.env.local`. Never commit or share it.

Use only the publishable/anon key in browser code. Never put a Supabase secret key or service-role key in a `NEXT_PUBLIC_` variable or in the repository.

## 2. Start the app

Run:

```bash
npm install
npm run dev
```

Open port 3000 in Codespaces. If the server was already running when you changed `.env.local`, stop it with Ctrl+C and restart it so Next.js reloads the environment.

## 3. Configure Auth URLs

In Supabase Dashboard → Authentication → URL Configuration, set the correct local development URL and the deployed production URL. Add the exact auth callback route used by the app to the redirect allowlist. Do not use a wildcard production redirect.

## 4. Database migrations — important

Do not run the existing SQL files blindly. The repository currently has two historical migrations that both create `public.profiles` and the `handle_new_user` trigger, but they disagree about the profile name column (`full_name` versus `display_name`) and policies.

Before applying any migration:
- Inspect the live Supabase project's migration history.
- Inspect the current tables, columns, triggers, grants, and RLS policies.
- Determine whether either historical migration has already been applied.
- Prepare a forward-only reconciliation migration for the actual live state.
- Test the migration on a separate development project before production.

Do not delete live tables, reset the project, or re-run a migration just to make the dashboard look clean. See [Database audit](DATABASE_AUDIT_AND_PLAN.md) for the known conflict and safe next steps.

## 5. Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase publishable/anon key.
- `OPENAI_API_KEY`: optional server-side key for the AI Companion; leave empty until intentionally configured.
- `OPENAI_MODEL`: model name used by the server-side AI route.
- `EKIZERE_ADMIN_EMAILS`: optional server-side allowlist; it does not replace database authorization policies.

Never share credentials in chat or screenshots. Never expose a Supabase secret/service-role key in browser code.

# Supabase setup — E-Kizere

Supabase is not connected to a live project yet. Complete these steps before account creation can work.

1. Create a Supabase project using the free tier.
2. In Project Settings → API, copy the Project URL and publishable/anon key.
3. Copy .env.example to .env.local in your local project.
4. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.
5. Open the Supabase SQL Editor and run supabase/migrations/0001_profiles.sql.
6. In Authentication → URL Configuration, set the Site URL and allow the local and production /auth/confirm callback URLs.
7. Run npm install, then npm run dev.
8. Test sign-up with an email address you can access, confirm the email, sign in, and sign out.

Never put a Supabase service-role key in browser code or commit secrets to GitHub. The anon/publishable key is intended for client use when Row Level Security is correctly enabled.

## Current implementation

- Sign-up page: /signup
- Sign-in page: /login
- Protected dashboard: /dashboard
- Email confirmation callback: /auth/confirm
- Profile table and row-level security: supabase/migrations/0001_profiles.sql

Do not collect sensitive counselling or health details in this initial profile table.

# E-Kizere Admin Dashboard

## Access control
The `/admin` route requires a signed-in Supabase user whose email is explicitly listed in the server-only `EKIZERE_ADMIN_EMAILS` environment variable. Separate multiple addresses with commas.

Example (placeholder only):
`EKIZERE_ADMIN_EMAILS=admin@example.com`

Add the real value in the deployment/Codespaces environment settings. Do not commit real email lists or secrets to Git. Do not use a `NEXT_PUBLIC_` prefix.

## Current prototype limits
- The dashboard is a navigation and management overview only.
- It does not yet read user, appointment, professional verification, or moderation data from a database.
- It does not approve professionals or modify user accounts.
- The displayed status labels are prototype status, not real operational metrics.
- Professional profiles and appointment data must not be treated as verified/live.

## Before production
1. Implement role and permission checks on the server for every protected route and data action.
2. Build professional application intake and manual credential verification.
3. Add audit logs for admin actions.
4. Define privacy, retention, consent, and incident-response policies.
5. Add database-backed metrics only after schema and access policies are reviewed.
6. Test authorization with normal users, professionals, and admins.

# E-Kizere AI Companion — setup guide

## Current status

The chat interface and server-side API route are implemented. The AI will return HTTP 503 until `OPENAI_API_KEY` is configured in the Codespace or deployment environment. The key is never entered in the browser and must never be committed to Git.

## 1. Create an API key

1. Sign in to the OpenAI API platform: https://platform.openai.com/api-keys
2. Create a project API key for E-Kizere.
3. Check API billing and usage limits before making requests. ChatGPT subscriptions and API billing are separate.
4. Copy the key once and keep it private. Do not send it in chat, screenshots, GitHub issues, or source files.

Official guidance: https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety

## 2. Add it to GitHub Codespaces Secrets

1. Open GitHub in a browser and open the E-Kizere repository.
2. Open the repository's Settings.
3. Under Secrets and variables, choose Codespaces.
4. Choose New repository secret.
5. Set the name to `OPENAI_API_KEY` and paste the key into the Secret field.
6. Save the secret.
7. Stop and recreate/restart the Codespace so the new secret is available to its environment.
8. In the Codespace terminal, restart the Next.js development server with `npm run dev`.

Do not print the secret in the terminal. Do not use `echo $OPENAI_API_KEY`, and do not put the value in `.env.example`, source code, or a `NEXT_PUBLIC_...` variable.

If repository Codespaces secrets are unavailable, use a Codespace-specific secret from the GitHub account settings and grant access only to this repository.

## 3. Model and cost

The default model is `gpt-6-luna`, selected as a cost-sensitive model. You can override it with the server-side `OPENAI_MODEL` environment variable. Check current API pricing and usage limits in the OpenAI platform before testing. Set a conservative project budget/usage limit where available.

## 4. Test safely

1. Open `/companion`.
2. Send a simple non-sensitive test such as: `Muraho, wamfasha ute?`
3. Confirm a response appears.
4. Confirm missing/invalid API configuration produces a friendly error, not a blank page.
5. Never test with real names, addresses, phone numbers, passwords, identity numbers, or private crisis details.

## Important limitations

- This is an early prototype, not a clinical or emergency service.
- The API route currently keeps only a small in-memory rate-limit counter; it is not a robust production abuse-prevention system across multiple server instances.
- Chat messages are sent to the configured AI provider for a response. The app does not save them to its own database, but this alone is not a promise of complete confidentiality.
- Before public launch, add stronger abuse controls, privacy notices, professional review of safety behavior, monitoring, and verified referral information.
- Never rely on the Companion for diagnosis, treatment, legal advice, or emergency response.

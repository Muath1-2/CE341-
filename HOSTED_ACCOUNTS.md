# Hosted accounts — configured project
Project: abyoyzzynkvpovnsvqzs · Website: https://muath1-2.github.io/CE341-/

The browser uses the public configuration in supabase-config.js and the pinned local official Supabase SDK. The database schema is recorded in SETUP_SUPABASE.sql. Only a publishable key is shipped. Never replace it with a secret/service-role key.

## Current setup
Email/password signup is enabled. The owner explicitly chose immediate university-demo registration without email ownership verification. Site URL and the permitted redirect are https://muath1-2.github.io/CE341-/. The owner ran the setup SQL; anonymous read/insert/save are false. Anonymous Supabase sign-ins and other identity providers were not enabled.

Online progress is stored in ce341_study_progress and saved by ce341_save_progress. Authenticated users are limited by auth.uid ownership policies. The function is SECURITY INVOKER and uses an atomic expected revision. Failed sync keeps the device copy; a conflict can be resolved through My account → Reload saved account progress, preserving a separate device snapshot. Guest copying applies only to an empty account and never deletes guest history.

## Scope and operation
The online SDK persists sessions and refreshes tokens in browser storage. Hosted credentials are handled by Supabase Auth. The local Python server uses a separate SQLite database and cookies, and standalone HTML remains guest-only. Matching emails do not link local and online accounts.

The public lectures and 150-question bank remain unchanged and publicly readable. Account protection applies to personal progress, not downloadable course files. This is not official student-identity verification or an anti-cheating system. No reset-password interface is included. A future switch to verified-email signup requires a working mail service, matching redirect configuration and config.emailConfirmation=true (PKCE); do not merely change one side.

## Acceptance evidence
318 Node tests, 10 Python tests, 22 isolated PostgreSQL policy checks and 15 real Supabase HTTP checks passed. See the hosted-schema-qa.json and hosted-live-qa.json reports. Two CE341 QA accounts remain in Auth; their private generated credentials are never published, and test progress was restored. A complete visual browser/physical-device review is still pending.

References: [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [password authentication](https://supabase.com/docs/guides/auth/passwords), [row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security), [session sign-out behavior](https://supabase.com/docs/guides/auth/signout).

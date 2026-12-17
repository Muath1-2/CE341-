# Current QA — 150 questions / eleven active topics
Updated 17 December 2026.

## Verified outcome
The bank contains the original 50 objects unchanged plus 100 new lecture-based questions. Every lecture unit now offers Guided Practice and Quiz Mode: Lesson 0 and Chapters 1–6 have 14 items each; Chapters 7, 8, 9 and 9B have 13 each. There are 72 MC and 78 numerical items. AI drafting provenance remains in the bank documentation, not the student interface.

All 318 Node tests pass, including every correct key and invalid/incorrect-answer checks, all numerical recomputations and tolerances, duplicate/coverage checks, and practice/assessment flows across all eleven topics. All 10 Python tests pass: eight account/HTTP checks and two launcher checks. Simulated DOM tests submit all eleven quizzes, check hints and immediate practice feedback, hide assessment answers until submission, reload saved results and retain old quiz denominators. Each new quiz samples 10 unique questions with proportional conceptual/numerical balance and priority for items omitted from the previous attempt. Selection and order are saved and stable on reload. Valid older unfinished quizzes retain their original length, answers and order; completed scores remain unchanged.

The pre-edit ZIP is CE341_Backup_Before_All_Chapter_Questions_2026-12-17.zip. tests/bank-150-audit.json records retention, unchanged materials, per-topic counts and page references. tests/chapter-coverage.json and CHAPTER_COVERAGE.md give meaningful beginning/middle/final coverage and every question reference. Question-bank provenance and original source cautions are documented in AI_AND_VERIFICATION.md.

The navy/teal interface, lecture PDFs and footer remain. Reading tools still comprise Key Concepts, Common Mistakes and Reading Progress; Hide tools / Show tools is retained. Formula Sheet, Quick Check, translation, difficulty selection, source preview and visible backup controls remain absent. Dashboard totals and recommendations use the latest answered round or submitted quiz per topic; previous attempts remain stored.

## Verification limits
Automated content and DOM-contract checks are not independent human/instructor review. All 150 items still require that sign-off. The separately named professor handout was unavailable and exact compliance is not certified. Original PDF issues, including the missing Groundwater B page-18 picture, remain in the source files. Broad physical-device, clipboard, browser-process restart and layout acceptance must be distinguished from the specific live-browser checks recorded separately.

Earlier dated release reports are historical records. Their old question/test counts do not describe this edition.

## Account edition
Local Python 3.9+ provides account creation, sign-in/out and separate persisted progress. The original guest data remains available. Browser-contract tests cover accounts with all app sections; real loopback HTTP tests exercise credentials, sessions, private access, concurrency and account isolation. .private is excluded from release archives and publication. GitHub Pages now uses Supabase accounts; single-file HTML remains a guest edition. Local Python accounts remain separate. This does not make public lectures private or certify scores against client modification.

## Hosted account release
15 real Supabase checks and 22 isolated PostgreSQL schema checks pass; details are in tests/hosted-live-qa.json and tests/hosted-schema-qa.json. The owner selected immediate demonstration registration with email confirmation disabled and configured the site/redirect URL. Account progress is protected by authenticated ownership RLS and revision-based saves. Current public API-key configuration is in supabase-config.js; no administrator secret is exposed. All 150 question objects and all original PDF bytes are unchanged. The pinned official SDK is bundled. Two QA accounts were used, their test snapshots restored, and credentials kept outside releases. Full visual browser acceptance remains pending.

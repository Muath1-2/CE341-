# CE341 Study Tutor — Final submission
Taibah University · Civil Engineering · Water Resources
Developed by Muath Hamad · Updated 17 December 2026

## Run the website
Online: https://muath1-2.github.io/CE341-/

For synced accounts, open the online website and choose Sign in → Create account. Enter a name, email and password of 10–128 characters. Sign in again to restore practice, quizzes and reading progress on another device. This university demonstration uses immediate registration without checking email ownership. It does not establish university identity. No paid API or live AI chat service is required.

For the complete local Windows project, extract the ZIP, run Start-local.cmd and open http://localhost:8341. Keep the server window open; Ctrl+C stops it. Python 3.9+ enables the separate local-account database. Alternatively run `python serve.py`. Without Python, the launcher retains guest study. Local-only accounts and online Supabase accounts are separate; matching email addresses do not merge them.

For server-free reading/practice, open the separately supplied CE341_Study_Tutor_150_Questions.html (also named CE341_Study_Tutor_Preview.html) in recent Chrome or Edge. This approximately 91 MB HTML embeds all lectures and preserves guest progress. Cloud sign-in requires the online website and an internet connection.

## Final features
- Course Library: eleven units, thirteen unchanged original PDFs and 424 pages; continuous reading, zoom, rotation, fullscreen, download and selectable text where supported.
- Reading tools: Key Concepts, Common Mistakes and Reading Progress for every unit; Hide tools / Show tools remains. Quick Check and Formula Sheet stay removed.
- Guided Practice: the entire chapter pool, hints, immediate correction, explanations, numerical steps/units and question navigation.
- Quiz Mode: ten unique questions per new attempt, mixed conceptual/numerical content and changing selection/order. Answers appear after submission. Older attempts keep their original questions and scores.
- Dashboard: latest answered practice round or submitted quiz per topic, accuracy, strengths/weaknesses, recommendations and all submitted quizzes.

The unchanged bank has 150 questions (72 multiple-choice, 78 numerical). Lesson 0 and Chapters 1–6 have fourteen each; Chapters 7, 8, 9 and 9B have thirteen each.

## Saved data and security
Guest progress belongs to the same browser profile and origin. Online, localhost and standalone-file progress do not automatically transfer. Optional copying into an empty signed-in account leaves guest history intact. Do not clear browser data to retain pending device saves.

Supabase Auth manages online credentials; database RLS restricts each student to their own progress. Atomic revisions prevent stale saves from replacing newer work. The frontend contains only a publishable key. Browser sessions and device caches are not protection against a device administrator. Lectures remain public and scores are learning aids, not tamper-proof examination grades.

Keep .private/accounts.sqlite3 and other .private files on your device; they are excluded from shared ZIPs/GitHub. Local passwords use salted PBKDF2 hashes and HttpOnly session cookies. There is no password-reset feature in this demonstration. SETUP_SUPABASE.sql records the hosted table/policies/function; deployment and account configuration are described in HOSTED_ACCOUNTS.md.

## Submission and checks
CE341_Final_Submission contains README.md, QUESTION_BANK.md (all questions, answers, hints, explanations, tolerances, sources and AI labels), AI_AND_VERIFICATION.md, and WEBSITE_LINK. The complete project includes DEMO_SCRIPT.md and CHAPTER_COVERAGE.md.

Checks passed: 318 Node tests, 10 Python tests, 22 isolated PostgreSQL schema checks and 15 real Supabase HTTP checks using two QA accounts. Standalone practice/quiz/reload and first-page rendering of all thirteen PDFs passed automated checks. Physical-device acceptance and independent instructor review remain pending. The separate professor handout was unavailable, so exact compliance is not certified.

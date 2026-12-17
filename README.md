# CE341 Study Tutor — Final submission
Taibah University · Civil Engineering · Water Resources
Developed by Muath Hamad · Updated 17 December 2026

## Run the website
Published guest edition: https://muath1-2.github.io/CE341-/

For the complete Windows project, extract the ZIP, run Start-local.cmd and open http://localhost:8341. Keep its server window open; Ctrl+C stops it. Python 3.9+ enables student accounts automatically. Alternatively run `python serve.py`. Without Python, the Windows launcher retains the guest edition. Opening the project's index.html directly is unsupported.

For server-free reading/practice, open the separately supplied CE341_Study_Tutor_150_Questions.html (also named CE341_Study_Tutor_Preview.html) in recent Chrome or Edge. This approximately 90 MB HTML embeds all lectures. It provides guest progress; account sign-in needs the Python server. No paid API or live AI service is used.

## Final features
- Course Library: eleven lecture units, thirteen unchanged original PDFs and 424 pages; continuous reading, zoom, rotation, fullscreen, download and selectable text where the PDF supports it.
- Reading tools: Key Concepts, Common Mistakes and Reading Progress for every unit; Hide tools / Show tools remains available. Quick Check and Formula Sheet stay removed.
- Guided Practice: all 150 questions across eleven topics, hints, immediate correction, explanations, numerical steps/units and navigation.
- Quiz Mode: ten unique questions per new attempt from the chosen chapter, with mixed conceptual/numerical content and changing selection/order. Answers appear after submission. Existing unfinished attempts retain their original questions; completed scores are not regraded.
- Dashboard: latest answered practice round or submitted quiz per topic, accuracy, strengths/weaknesses, recommendations and all saved quiz results.

Lesson 0 and Chapters 1–6 contain fourteen questions each; Chapters 7, 8, 9 and 9B contain thirteen each. The bank has 72 multiple-choice and 78 numerical questions.

## Accounts and saved progress
On the local Python server, choose Sign in → Create account. Use an email, name and password of 10–128 characters. Each account separately restores practice, quizzes and reading progress. Optional copying into an empty account leaves guest progress untouched. Passwords are hashed; session cookies are HttpOnly and SameSite=Strict. This offline edition has no email verification or password-reset service.

Keep .private/accounts.sqlite3 on your device; never upload or share it. Release ZIPs exclude it. Browser caches also retain account progress. If concurrent updates conflict, use My account → Reload saved account progress; a separate device copy is preserved.

Guest progress belongs to the same browser profile and origin. Online, localhost and standalone-file progress do not automatically transfer. Do not clear site data. The current GitHub Pages and single-file editions remain guest-only until hosted authentication is connected. Public lectures are not made private by login, and results are not tamper-proof examination grades.

## Submission and verification
CE341_Final_Submission contains README.md, QUESTION_BANK.md (all questions, keys, hints, explanations, tolerances, sources and AI labels), AI_AND_VERIFICATION.md (tools, checks, contribution and limits), and WEBSITE_LINK. The complete project also includes DEMO_SCRIPT.md and CHAPTER_COVERAGE.md.

Checks passed: 300 Node tests and 10 Python tests, including real account/HTTP isolation and application persistence. The standalone HTML passed simulated practice/quiz/reload checks and rendered the first page of all thirteen PDFs. Independent instructor review and exact handout compliance are not certified; the separate professor handout was unavailable.

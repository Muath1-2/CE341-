# CE341 Study Tutor — 50-question edition

The existing local study website, with its navy/teal design, navigation, library, PDF viewers and footer preserved. No paid API, account or cloud hosting is required.

## Run

Extract the ZIP into a separate folder. Close any older local server on port 8341, then run Start-local.cmd and open http://localhost:8341. Keep the server window open; Ctrl+C stops it. Windows uses built-in PowerShell/.NET with no package installation. Optional Python 3 launcher: `python serve.py`. Do not open index.html directly.

Use the same normal browser profile, localhost hostname and port to retain saved progress. Progress is saved automatically in that browser profile.

## Active bank

Exactly 50 questions, ten each in five distinct topics:

| Chapter | Topic | Conceptual/MC | Numerical | Total |
| --- | --- | ---: | ---: | ---: |
| 1 | Introduction to Open Channel Flow | 5 | 5 | 10 |
| 2 | Specific Energy and Critical Flow | 3 | 7 | 10 |
| 3 | Uniform Flow | 3 | 7 | 10 |
| 4 | Gradually Varied Flow | 8 | 2 | 10 |
| 5 | Rapidly Varied Flow / Hydraulic Jump | 5 | 5 | 10 |
| Total | Five topics | 24 | 26 | 50 |

The 30 retained questions keep their IDs and source metadata. Targeted wording, jump-loss input and rounding adjustments are documented below. Twenty new original AI-drafted extensions address missing middle/final lecture sections. Thirty questions in total carry the new-AI flag across all five topics: the ten earlier AI extensions plus the twenty additions. They are clearly marked in QUESTION_BANK.md and question-bank.json. No question is added to Chapter 0 or Chapters 6–10.

Actual PDFs were reviewed before drafting additions. CHAPTER_COVERAGE.md gives the chapter-by-chapter section ranges, exact per-question PDF pages, worked-example connections, coverage limits and explicit human-review checklist. This is AI-assisted source review and automated numerical verification; independent human/instructor sign-off is not claimed.

## Study behavior

- Guided Practice: one topic’s ten questions, hints available before answering, immediate correct/incorrect feedback, correct answer, explanation and numerical steps/units, Previous/Next and saved attempts.
- Quiz Mode: the same ten questions for the selected topic, no hints or correct-answer disclosure while answering, full-quiz submission, score and correct/incorrect totals, then explanations. Incomplete submissions do not record attempts. Every completed quiz is saved.
- Dashboard: statistics, chapter performance and recommendations use current-bank question IDs. Only Chapters 1–5 are study topics. Other chapters remain reading-only.
- No difficulty selector, translation feature or Preview Source button is present. Supported lecture text selection/copy and existing reader controls remain. Historical difficulty/source metadata in retained data is documentation only.

## Library and design remain

All 11 lecture units, 13 distinct original PDFs and 424 pages remain byte-for-byte unchanged, including Lesson 0, Chapters 6–8 and Groundwater A/B. Groundwater B keeps its existing Chapter 9-b display label, while its original filename starts with 10. Alternate Uniform Flow/GVF versions remain. Scrolling, fullscreen, page input, English numerals, zoom, rotation, original download and the original download controls remain; the latest Chapter 0/8 quality changes are documented in CHAPTER_QUALITY.md.

Footer: CE341 Study Tutor · Developed by Muath Hamad.

## Saved progress

The localStorage key stays ce341_progress_v2. All retained question IDs are unchanged, so checked answers and attempts from the 30-question edition remain available. Dashboard scores now use the latest attempt per chapter, as described below. A compatible unfinished six-question quiz expands to all ten questions of that topic and keeps already entered answers. Already completed six-question quizzes retain their original denominator and score; they are not regraded as ten-question quizzes.

Older incompatible topics/question versions remain preserved in stored/exported progress but are excluded from current dashboard totals. Incompatible unfinished drafts remain archived under archivedQuizDrafts. Private browsing or clearing site data may remove progress.

Current pre-edit backup: CE341_Backup_Before_Final_QA.zip. Earlier ZIPs are unchanged. Current delivery: CE341_Study_Tutor_Final_QA.zip.

## Documents and tests

- QUESTION_BANK.md and question-bank.json: all 50 keys, explanations, hints, units/tolerances, origin labels and actual PDF references.
- CHAPTER_COVERAGE.md: major section coverage, precise page mappings, review method and outstanding manual checks.
- AI_AND_VERIFICATION.md: AI use and honest review status.
- COMPLIANCE_AND_QA.md: current verification evidence and limits.
- materials/manifest.json: original PDF provenance and hashes.
- tests/: reproducible automated tests, results, bank audit, retention comparison and PDF-render report.

With Node.js 22+, run `npm test`; no npm install is needed. All 114 current automated tests pass. They include every correct/incorrect key, independent numerical recomputation, tolerances, duplicate/coverage checks, quiz submission, saved-progress migrations, active-topic dashboard logic and existing reader behavior. The current bank was compared with the backup taken before this QA round; tests/retained-bank-results.json records the precise changes.

All 424 PDF pages rendered in an offline PDF.js/native-canvas check. Selected equation/diagram/example pages from the five active chapters were visually inspected as part of AI-assisted review. These checks do not establish live browser layout or process-restart persistence: real-browser acceptance remains pending under the previously declined local-preview approval. No workaround was used to bypass that denial. Some originals emit nonfatal font warnings; Groundwater B page 18 retains its original missing-picture message.

The separately named CE341_Project-1_Handout.pdf is still unavailable. Exact handout compliance and independent manual/instructor verification are not claimed. See CHAPTER_COVERAGE.md for all question IDs requiring human sign-off and specific source inconsistencies that were not used as authoritative keys.

## Latest QA fixes

The bank still has 50 questions, ten per Chapter 1–5. All IDs, source files/pages and correct option indices are preserved. Open-4-r2 now uses complete parallel option sentences. Jump-5-r2 supplies sequent depths 0.500 m and 1.886 m and tests energy loss directly, separating it from the preceding Froude-to-depth task. Its recomputed answer is approximately 0.705859 m; the previous answer 0.705860 m remains within the unchanged ±0.005 m tolerance. Jump-10-r3 now permits ±0.05 percentage points, accepting 16.7% under the advertised three-significant-figure instruction. Other numerical keys and tolerances remain unchanged. Stored historical results are not regraded.

Reviewing a saved quiz now works while another quiz is unfinished; a Resume unfinished quiz button returns to the saved answers. The skip-to-content link no longer redirects students to the homepage. Existing colors, fonts, layout, lecture PDFs, footer, and removed features remain as requested. There is no student AI label or update box.

113 automated tests pass, including all 26 numerical answers rounded to three significant figures, saved-quiz review/resume/reload, progress compatibility, navigation and reader tests. All 13 PDF hashes match the original manifest. Prior offline rendering covered all 424 PDF pages; this round did not repeat that unchanged-file render. Actual browser layout, clipboard behavior and browser-process restart remain unverified under the previously documented local-preview limitation. Independent human/instructor verification and the missing professor handout remain outstanding.

Backup before these changes: CE341_Backup_Before_Final_QA.zip. Delivery: CE341_Study_Tutor_Final_QA.zip. Earlier ZIPs are unchanged.


Current display-quality update: Chapters 0 and 8 use finer bounded supersampling. See CHAPTER_QUALITY.md for verification and embedded-image limitations. Current delivery: CE341_Study_Tutor_Chapter_0_8_Quality.zip.


Latest dashboard update: quiz history uses score cards with red/amber/green progress bars. Visible export/restore controls are removed; automatic saving and loading remain. See DASHBOARD_UI_UPDATE.md for verification and limits. Current delivery: CE341_Study_Tutor_Quiz_Result_Cards.zip.


Footer visibility: Guided Practice and Quiz Mode show CE341 Study Tutor only. Other sections retain Developed by Muath Hamad. Navigation and persistence tests pass (113 total). Current delivery: CE341_Study_Tutor_Study_Footer.zip.


Library refinement: smaller title/paragraph gaps in chapter cards; library source rows show page counts, with institutional source information retained in the section heading and lecture viewer; clearer Alternate lecture PDF labels with spacing. The existing grid, colors, navigation and original materials are preserved. All 113 tests pass; live-browser visual acceptance remains unverified. Current delivery: CE341_Study_Tutor_Library_Refinement.zip.


Current save indicator: the sidebar shows only a compact automatic-save status. Success is shown only after localStorage writes succeed; read/write failures retain their error messages. All 114 automated tests pass, including write-failure recovery and saved-progress reload. Actual browser process restart/visual acceptance remains unverified. Current delivery: CE341_Study_Tutor_Approved_Update.zip. Backup: CE341_Backup_Before_Save_Status_Simplification.zip.


## GitHub Pages publishing

Publish the main branch from / (root). The expected website URL after a successful Pages deployment is https://muath1-2.github.io/CE341-/. The root index.html and .nojekyll are included. Check the repository Actions tab for the deployment result.


## Windows local launch repair (2026-12-13)

See WINDOWS_LAUNCH_FIX_AR.md for diagnosis, startup commands and verification limits. Browser-launch errors no longer stop the server. Start-local.cmd -NoBrowser serves the site without opening a browser. Default port 8341 and automatic progress persistence are unchanged. Node: 117 passing tests; optional Python launcher: 2 passing tests. No changes uploaded to GitHub.


## Local Course Library reading tools — all chapters

All eleven lecture units, including Lesson 0 and Groundwater 9B, now have Key Concepts, Common Mistakes and Reading Progress. Quick Check and Formula Sheet have been removed from the reader. The 50-question bank and practice/quiz system are unchanged. Both alternate PDFs also retain independent reading progress; note references identify the primary original PDF.

Source explanations, units, assumptions, corrected source inconsistencies and verification limits are documented in LIBRARY_STUDY_TOOLS_QA.md. Reading data remains in ce341_reading_v1; study scores remain in ce341_progress_v2. Do not clear site data if you want to preserve progress.

127 Node tests and 2 optional Python launcher tests pass. HTTP/file checks cover 212 runtime assets, including all original PDFs. Real browser/device acceptance and screenshots remain pending because the browser tool blocks the local origin. No GitHub changes were uploaded.

Current local package: CE341_Study_Tutor_All_Chapters_Reading.zip. Refresh an open local tab with Ctrl+F5, or open http://localhost:8341/?edition=all-reading#library .


## Dashboard: latest attempt per chapter (2026-12-13)

Performance by chapter, summary totals, strongest/weakest topics and recommendations now use the latest answered practice round or submitted quiz for each topic, rather than cumulative history. A new practice round takes effect when its first answer is checked; starting an empty round or an unfinished quiz does not discard the previous displayed result. Each question counts once within a round. Returning to an existing round continues that round's result. Submitted quizzes still appear individually in Saved quiz attempts.

Historical attempts and all quiz results remain saved under ce341_progress_v2. Stable practice-round IDs preserve scores on reload and keep chapters independent. Current old checked answers receive round metadata without changing answers or grades. Older untagged historical practice rounds have no exact saved boundaries; the display groups the latest consecutive non-repeated questions, separating quizzes/modes and repeated questions. New rounds use explicit IDs. Original question data, lecture PDFs and reading progress are unchanged. Backup: CE341_Backup_Before_Latest_Attempt_2026-12-13.zip.

Validation: all 133 Node tests pass, including replacement by a new practice round, latest submitted quiz, topic independence, retained history, legacy partial-round migration and reload. These are automated DOM-contract and data tests; live-browser visual acceptance has not been claimed.


## Study tools visibility (2026-12-17)

The lecture toolbar toggles Hide tools / Show tools. Hiding the panel releases its column so the lecture reader can use the available width, while retaining the current PDF page, zoom, reading notes and visited-page tracking. The chosen visibility remains consistent across lectures in the current session. Closing the lecture stops page tracking for that reader. The button exposes its expanded state and controlled panel to assistive technology. This fixes the previous button that only scrolled to the tools.

# Current QA — 50-question edition

## Outcome

50 questions / five active topics / ten per chapter. The 30 previous questions are retained with subsequent wording and targeted QA refinements; 20 sourced AI-drafted additions cover later lecture sections. Thirty items carry the new-AI flag across five topics. No new UI pages, design changes, translation, difficulty selection or source-preview feature were added.

All 11 lecture units and 13 original PDFs (424 pages) remain. The library, reader design and required Muath Hamad footer remain. Targeted navigation and quiz-review fixes are documented below.

## Verification performed

- 110 automated tests passed, zero failed. See tests/test-results.txt and run `npm test` with Node.js 22+.
- Every one of 50 correct keys accepted, wrong/blank inputs checked, and all 26 numerical answers independently recomputed with units/tolerances and scientific-notation/invalid-input checks.
- Additional physical invariants: critical-flow condition, correct subcritical hump root, energy residual, Horton bounds, best-section hydraulic radius, baffle momentum balance and energy-loss fractions. The hump depth was independently solved with Newton iteration rather than the bisection used to generate the key.
- Duplicate IDs/prompts/options and identical numerical input/model signatures checked. One token-similarity pair, gvf-4-r2 / gvf-6-r2, is deliberately retained to contrast subcritical/supercritical sign cases. No exact duplicates were found. See tests/bank-audit-results.json.
- All 24 MC correct propositions and distractors inspected against lecture definitions/diagrams for semantic uniqueness. Automated option-structure tests cannot replace a human semantic check.
- Ten questions per topic and beginning/middle/final section coverage tested. Coverage is topic-based, not artificial equal page spacing. See CHAPTER_COVERAGE.md and tests/chapter-coverage.json.
- Guided hints, immediate feedback, revisits, numerical steps/answers, attempt recording, ten-question quiz submission, no live-quiz hints/keys, score calculations and dashboard updates tested in simulated DOM.
- Old compatible six-question drafts expand to ten while retaining answers; completed six-question scores retain their original denominator. Existing attempts, excluded historical topics and archived drafts remain preserved. Refresh/module reload scenarios tested.
- All 13 original PDF SHA-256 hashes checked; all 424 pages rendered offline with PDF.js/native canvas during earlier QA. Existing reader scroll/zoom/rotation/fullscreen/numeral tests retained.
- Updated module syntax and packaging integrity checked. Pre-edit backup and earlier ZIPs remain unchanged.

## Source review and human sign-off

Fresh text was extracted from all 146 pages of canonical Chapters 1–5. Rendered equation, worked-example and profile-diagram pages were inspected where extraction did not provide usable content. This was AI-assisted review, not independent human manual verification. Every question ID and reference still requiring human sign-off is explicitly listed in CHAPTER_COVERAGE.md, along with the original slide inconsistencies on Chapter 2 p. 2, Chapter 3 p. 8 and Chapter 5 p. 18.

No numerical key failures remain known after testing. Source inconsistencies are not silently copied into keys. No original slide content was changed.

## Remaining verification limits

Actual browser visual/layout, clipboard/text-layer alignment, browser PDF worker loading and persistence after terminating the browser process remain unverified because the earlier local-preview browser approval was declined. No alternate browser mechanism was used to circumvent it. Simulated DOM and offline rendering are not represented as actual browser QA.

The exact professor handout is still missing. Instructor review and independent human engineering sign-off remain outstanding. Existing original font warnings and the Groundwater B missing-image message remain source limitations.

## Manual acceptance

Start the new local server and check all navigation and lecture versions. Verify ten questions appear for each of Chapters 1–5 in both modes; hints/immediate feedback appear in practice only, and the quiz reveals explanations only after submitting all ten. Test an old six-question draft, an old completed six-question result, export/restore and a real browser restart. Confirm the original design/footer and absence of difficulty, translation and Preview Source. Review all keys and references using CHAPTER_COVERAGE.md, then inspect the browser console for errors. Record human approval only after that review actually occurs.

## Latest QA fixes

The bank still has 50 questions, ten per Chapter 1–5. All IDs, source files/pages and correct option indices are preserved. Open-4-r2 now uses complete parallel option sentences. Jump-5-r2 supplies sequent depths 0.500 m and 1.886 m and tests energy loss directly, separating it from the preceding Froude-to-depth task. Its recomputed answer is approximately 0.705859 m; the previous answer 0.705860 m remains within the unchanged ±0.005 m tolerance. Jump-10-r3 now permits ±0.05 percentage points, accepting 16.7% under the advertised three-significant-figure instruction. Other numerical keys and tolerances remain unchanged. Stored historical results are not regraded.

Reviewing a saved quiz now works while another quiz is unfinished; a Resume unfinished quiz button returns to the saved answers. The skip-to-content link no longer redirects students to the homepage. Existing colors, fonts, layout, lecture PDFs, footer, and removed features remain as requested. There is no student AI label or update box.

110 automated tests pass, including all 26 numerical answers rounded to three significant figures, saved-quiz review/resume/reload, progress compatibility, navigation and reader tests. All 13 PDF hashes match the original manifest. Prior offline rendering covered all 424 PDF pages; this round did not repeat that unchanged-file render. Actual browser layout, clipboard behavior and browser-process restart remain unverified under the previously documented local-preview limitation. Independent human/instructor verification and the missing professor handout remain outstanding.

Backup before these changes: CE341_Backup_Before_Final_QA.zip. Delivery: CE341_Study_Tutor_Final_QA.zip. Earlier ZIPs are unchanged.

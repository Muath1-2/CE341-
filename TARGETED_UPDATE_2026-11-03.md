> Historical change/verification record. The current 150-question, eleven-topic edition is documented in README.md and COMPLIANCE_AND_QA.md; earlier counts and removed controls below describe their original review dates.

> Historical release notes. Superseded by the current 30-question edition documented in README.md and COMPLIANCE_AND_QA.md. Removed features described below are not active.

# Targeted update — 3 November 2026

The existing navy/teal design, homepage, chapter cards, compact reading toolbar, fullscreen layout, original PDFs, dashboard and persistence key were retained. The only application changes concern the requested reading, source-preview, question-review and difficulty features.

## Backup

Before editing, the complete current project was archived as `CE341_Backup_Before_Targeted_Changes_2026-11-03.zip`. SHA-256: `43337262fd72b58e131bac89962a7614c1d9f6dbe95c640c1782d0c891724c9a`. This matches the previously delivered Compact Fullscreen ZIP. Earlier ZIPs and all 13 original lecture PDFs remain unchanged.

## Implemented

1. **Selection/copy/translation:** the bundled PDF.js TextLayer overlays original PDF text without changing the canvas or source content. Select text normally; use Copy or Ctrl+C. The selection action Translate to Arabic opens Google Translate in a separate tab with the explicit selection. This optional action requires internet; no text is sent automatically, and no translation API key is required. The translation destination can be changed on Google Translate. Image-only slides and non-text equations remain nonselectable; no speculative OCR was inserted.
2. **Resolution for Chapter 0 and Chapter 8 only:** these two files use a higher bitmap scale (normally at least 3x, bounded to 16 million pixels per page) in library and source previews. Other chapters keep their original bitmap policy (up to 2x / 4 million pixels). Distant pages release their bitmaps. Embedded low-resolution pictures cannot gain details absent from the source; they are rendered faithfully, not redrawn or replaced. Sample evidence is in tests/targeted-quality-results.json.
3. **English page numerals:** the existing page field and `of N` format remain. The field uses text with numeric keyboard hints, explicit English language and left-to-right direction, and normalizes both Arabic-Indic and Persian digits to ASCII 0–9. Page labels, source-preview page controls and status counters are also ASCII. Numerals printed inside the original PDF itself are not altered.
4. **Inline source preview:** Preview Source opens an accessible modal from Guided Practice, an unfinished quiz, or saved quiz results. The current section, question, selected answer, attempts and quiz draft are not changed. The initial page is explicitly recorded as source.previewPage and is one of the cited original pages; other cited pages can be selected in the preview. Yellow marking is applied only when the configured phrase is an exact normalized match in the original text span. If text or matching is unavailable, the correct original page is displayed with an explanation and no guessed highlight. Close or Esc returns focus to the session.
5. **Reviewed questions/difficulty:** 66 questions retain the original lecture coverage and source provenance. Multiple-choice items now use four more plausible choices; eight numerical items were revised to require additional steps, conversions or reasoning. Their answer keys and formulas were independently recomputed in tests. Each unit has two Easy, two Standard and two Hard questions. All levels retains six questions; a selected level gives the two questions tagged for that level in both practice and quizzes. Changing a level therefore changes the actual question set, not just its label.

## Existing progress

Revised questions have `-r2` IDs. The exact pre-update questions remain in legacy-bank.js so old checked practice, saved quiz results and unfinished quizzes still use their original wording, options and keys. Existing practice rounds are labelled Archived original question and can be completed; use New practice round or choose a difficulty to start the reviewed bank. Past totals and answers are not regraded. The localStorage key remains ce341_progress_v2. Backup export/restore continues to include the necessary IDs and round version.

## Verification

**115 automated tests passed; 0 failed.** Tests cover all 66 current keys, independent numerical formula computations, numerical tolerance, the existing practice/quiz/dashboard flows, distinct difficulty pools and quiz lengths, archived unfinished-quiz preservation, source-preview state/navigation isolation, exact source page selection, exact-only highlighting, text-layer fallback, translation URL encoding, high-resolution bounds, ASCII numerals and original PDF hashes. All updated modules pass syntax checks. Native offline PDF.js/canvas renders of Chapter 0 page 11 and Chapter 8 page 3 were viewed at the higher resolution.

Run `npm test` with Node.js 22+; no install is needed. Tests and recorded results are included in tests/.

Real-browser visual, text-selection alignment, clipboard permission and online translation acceptance checks remain pending because the earlier browser approval gate declined local-preview access. No workaround was used to bypass that denial. Automated tests use a simulated DOM and offline PDF rendering; they are not claimed as actual browser tests. Human instructor approval of engineering content and exact compliance with the still-missing project handout remain pending.

## Manual acceptance checks

- Run Start-local.cmd and use the same normal browser/profile at localhost:8341.
- In a text-backed lecture, select a sentence, copy it, and check it against the visible original. Click Translate only when you intend to open the selection on Google Translate. Confirm image-only pages do not offer invented OCR text.
- Compare Chapters 0 and 8 at the same zoom with the original PDF, then verify another chapter retains its previous scale/layout.
- Enter/paste `٦` and `۶` in the page field; both must display `6`. Check all source-preview and library counters without changing their format.
- Choose an answer and open Preview Source in practice; verify the exact PDF page, close it, and confirm the same question and answer. Repeat during an unfinished quiz and after grading. Check highlighted text against the slide; accept no highlight when unavailable.
- Choose each difficulty and confirm different question IDs; complete a two-question Hard quiz and check its score. Resume a pre-update quiz to confirm its original options and keys remain intact.
- Refresh/reopen the same browser profile and confirm saved attempts, selected difficulty and unfinished quizzes survive. Check the browser console for errors during the above.

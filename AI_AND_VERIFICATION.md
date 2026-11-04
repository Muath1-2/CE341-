# AI use and verification — 50-question edition

OpenAI Codex assisted source review, implementation, question drafting and QA. The local website requires no AI service or API key and contains no translation feature.

The bank contains 50 questions, ten per Chapter 1–5. The retained questions preserve their IDs and source metadata; the latest QA adjustments to wording, one jump-loss input and one rounding tolerance are documented below. Twenty new original AI-drafted questions were added after reading actual PDF text and inspecting relevant rendered equations/examples/diagrams. Each new addition cites its actual original PDF and page positions. Thirty items in total are flagged newAIDraft=true: ten earlier extensions plus these twenty additions, covering all five topics.

All 50 keys and all 26 numerical calculations have been checked with AI-assisted lecture review and independent formula-specific automated recomputation. All MC options were checked for one defensible proposition. Exact duplicate checks passed; one related GVF pair intentionally tests contrasting regimes. These checks are not independent human/instructor approval.

Every question still needs independent human sign-off. CHAPTER_COVERAGE.md lists all 50 IDs and identifies specific assumptions/source issues deserving attention. No manual verification is claimed, and the missing project handout has not been certified. Original lecture PDFs, design and footer remain unchanged.

Human reviewer: __________________  Date: __________________

## Latest QA fixes

The bank still has 50 questions, ten per Chapter 1–5. All IDs, source files/pages and correct option indices are preserved. Open-4-r2 now uses complete parallel option sentences. Jump-5-r2 supplies sequent depths 0.500 m and 1.886 m and tests energy loss directly, separating it from the preceding Froude-to-depth task. Its recomputed answer is approximately 0.705859 m; the previous answer 0.705860 m remains within the unchanged ±0.005 m tolerance. Jump-10-r3 now permits ±0.05 percentage points, accepting 16.7% under the advertised three-significant-figure instruction. Other numerical keys and tolerances remain unchanged. Stored historical results are not regraded.

Reviewing a saved quiz now works while another quiz is unfinished; a Resume unfinished quiz button returns to the saved answers. The skip-to-content link no longer redirects students to the homepage. Existing colors, fonts, layout, lecture PDFs, footer, and removed features remain as requested. There is no student AI label or update box.

110 automated tests pass, including all 26 numerical answers rounded to three significant figures, saved-quiz review/resume/reload, progress compatibility, navigation and reader tests. All 13 PDF hashes match the original manifest. Prior offline rendering covered all 424 PDF pages; this round did not repeat that unchanged-file render. Actual browser layout, clipboard behavior and browser-process restart remain unverified under the previously documented local-preview limitation. Independent human/instructor verification and the missing professor handout remain outstanding.

Backup before these changes: CE341_Backup_Before_Final_QA.zip. Delivery: CE341_Study_Tutor_Final_QA.zip. Earlier ZIPs are unchanged.

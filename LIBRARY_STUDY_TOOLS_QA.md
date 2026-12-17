> Historical change/verification record. The current 150-question, eleven-topic edition is documented in README.md and COMPLIANCE_AND_QA.md; earlier counts and removed controls below describe their original review dates.

# Course Library reading additions — reviewed all-chapter edition

Date: 2026-12-13. The all-chapter edition was published with user authorization. Latest targeted UI update removes Formula Sheet; Quick Check remains absent.

## Current scope

All eleven library units (Lesson 0, Chapters 1–8 and Groundwater 9/9B), including their two alternate PDFs, expose three reading tools:

- Key Concepts: chapter-specific explanations.
- Common Mistakes: topic-specific reasoning and calculation pitfalls.
- Reading Progress: distinct pages visited, last page, automatic resume and separate state per PDF.

Quick Check and Formula Sheet are absent from the reader UI; the reviewed formula data remains unused in the source archive. The original 50-question bank, Guided Practice, Quiz Mode and their saved results are unchanged. No new practice topics or questions were added. The three native expandable section headings remain easy to scan before opening detailed notes. Desktop uses an adjacent panel; iPad/mobile layouts stack it beneath the PDF. The toolbar's Study tools button retains its accessible label and uses a compact icon on narrow screens. Real-device layout acceptance remains pending as explained below.

## Sources and coverage (review record, including archived formula data)

The canonical lecture PDFs were used as the specification for the educational content. All 361 canonical PDF pages have text extraction available, freshly renewed for the six newly covered units (215 pages). Groundwater A/B contain mostly image-based slides, so every page of those PDFs was reviewed as rendered contact sheets. Selected formula/diagram slides for the other chapters were also inspected; text extraction alone was not treated as evidence for image-only formulas.

| Unit | Formula coverage and original PDF pages |
| --- | --- |
| Lesson 0 | Watershed budget and lake budget: 29–30; context from 5–11 and sustainability 25–28 |
| 1 | Continuity 20; energy head/losses 21,25–26; inclined pressure 17–19 |
| 2 | Energy 3; critical flow 6–7,13–14,16–17; hump limit 21,24–26 |
| 3 | Hydraulic radius/Chezy 7–10; Manning 9,14; efficient sections 25–29,32,34 |
| 4 | GVF assumptions/resistance 2–3; gradient/Froude 4–6; profile/validity pitfalls 9–14,20,25 |
| 5 | Unit discharge, Froude and sequent depth 6–7; energy loss 8,13–14,17; empirical length 12–13 |
| 6 | π-group rank/count 19–23,38–39; Re and force coefficient 9–10,26–28; pump groups 29–32; similarity 40–41 |
| 7 | Water budget 13–18; depth/intensity 22,32–34; areal means 39–45; gauge adequacy 28–31; plotting position, return period and risk 51–56 |
| 8 | Pan correction 3; actual infiltration 10–11; φ-index 14–19; W-index conventions 16,20; ET method/unit pitfalls 4–9 |
| 9 / A | Piezometric head 13–15; porosity/yield/retention 25–26,30–31; storage 27–28,33; aquifer types and stream exchange 5–24 |
| 9B | Darcy head/flow 3–8; pore velocity/transmissivity 9; unconfined radial flow 12–17; confined flow 19–24; superposition 25–27; final examples 28–33 |

Every note item has actual original-PDF page references. Alternate readers explicitly identify primary-PDF references, avoiding a false one-to-one mapping to alternate slide numbers. The audit in tests/reading-notes-audit.json records per-chapter counts and cited pages.

## Accuracy decisions

- Notes distinguish energy head in metres from the misleading energy-per-mass wording on Chapter 2 page 2.
- Chezy coefficient units are m^(1/2)/s; the dimensional-normalization wording on Chapter 3 page 8 is not copied.
- The Chapter 6 force coefficient follows the lecture's F/(ρV²L²) normalization. The pump viscosity group is explicitly the inverse Reynolds-type group μ/(ρΩD²).
- Rainfall plotting positions are labeled empirical estimates. Multi-year risk states independence and unchanged annual probability assumptions.
- The φ-index uses only intervals above the index. The runoff integral/sum reproduces 3.4 cm at φ = 1.65 cm/h in the final example; the rejected full-storm trial is not presented as correct.
- The W-index duration convention differs between the wording on page 16 and the worked use on page 20. The note explicitly identifies the final slide's full-storm averaging convention rather than presenting the two durations as interchangeable. W is a rate, despite a source caption giving a depth unit.
- Groundwater storage notes distinguish dimensionless storativity/specific yield from specific storage (1/m); the dimensionally invalid comparison on A page 30 is not reproduced. The questionable aquitard wording on A page 11 is not used as an authoritative definition.
- Groundwater 9B differentiates confined and unconfined equations despite reused slide headings. Natural logarithms, consistent datums, saturated heights and model assumptions are specified. Simple drawdown superposition is restricted to the stated linear model.
- The final unconfined-well prompt states 30 cm diameter, while the diagram labels a 0.3 m radius. Notes explicitly identify the correct diameter-to-radius conversion (0.15 m) rather than copying that inconsistency. Original PDFs remain unchanged.
- Groundwater B page 18 contains a missing-image notice in the supplied original; no missing content is reconstructed.

This is AI-assisted source and engineering review, not independent human/instructor sign-off. The notes are supplementary study aids; the original lecture slides remain available unchanged.

## Reading data and reliability

The existing ce341_reading_v1 format and saved reading data remain compatible. Study attempts still use the separate ce341_progress_v2 key. Visited pages measure navigation, not verified comprehension. The last page is restored for each primary or alternate PDF, including Lesson 0 and later units. Repeat notifications on a page do not cause repeated writes. Multiple reading tabs merge recorded visits; malformed saved data is preserved instead of overwritten. Storage failures are reported as session-only, and a browser that rejects even the localStorage getter no longer causes the reading module to crash the whole application.

## Verification performed

- 127 Node tests pass: complete existing grading/workflow/reader suite plus all-chapter tool visibility, absence of Quick Check, all thirteen PDF-state mappings, resume/visited percentages, corrupt and full storage, cross-tab merge, protected existing study state, denied-storage startup and source-reference bounds.
- Two Python launcher tests pass.
- Real HTTP verification loads and byte-compares 212 runtime assets, including all 13 complete PDFs and the new notes module, from localhost:8341.
- Numerical/dimensional checks cover the Lesson 0 lake budget, Chapter 6 model Reynolds/force example and pump dimensions, Chapter 8 φ-index example, groundwater conductivity example and Darcy/radial-flow dimensions.
- Original bank.js, question-bank.json, core.js and all original lecture files are compared byte-for-byte with the pre-edit backup before packaging. No grading data is reset or rewritten by the reading additions.

## Browser tests and screenshots still pending

The connected browser tool's saved permission blocks access to http://localhost:8341. This restriction has not been bypassed through another browser surface, CDP or an indirect browser command. User confirmation that the prior additions were visible is useful feedback, but is not represented as our own live browser acceptance. Desktop/iPad/mobile visual layout, real fullscreen/clipboard integration and screenshots still need the local-origin permission to be enabled. No fabricated UI screenshots are supplied.

The local HTTP server serves the new version. Refresh an already-open tab fully (Ctrl+F5); the link /?edition=all-reading#library also forces a fresh document navigation without changing the storage origin. Inspect all three headings in primary and alternate readers before approving a future GitHub deployment.

Backup: CE341_Backup_Before_All_Chapter_Notes_2026-12-13.zip.
Delivery: CE341_Study_Tutor_All_Chapters_Reading.zip.

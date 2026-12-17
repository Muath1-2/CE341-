# AI Tools, Verification and Student Contribution
CE341 Study Tutor · Student: Muath Hamad · Updated 17 December 2026

## Tools and content provenance
OpenAI Codex assisted maintenance of the existing website, lecture review, question drafting and revision, reading notes, documentation and QA. PDF.js text extraction/rendering, Node.js tests, native canvas and Python utilities supported review and verification. These supporting programs are not additional generative AI systems. The website does not invoke a live AI service or require a paid API key.

The bank now contains 150 questions across all eleven lecture units: 50 retained exactly, plus 100 new lecture-based questions. There are 72 multiple-choice and 78 numerical items. All 100 new additions have AI-drafted provenance; with 30 earlier retained drafts, 130 items have newAIDraft=true. The other 20 are retained bank items; that classification is not proof of human authorship. Full provenance, keys, hints, explanations, tolerances and original-PDF page references appear in QUESTION_BANK.md and question-bank.json. The student UI omits AI labels as requested.

## Review and numerical verification
The supplied original PDFs, their extracted text and rendered equation/diagram slides were used as the content basis. Groundwater A/B are mostly image-based, so their page images were inspected. New questions cover meaningful beginning, middle and final sections of each chapter. Chapter 1–5 extensions supplement the retained questions; the six newly active topics cover their own lecture material. Exact source mappings and coverage limits are in CHAPTER_COVERAGE.md.

All 52 new numerical answers were independently recomputed in formula-specific JavaScript checks against the Python-authored keys. All 78 numerical questions pass correctness, wrong-answer, empty-input, tolerance-boundary and advertised rounding tests. The multiple-choice items were reviewed against their cited concepts for one defensible answer; the automated checks also enforce unique options, valid indices and unique prompts. Such language/source review is AI-assisted, not independent human approval. New problems are concise adaptations, not lengthy copied examples.

The complete automated suite passes 292 Node tests, including all eleven topics in Guided Practice and Quiz Mode, hints/correction, assessment answer withholding, incomplete submissions, scoring, latest-attempt dashboards, saved-history preservation, ten-question selection, type balance, changing membership, legacy-draft preservation and reload. The two Python launcher tests also passed for the final update. Original lecture hashes and the exact retention of all 50 existing question objects are checked against the pre-edit backup. No original PDF content is changed.

Source cautions are handled explicitly. The runoff W-index questions specify their duration convention because page 16 wording and page 20 worked averaging differ. Groundwater questions distinguish confined and unconfined relations despite reused source headings; natural logarithms, common datums and saturated thickness are stated. The conflicting radius/diameter label in the pumping-well diagram is not used for a keyed numerical input. Source storage units and dimensional-rank definitions are stated consistently rather than repeating misleading captions.

## Student contribution recorded in the project conversation
Muath Hamad supplied instructor lecture files, set the required scope, reviewed the UI, chose retained/removed features, requested latest-attempt scoring, reported successful website opening and approved publication. He requested the additional 100 questions and activation of every chapter, and confirmed the final total of 150. These are recorded requirements, design decisions and user observations. Implementation, AI-assisted content review and automated checks are distinguished from personal student coding or manual engineering calculations.

Any additional personal coding, independent calculations or presentation work should be described by the student only if actually performed. The conversation does not establish independent recalculation or instructor sign-off of all answers.

## Limits and final sign-off
All 150 questions remain subject to independent human/instructor review. The separately named CE341_Project-1_Handout.pdf was unavailable, so exact compliance with that handout is not certified. A completed 5–7 minute presentation and physical-device acceptance are not implied by automated tests. Saved progress depends on the browser profile and site origin. Completed historical quizzes retain their original scores; their stored answers are not silently regraded. Old untagged practice histories use the documented boundary heuristic; new rounds have explicit IDs.

Student review/confirmation: ____________________  Date: ____________________
Independent reviewer, if applicable: ____________________  Date: ____________________

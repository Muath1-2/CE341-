# AI Tools, Verification and Student Contribution
CE341 Study Tutor · Student: Muath Hamad · Updated 17 December 2026

## Tools and content provenance
OpenAI Codex assisted maintenance of the existing website, lecture review, question drafting and revision, reading notes, documentation and QA. PDF.js text extraction/rendering, Node.js tests, native canvas and Python utilities supported review and verification. These supporting programs are not additional generative AI systems. The website does not invoke a live AI service or require a paid API key.

The bank now contains 150 questions across all eleven lecture units: 50 retained exactly, plus 100 new lecture-based questions. There are 72 multiple-choice and 78 numerical items. All 100 new additions have AI-drafted provenance; with 30 earlier retained drafts, 130 items have newAIDraft=true. The other 20 are retained bank items; that classification is not proof of human authorship. Full provenance, keys, hints, explanations, tolerances and original-PDF page references appear in QUESTION_BANK.md and question-bank.json. The student UI omits AI labels as requested.

## Review and numerical verification
The supplied original PDFs, their extracted text and rendered equation/diagram slides were used as the content basis. Groundwater A/B are mostly image-based, so their page images were inspected. New questions cover meaningful beginning, middle and final sections of each chapter. Chapter 1–5 extensions supplement the retained questions; the six newly active topics cover their own lecture material. Exact source mappings and coverage limits are in CHAPTER_COVERAGE.md.

All 52 new numerical answers were separately recomputed in formula-specific JavaScript checks against the Python-authored keys. All 78 numerical questions pass correctness, wrong-answer, empty-input, tolerance-boundary and advertised rounding tests. The multiple-choice items were reviewed against their cited concepts for one defensible answer; the automated checks also enforce unique options, valid indices and unique prompts. Such language/source review is AI-assisted, not independent human approval. New problems are concise adaptations, not lengthy copied examples.

The complete automated suite passes 318 Node tests, including all eleven topics in Guided Practice and Quiz Mode, hints/correction, assessment answer withholding, incomplete submissions, scoring, latest-attempt dashboards, saved-history preservation, ten-question selection, type balance, changing membership, legacy-draft preservation and reload. All ten Python tests passed: eight real account/HTTP/database checks and two launcher checks. Original lecture hashes and the exact retention of all 50 existing question objects are checked against the pre-edit backup. No original PDF content is changed.

Source cautions are handled explicitly. The runoff W-index questions specify their duration convention because page 16 wording and page 20 worked averaging differ. Groundwater questions distinguish confined and unconfined relations despite reused source headings; natural logarithms, common datums and saturated thickness are stated. The conflicting radius/diameter label in the pumping-well diagram is not used for a keyed numerical input. Source storage units and dimensional-rank definitions are stated consistently rather than repeating misleading captions.

## Student contribution recorded in the project conversation

The final quiz behavior was also requested by the student: 10 varied questions per new attempt, with changing selection and preserved progress. Existing saved attempts are retained at their original lengths and are not regraded.

Muath Hamad supplied instructor lecture files, set the required scope, reviewed the UI, chose retained/removed features, requested latest-attempt scoring, reported successful website opening and approved publication. He requested the additional 100 questions and activation of every chapter, and confirmed the final total of 150. These are recorded requirements, design decisions and user observations. Implementation, AI-assisted content review and automated checks are distinguished from personal student coding or manual engineering calculations.

Any additional personal coding, independent calculations or presentation work should be described by the student only if actually performed. The conversation does not establish independent recalculation or instructor sign-off of all answers.

## Limits and final sign-off

The standalone HTML passed automated VM checks for practice, a 10-question quiz, persistence reload and all 13 embedded PDF documents. That is not a live-browser visual test. Full visual account acceptance was not completed: an earlier browser-control attempt timed out, and the later native-browser attempt was interrupted by user input. No student answers or account credentials were submitted for testing in that browser.

All 150 questions remain subject to independent human/instructor review. The separately named CE341_Project-1_Handout.pdf was unavailable, so exact compliance with that handout is not certified. A completed 5–7 minute presentation and physical-device acceptance are not implied by automated tests. Saved progress depends on the browser profile and site origin. Completed historical quizzes retain their original scores; their stored answers are not silently regraded. Old untagged practice histories use the documented boundary heuristic; new rounds have explicit IDs.

Student review/confirmation: ____________________  Date: ____________________
Independent reviewer, if applicable: ____________________  Date: ____________________

## Account implementation and security limits
The local edition adds account creation, sign-in/out, per-account progress and a device cache. Python/SQLite checks verified user isolation, salted PBKDF2-HMAC-SHA256 password hashes (600,000 iterations), random hashed cookie sessions, logout invalidation, expiry, throttling, origin/Host checks, private-file denial and revision conflict rejection. JavaScript tests checked account switching with real application practice/quiz/reading flows, explicit guest-copy consent, stable restore, failed-sync retention and conflict recovery. No plaintext passwords or live test-account databases are shipped.

The server binds only to loopback. Its HTTP session cookie is HttpOnly and SameSite=Strict; Secure is not asserted on this HTTP-only local edition. Files and questions remain public educational material. This is not an anti-cheating system or a claim of protection against a device administrator. Account data stays in the local server's .private directory and must not be uploaded. Copies preserved during conflict recovery remain in that account's browser cache. No email verification, password-reset service, independent penetration test or hosted authentication acceptance has been performed.

The GitHub Pages edition now uses Supabase Auth and a per-user progress table. The single-file HTML remains a guest edition; Python provides separate local accounts. No privileged secret/service-role key is present in the frontend. The owner ran SETUP_SUPABASE.sql, reported its anonymous permissions as false, configured the public redirect URL and explicitly selected immediate demo registration without email ownership verification.

Security references: [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), and [GitHub Pages hosting model](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

## Hosted-account verification
The official @supabase/supabase-js 2.120.1 browser bundle was obtained from npm and verified against its tarball SHA-512 integrity. Its pristine source, MIT license, exact dependency fingerprint and a derived ESM wrapper are included locally. No runtime CDN download is required. The instant-registration flow uses the SDK's supported implicit/password-session mode with URL-session detection disabled; PKCE is retained only for a configured email-confirmation flow.

There are 15 passing real HTTPS checks against the configured project: health, anonymous denial, two QA account identities, separate snapshots, practice/two-outcome feedback and a ten-question 8/10 quiz, saved reading page 12, explicit cross-user filtering denial, cross-owner insert denial, stale-revision rejection, stale-tab account mismatch rejection, sign-out and subsequent sign-in restore. Test snapshots were restored to their initial values. Two named CE341 QA accounts remain for audit; their generated credentials are kept only in .private and are excluded from release artifacts. No confirmation messages were sent because the owner chose immediate registration. Supabase Auth verifies session/user IDs; this is not proof of email ownership.

Separately, 22 checks executed the setup SQL in an isolated PGlite PostgreSQL engine with a simulated auth.uid context. They verified enabled/forced RLS, anonymous denial, per-user visibility, insert/update ownership, rejection of reassignment and stale revisions, invalid data rejection and idempotent setup without losing existing rows. This is distinguished from the real deployed HTTP checks above.

Online sessions use the official SDK's browser storage/refresh mechanism, not HttpOnly cookies. Supabase access JWTs can remain valid until expiry after sign-out; the SDK clears the current session and revokes its refresh capability. The local Python edition uses server-invalidated opaque HttpOnly cookies. CSP restricts executable sources and outbound connections, disables object embedding/base-URL changes, permits PDF worker/WASM rendering, and authorizes the standalone bootstrap by its exact SHA-256 hash. Inline styling remains permitted to preserve the existing reader. Full browser/physical-device visual acceptance and independent penetration testing are not claimed.

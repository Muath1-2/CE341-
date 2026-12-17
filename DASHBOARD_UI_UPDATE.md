> Historical change/verification record. The current 150-question, eleven-topic edition is documented in README.md and COMPLIANCE_AND_QA.md; earlier counts and removed controls below describe their original review dates.

# Dashboard quiz cards and backup-control cleanup

The saved-quiz dashboard now shows one result card per existing submitted quiz, newest first. Each card contains the chapter/topic name, large percentage, correct/total and incorrect counts, local date/time, progress bar and the existing Review results button. Scores below 50% use red, 50% through below 80% amber, and 80% or higher green. Text labels and an accessible progress-bar value accompany the colors. Historical six-question quizzes keep their original denominator. Styling is scoped to quiz history; the navy/teal design elsewhere is unchanged.

The visible Export progress backup and Restore backup controls and their handlers are removed. Automatic localStorage loading/saving, its ce341_progress_v2 key and data schema, historical results, dashboard calculations and recommendations remain. Storage error messages no longer refer to removed controls. Corrupt saved data remains protected from silent overwrite.

Verification: all 113 automated tests pass. New workflow tests submit 0%, 40%, 50%, 70%, 80% and 100% quizzes, check color bands, counts, timestamps, bar values and result review, then reload the application and verify identical stored progress, history cards, topic statistics and recommendation. Checked practice answers also restore after reload without the removed controls. Existing tests cover historical quiz sizes, unfinished drafts and corrupt-storage protection. These use a simulated DOM and retained localStorage fixture; actual browser process termination/restart and visual acceptance are not claimed. Existing original PDF hashes and bank-content integrity checks pass.

Questions, answers, bank metadata, PDFs and reader functionality were not modified. Backup before editing: CE341_Backup_Before_Quiz_Result_Cards.zip. Updated delivery: CE341_Study_Tutor_Quiz_Result_Cards.zip. Earlier ZIPs remain unchanged.

# Chapter 0 and 8 display quality — 2026-11-04

Only the existing high-quality reader policy for Chapters 0 and 8 changed. Supersampling increases from a target of 3 to 4 bitmap pixels per CSS pixel. Allocation is bounded to 24 million pixels and 8192 pixels on either canvas side. High-quality canvas image interpolation is requested. Nearby-page preloading for these chapters is reduced to 160px to limit memory use; offscreen bitmaps are still released. Other chapters retain their previous sampling policy. No original PDF, question, design, footer or progress data changed.

All 51 pages in these two chapters rendered offline at 1200 CSS pixels wide using the application scale function and PDF.js/native canvas. Representative source pages and final rendered pages were inspected. The 111 automated tests pass, including memory bounds, offscreen release and unchanged normal-quality chapter behavior. This is not a live browser performance or visual acceptance test. Existing font warnings occur in the offline renderer.

Source limitations remain: some diagrams and scanned equation blocks are already soft or low-resolution inside the original PDFs. For example, Chapter 0 page 26 contains a 475×593 raster image, and Chapter 8 page 8 includes visibly blurred scanned equations. Increasing rendering resolution preserves vector text and avoids additional display undersampling, but cannot recover details missing from those embedded images. No generated reconstruction, replacement formula, sharpening filter or rewritten slide was substituted. Fully removing source blur requires a better original PDF or presentation.

Backup: CE341_Backup_Before_Chapter_0_8_Quality.zip. Delivery: CE341_Study_Tutor_Chapter_0_8_Quality.zip. Earlier delivery ZIPs remain unchanged.

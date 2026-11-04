> Latest refinement: question wording and hints were improved, and student-facing AI labels/update banner were removed. Original source pages and section coverage are unchanged. Latest QA corrects rounding tolerance and separates the jump-depth and jump-loss tasks. The GVF questions no longer require an unseen figure.

# Chapter-by-chapter coverage and review report — 50-question edition

## Method and counts

The actual canonical PDFs materials/chapter-1.pdf through chapter-5.pdf were read before adding questions: text was freshly extracted from all 146 pages, and rendered graphics were inspected where equations, worked solutions and profile diagrams were not available as reliable text. This was AI-assisted source review, not independent human verification. Original PDF files were not altered.

Exactly 10 questions per chapter: 30 retained (with wording refinements) and 20 newly added. There are 24 multiple-choice/conceptual items and 26 numerical items. Thirty items carry newAIDraft=true: the 10 previously flagged extensions plus all 20 additions. No questions from other chapters are active.

Coverage follows major lecture sections rather than equal spacing. A question may cite both its governing-equation page and a later application. The ranges in the summary identify the sections reviewed/represented; the per-question table records the precise pages supporting each item. Covers, closing slides, repeated algebra and minor variants do not each receive separate questions.

## Chapter 1 — Introduction to Open Channel Flow

Original source: materials/chapter-1.pdf (33 pages). Ten questions: 5 conceptual/multiple-choice and 5 numerical.

| Lecture section | PDF range | Questions |
| --- | --- | --- |
| Beginning: definitions, flow classification and prismatic geometry | 2–9 | open-1, open-4, open-6 |
| Middle: velocity corrections, pressure and continuity | 11–20 | open-2, open-3, open-5, open-7, open-8 |
| Final: energy with losses; momentum and baffle-block application | 21–32 | open-9, open-10 |

New questions 7–8 fill the velocity/pressure gap. Questions 9–10 use the energy-loss and final momentum applications. Open-10 adapts Example 1.10, rather than assuming that pressure forces cancel.

| Exact question ID | Original PDF pages | Assessment focus |
| --- | --- | --- |
| open-1-r2 | 2 | In the lecture definition of open-channel flow, which feature distinguishes it from a pipe flowing full under pressure? |
| open-2-r2 | 20 | A steady, incompressible stream passes two sections with no lateral inflow or withdrawal. Which continuity condition must hold? |
| open-3-r2 | 20 | For A = 3 m² and mean V = 2 m/s, calculate discharge Q. |
| open-4-r2 | 7 | Which statement defines steady flow at a fixed channel section, rather than uniform flow along a reach? |
| open-5-r2 | 20 | A steady incompressible flow has b₁ = 4 m, y₁ = 0.75 m and V₁ = 2 m/s. At a second rectangular section b₂ = 2 m and y₂ = 0.5 m. With no lateral flow, calculate V₂. |
| open-6-r2 | 4 | A channel has constant cross-sectional shape, size and bottom slope along its length. A downstream control creates a backwater profile. Which term describes the channel geometry? |
| open-7-r3 | 14, 15, 16 | Interpret energy and momentum correction coefficients |
| open-8-r3 | 17, 18, 19 | Apply the normal-depth pressure relation |
| open-9-r3 | 21, 25, 26 | Apply total-energy conservation with head loss |
| open-10-r3 | 27, 28, 31, 32 | Separate hydrostatic forces, momentum flux and block drag |

## Chapter 2 — Specific Energy and Critical Flow

Original source: materials/chapter-2.pdf (33 pages). Ten questions: 3 conceptual/multiple-choice and 7 numerical.

| Lecture section | PDF range | Questions |
| --- | --- | --- |
| Beginning: energy head, alternate depths, Froude and specific-energy calculations | 2–11 | energy-1, energy-2, energy-3, energy-5, energy-6 |
| Middle: rectangular, triangular and trapezoidal critical-flow calculations | 13–20 | energy-4, energy-7, energy-8 |
| Final: limiting hump height and the worked subcritical hump transition | 21–31 | energy-9, energy-10 |

Energy-7 reuses the short discharge calculation from Example 4 on page 19. Energy-8 tests the triangular Ec/yc = 1.25 relation. Energy-9 covers the choking threshold, while energy-10 solves the subcritical crest-depth root in the final worked hump example.

| Exact question ID | Original PDF pages | Assessment focus |
| --- | --- | --- |
| energy-1-r2 | 3 | With a small bed slope and α = 1, specific energy relative to the bed is: |
| energy-2-r2 | 3 | For V = 4 m/s and g = 9.81 m/s², calculate velocity head. |
| energy-3-r2 | 4, 7 | Critical flow, under the conventional small-slope α = 1 definition, has: |
| energy-4-r2 | 13 | For rectangular flow with unit discharge q = 2 m²/s and g = 9.81 m/s², find critical depth. |
| energy-5-r2 | 3 | A rectangular channel carries Q = 4.8 m³/s at b = 2 m and y = 1.2 m. For α = 1, g = 9.81 m/s² and small bed slope, calculate the specific energy relative to the bed. |
| energy-6-r2 | 4, 11 | At a fixed discharge, two positive depths are obtained from the same specific-energy curve. Which property defines these alternate depths, rather than hydraulic-jump sequent depths? |
| energy-7-r3 | 16, 17, 19 | Apply the general critical-flow condition to a trapezoid |
| energy-8-r3 | 14, 18, 20 | Distinguish triangular and rectangular critical specific energies |
| energy-9-r3 | 21, 24, 25, 26 | Use minimum specific energy to calculate choking threshold |
| energy-10-r3 | 29, 30, 31 | Solve the energy relation for the physically appropriate crest depth |

## Chapter 3 — Uniform Flow

Original source: materials/chapter-3.pdf (35 pages). Ten questions: 3 conceptual/multiple-choice and 7 numerical.

| Lecture section | PDF range | Questions |
| --- | --- | --- |
| Beginning: uniform slopes, hydraulic radius and resistance equations | 4–10 | uniform-1, uniform-2, uniform-3, uniform-7 |
| Middle: Horton composite roughness, Manning computations and geometry | 12–23 | uniform-4, uniform-5, uniform-8 |
| Final: efficient rectangle and constrained/unconstrained trapezoid analysis | 25–34 | uniform-6, uniform-9, uniform-10 |

Uniform-7 adds Chezy; uniform-8 adds Horton’s method. Uniform-9 applies the best-rectangle derivation. Uniform-10 uses efficient trapezoid geometry while retaining a prescribed side slope, matching the distinction made in final Examples 3.14 and 3.16.

| Exact question ID | Original PDF pages | Assessment focus |
| --- | --- | --- |
| uniform-1-r2 | 4 | In steady uniform flow in a prismatic channel: |
| uniform-2-r2 | 7 | For flow area A = 6 m² and wetted perimeter P = 7 m, calculate hydraulic radius. |
| uniform-3-r2 | 9, 14 | Which is Manning’s mean-velocity equation in SI units? |
| uniform-4-r2 | 9, 14 | For A = 6 m², R = 1 m, n = 0.020 s/m^(1/3) and S₀ = 0.0016, find uniform-flow discharge (SI). |
| uniform-5-r2 | 7, 9, 14 | A rectangular channel has b = 3 m, y = 1 m, n = 0.015 s/m^(1/3) and uniform-flow slope S₀ = 0.001. Calculate Q using the SI Manning formula. |
| uniform-6-r2 | 25 | For fixed flow area, roughness and slope, which geometric quantity must be minimized to obtain the hydraulically efficient section with maximum conveyance? |
| uniform-7-r3 | 7, 8, 10 | Use the Chezy resistance law with consistent units |
| uniform-8-r3 | 12, 13 | Compute equivalent roughness under the stated velocity assumption |
| uniform-9-r3 | 25, 26, 27 | Determine best-section proportions from fixed area |
| uniform-10-r3 | 28, 29, 32, 33, 34 | Apply efficient geometry while respecting a prescribed side slope |

## Chapter 4 — Gradually Varied Flow

Original source: materials/chapter-4.pdf (26 pages). Ten questions: 8 conceptual/multiple-choice and 2 numerical.

| Lecture section | PDF range | Questions |
| --- | --- | --- |
| Beginning: GVF assumptions, energy slope and differential equation | 2–8 | gvf-1, gvf-2, gvf-3, gvf-4, gvf-6 |
| Middle: profile regions, near-critical validity and worked Example 4.1 | 9–19 | gvf-5, gvf-7, gvf-8 |
| Final: composite profiles and slope-change/jump interpretation | 20–25 | gvf-9, gvf-10 |

GVF-7 uses the reference depths in Example 4.1. GVF-8 tests the explicit warning about the near-critical endpoint on page 14. GVF-9 and GVF-10 interpret separately labelled diagrams (f) and (e) on the final analysis page 25.

| Exact question ID | Original PDF pages | Assessment focus |
| --- | --- | --- |
| gvf-1-r2 | 2 | Gradually varied flow is characterized by: |
| gvf-2-r2 | 3 | The GVF analysis excludes regions of high water-surface curvature. Which pressure-distribution assumption does this exclusion support? |
| gvf-3-r2 | 2, 3 | In GVF, the slope used in Manning’s resistance equation is: |
| gvf-4-r2 | 4, 5, 6 | With downstream x, S₀ = 0.002, Sf = 0.001 and Fr = 0.5, find dy/dx using small-slope GVF theory (α = 1). Give your answer to at least 3 significant figures. |
| gvf-5-r2 | 9, 10 | A mild-slope channel has normal depth yn > yc. At y > yn, the profile is: |
| gvf-6-r2 | 4, 5, 6, 13 | For S₀ = 0.001, Sf = 0.003, Fr = 2 and downstream x, calculate dy/dx (small slope, α = 1). Give your answer to at least 3 significant figures. |
| gvf-7-r3 | 9, 15, 18, 19 | Classify a mild-slope profile using calculated reference depths |
| gvf-8-r3 | 3, 6, 14 | Recognize the validity limit of the differential equation |
| gvf-9-r3 | 14, 15, 24, 25 | Interpret a mild-to-steep transition rather than treating the reach as uniform |
| gvf-10-r3 | 20, 21, 22, 25 | Distinguish profile branches, boundary conditions and hydraulic-jump location |

## Chapter 5 — Rapidly Varied Flow / Hydraulic Jump

Original source: materials/chapter-5.pdf (19 pages). Ten questions: 5 conceptual/multiple-choice and 5 numerical.

| Lecture section | PDF range | Questions |
| --- | --- | --- |
| Beginning: jump formation, momentum, sequent depths and energy loss | 2–8 | jump-1, jump-2, jump-3, jump-4, jump-5, jump-6 |
| Middle: Froude classification, empirical length and jump height | 9–13 | jump-7, jump-8 |
| Final: worked applications, downstream flow checks and energy-loss fraction | 14–18 | jump-9, jump-10 |

The core momentum/energy mathematics is concentrated by the lecture itself in pages 4–8. The additions extend assessment to classification, empirical characteristics and the final worked calculations. Jump-9 uses the downstream V2/Fr2 check shown on page 17; jump-10 converts head loss into a percentage. Neither relies on the inconsistent discharge-unit caption on page 18.

| Exact question ID | Original PDF pages | Assessment focus |
| --- | --- | --- |
| jump-1-r2 | 2, 3 | A hydraulic jump typically changes flow from: |
| jump-2-r2 | 5 | Why is boundary friction often neglected in a simplified short hydraulic-jump control volume? |
| jump-3-r2 | 6 | For a rectangular channel, unit discharge q is: |
| jump-4-r2 | 6, 7 | In an ideal horizontal rectangular jump, y₁ = 0.5 m and Fr₁ = 3. Find sequent depth y₂ (β₁ = β₂ = 1). |
| jump-5-r2 | 6, 7, 8 | For an ideal horizontal rectangular hydraulic jump, the sequent depths are y₁ = 0.500 m and y₂ = 1.886 m. With α = β = 1, calculate the energy loss ΔE. |
| jump-6-r2 | 4, 5, 6, 8 | For a short jump in a horizontal rectangular channel, take β₁ = β₂ = 1 and neglect boundary friction. Which function is equated to calculate the sequent depths despite energy dissipation? |
| jump-7-r3 | 9, 10, 11, 13 | Use upstream Froude number to classify the jump |
| jump-8-r3 | 12, 13 | Distinguish jump height from estimated jump length |
| jump-9-r3 | 6, 7, 14, 15, 17 | Combine continuity and the rectangular Froude relation |
| jump-10-r3 | 8, 13, 14, 17 | Convert calculated head loss into an energy-dissipation percentage |

## Duplicate and answer-key review

No duplicate IDs, normalized prompts or identical numerical input/model signatures were found. Every multiple-choice item has four distinct options and a single indexed key. The 24 multiple-choice keys and distractors were inspected against the lecture definitions/diagrams for a single defensible answer. Automated structure tests do not substitute for semantic human review.

One near-wording pair was flagged by token similarity: gvf-4-r2 and gvf-6-r2. These are deliberately retained contrasting regimes, not repeated data: the first has subcritical Fr = 0.5 and S0 > Sf; the second has supercritical Fr = 2 and S0 < Sf. They test the different numerator/denominator signs in the GVF equation. Their numerical conditions and calculations differ.

Every numerical key was independently recomputed in formula-specific tests. Additional physical checks cover trapezoidal criticality, the subcritical hump root and its energy residual, Horton roughness bounds, efficient-section R = y/2, baffle-block momentum balance and dissipation fractions. The hump root was checked using a Newton iteration independently of the bisection used to set the key.

## Questions and references still requiring independent human verification

All 50 questions still require independent human/instructor sign-off; none is labelled as manually approved. The following is the complete list, grouped without omitting retained questions:

- open-1-r2, open-2-r2, open-3-r2, open-4-r2, open-5-r2, open-6-r2, open-7-r3, open-8-r3, open-9-r3, open-10-r3

- energy-1-r2, energy-2-r2, energy-3-r2, energy-4-r2, energy-5-r2, energy-6-r2, energy-7-r3, energy-8-r3, energy-9-r3, energy-10-r3

- uniform-1-r2, uniform-2-r2, uniform-3-r2, uniform-4-r2, uniform-5-r2, uniform-6-r2, uniform-7-r3, uniform-8-r3, uniform-9-r3, uniform-10-r3

- gvf-1-r2, gvf-2-r2, gvf-3-r2, gvf-4-r2, gvf-5-r2, gvf-6-r2, gvf-7-r3, gvf-8-r3, gvf-9-r3, gvf-10-r3

- jump-1-r2, jump-2-r2, jump-3-r2, jump-4-r2, jump-5-r2, jump-6-r2, jump-7-r3, jump-8-r3, jump-9-r3, jump-10-r3

### Particular source/interpretation checks

| Question/reference | What to confirm during human review | Current treatment |
| --- | --- | --- |
| open-8-r3; Chapter 1 pp. 18–19 | Depth is normal to the inclined free surface, not vertical depth. | Uses p = ρgy cosθ, explicitly states the depth convention. |
| open-10-r3; Chapter 1 pp. 31–32 | Block force direction and force per unit width in Example 1.10. | Pressure and momentum terms are separately balanced; answer is downstream drag on the block in kN/m. |
| energy-7-r3 and energy-8-r3; Chapter 2 pp. 14, 16–20 | Nonrectangular A/T and geometry-specific critical-energy factors. | α = 1 and small slope stated; trapezoidal and triangular formulas independently checked. |
| energy-9-r3 and energy-10-r3; Chapter 2 pp. 24–31 | Hump-height limit and selection of the subcritical root. | Preserves the upstream-energy assumption; calculated root satisfies the equation and agrees with the rounded 1.481 m lecture solution. |
| uniform-8-r3; Chapter 3 pp. 12–13 | Horton’s equal-partial-velocity assumption. | The method is named and its assumption is explicit; not substituted for every composite roughness model. |
| uniform-10-r3; Chapter 3 pp. 28–34 | Prescribed m versus freely optimizable m in final examples. | Uses fixed m = 1.5; does not silently replace it with 1/√3. |
| gvf-9-r3 and gvf-10-r3; Chapter 4 p. 25, figures (f) and (e) | Diagram labels, critical transition and alternative jump locations. | Rendered diagrams were inspected; the questions cite the figure letters and do not assume every jump lies at the slope break. |
| jump-8-r3; Chapter 5 pp. 12–13 | Applicability of the empirical Lj = 6.9(y2 − y1) estimate. | Explicitly described as the lecture’s empirical estimate, not an exact conservation law. |
| jump-9-r3 and jump-10-r3; Chapter 5 pp. 14–17 | Downstream checks and energy-loss ratio in worked applications. | Short SI applications of the lecture equations; no long verbatim example copied. |

### Source inconsistencies not used as authoritative keys

- Chapter 2 page 2 contains inconsistent energy-per-mass wording alongside the head definition. Questions use the explicit energy-head equations on page 3 and report head in metres.

- Chapter 3 page 8’s sentence about nondimensionalizing Chezy C is dimensionally problematic if read as division by g. The question uses the displayed correct C units m^(1/2)/s and V = C√(RS0); no key depends on that sentence.

- Chapter 5 page 18 labels a discharge Q with ft²/min, inconsistent with ordinary volumetric-discharge units. Its caption is not used as the source of any numeric input or keyed answer. Human clarification of the original slide is still needed.

- Page positions are PDF pages starting at 1. Printed example labels (such as Chapter 5’s Example 6.1) and textbook-page images (such as Chapter 4 page 19’s inset Page 152) are not used as PDF page numbers.

## Coverage limits

This is representative assessment of every major beginning/middle/final block, not a claim that every derivation and special case has a standalone item. In particular, the circular critical-depth implicit solution, every GVF profile family, the full normal-depth lookup table, and every empirical jump-category boundary are not individually examined. The complete lecture PDFs remain available for those details.

There are no known unresolved numerical key failures after the automated checks. Independent human verification, browser visual acceptance and exact comparison to the still-unavailable project handout remain outstanding.
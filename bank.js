export const chapters = [{"id": "intro", "number": 0, "name": "Water Resources & Hydrology — Course Introduction", "desc": "Water cycle, engineering scope and sustainability", "pages": 31, "label": "0", "file": "materials/chapter-0.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "open", "number": 1, "name": "Introduction to Open Channel Flow", "desc": "Free surfaces, continuity and flow classification", "pages": 33, "label": "1", "file": "materials/chapter-1.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "energy", "number": 2, "name": "Specific Energy & Critical Flow", "desc": "Energy head, alternate depths and critical conditions", "pages": 33, "label": "2", "file": "materials/chapter-2.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "uniform", "number": 3, "name": "Uniform Flow", "desc": "Hydraulic radius, Manning equation and efficient sections", "pages": 35, "label": "3", "file": "materials/chapter-3.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "gvf", "number": 4, "name": "Gradually Varied Flow", "desc": "Water-surface profiles and the dynamic equation", "pages": 26, "label": "4", "file": "materials/chapter-4.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "jump", "number": 5, "name": "Rapidly Varied Flow — Hydraulic Jump", "desc": "Momentum, sequent depths and energy dissipation", "pages": 19, "label": "5", "file": "materials/chapter-5.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "dimension", "number": 6, "name": "Dimensional Analysis & Similarity", "desc": "Dimensions, dimensionless groups and model scaling", "pages": 42, "label": "6", "file": "materials/chapter-6.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "rainfall", "number": 7, "name": "Surface Water Hydrology — Rainfall", "desc": "Rainfall measurements, hyetographs and areal precipitation", "pages": 56, "label": "7", "file": "materials/chapter-7.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "runoff", "number": 8, "name": "Abstractions & Runoff", "desc": "Evaporation, infiltration and rainfall excess", "pages": 20, "label": "8", "file": "materials/chapter-8.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "groundA", "number": 9, "name": "Groundwater — Part A", "desc": "Aquifers, water table and piezometric head", "pages": 33, "label": "9", "file": "materials/chapter-9.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}, {"id": "groundB", "number": 10, "name": "Groundwater — Part B (9-b)", "desc": "Darcy equation, conductivity and transmissivity", "pages": 33, "label": "9B", "file": "materials/chapter-10.pdf", "source": "Taibah University · Civil Engineering · CE341 instructor lecture"}];
export const questions = [
  {
    "id": "open-1-r2",
    "topic": "open",
    "prompt": "In the lecture definition of open-channel flow, which feature distinguishes it from a pipe flowing full under pressure?",
    "type": "choice",
    "options": [
      "A free surface exposed to atmospheric pressure",
      "A hydraulic grade line above the pipe crown",
      "A completely filled cross-section with pressure varying along it",
      "A pressure surface that is everywhere below atmospheric pressure"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "hint": "Consider the liquid-air interface.",
    "explanation": "An open channel has a free surface. A full pressurized pipe has no free surface.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        2
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 2,
      "highlightPhrase": "Open Channel Flow"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "open-1",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "open-2-r2",
    "topic": "open",
    "prompt": "A steady, incompressible stream passes two sections with no lateral inflow or withdrawal. Which continuity condition must hold?",
    "type": "choice",
    "options": [
      "A₁ = A₂ even when the cross-section changes",
      "V₁ = V₂ even when the flow area changes",
      "Q₁/Q₂ = A₁/A₂ when the mean velocities differ",
      "Q₁ = Q₂"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "Apply conservation of mass.",
    "explanation": "Discharge is conserved: A₁V₁ = A₂V₂. Areas and velocities may differ.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        20
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 20,
      "highlightPhrase": "EQUATION OF CONTINUITY"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "open-2",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "open-3-r2",
    "topic": "open",
    "prompt": "For A = 3 m² and mean V = 2 m/s, calculate discharge Q.",
    "type": "numeric",
    "options": null,
    "answer": 6,
    "unit": "m³/s",
    "tolerance": 0.01,
    "hint": "Use Q = AV.",
    "explanation": "Q = AV = 3 × 2 = 6 m³/s. Area times velocity gives volume per time.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        20
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 20,
      "highlightPhrase": "EQUATION OF CONTINUITY"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "discharge",
      "A": 3,
      "V": 2
    },
    "legacyId": "open-3",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "open-4-r2",
    "topic": "open",
    "prompt": "Which statement defines steady flow at a fixed channel section, rather than uniform flow along a reach?",
    "type": "choice",
    "options": [
      "Velocity is uniform over the entire cross-section",
      "Flow properties at a fixed section do not change with time",
      "Flow properties do not change with distance at a particular instant",
      "Water depth is equal at every cross-section"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "Distinguish time variation from spatial variation.",
    "explanation": "Steady refers to time at a fixed section; uniform refers to variation with distance.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        7
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 7,
      "highlightPhrase": "Steady Flow"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "open-4",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "open-5-r2",
    "topic": "open",
    "prompt": "A steady incompressible flow has b₁ = 4 m, y₁ = 0.75 m and V₁ = 2 m/s. At a second rectangular section b₂ = 2 m and y₂ = 0.5 m. With no lateral flow, calculate V₂.",
    "type": "numeric",
    "options": null,
    "answer": 6,
    "unit": "m/s",
    "tolerance": 0.01,
    "hint": "First obtain upstream Q = b₁y₁V₁; then use V₂ = Q/(b₂y₂).",
    "explanation": "Q = b₁y₁V₁ = 4 × 0.75 × 2 = 6 m³/s. A₂ = 2 × 0.5 = 1 m². V₂ = Q/A₂ = 6 m/s.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        20
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 20,
      "highlightPhrase": "EQUATION OF CONTINUITY"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "velocityTransition",
      "b1": 4,
      "y1": 0.75,
      "V1": 2,
      "b2": 2,
      "y2": 0.5
    },
    "legacyId": "open-5",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "open-6-r2",
    "topic": "open",
    "prompt": "A channel has constant cross-sectional shape, size and bottom slope along its length. A downstream control creates a backwater profile. Which term describes the channel geometry?",
    "type": "choice",
    "options": [
      "Uniform, irrespective of the downstream control",
      "Steady, irrespective of time-varying inflow",
      "Non-prismatic because its water depth may vary",
      "Prismatic"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "Look at the geometry along the reach.",
    "explanation": "A prismatic channel has constant cross-sectional geometry and bed slope. This alone does not require uniform flow.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        4
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 4,
      "highlightPhrase": "Prismatic Channel"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "open-6",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "open-7-r3",
    "topic": "open",
    "prompt": "When velocity is perfectly uniform over a channel cross-section, what values should the kinetic-energy correction factor α and momentum correction factor β take?",
    "type": "choice",
    "options": [
      "α = 1 and β = 1",
      "α > 1 while β = 1",
      "α = 1 while β > 1",
      "α = 0 and β = 0"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "hint": "The correction factors account for departures from a uniform velocity distribution.",
    "explanation": "With uniform velocity v = V everywhere, α = ∫v³dA/(V³A) = 1 and β = ∫v²dA/(V²A) = 1. The factors correct kinetic-energy and momentum fluxes, respectively.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        14,
        15,
        16
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Velocity-distribution correction factors"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": null,
    "bankVersion": "r3",
    "learningObjective": "Interpret energy and momentum correction coefficients"
  },
  {
    "id": "open-8-r3",
    "topic": "open",
    "prompt": "In uniform flow down a channel inclined at θ = 30°, a point is y = 2.0 m below the free surface measured normal to that surface. For ρ = 1000 kg/m³ and g = 9.81 m/s², calculate gauge pressure in kPa.",
    "type": "numeric",
    "options": null,
    "answer": 16.99141842225069,
    "unit": "kPa",
    "tolerance": 0.02,
    "hint": "For depth measured normal to the inclined free surface, use p = ρgy cosθ. Convert Pa to kPa.",
    "explanation": "p = 1000 × 9.81 × 2 × cos30° = 16991.418 Pa. Divide by 1000: p = 16.991418 kPa. The specified depth is normal depth; the cosine factor must not be omitted.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        17,
        18,
        19
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 17,
      "highlightPhrase": "",
      "section": "Pressure distribution in inclined channels"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "inclinedPressure",
      "rho": 1000,
      "g": 9.81,
      "y": 2,
      "thetaDegrees": 30
    },
    "bankVersion": "r3",
    "learningObjective": "Apply the normal-depth pressure relation"
  },
  {
    "id": "open-9-r3",
    "topic": "open",
    "prompt": "At two steady open-channel sections with small bed slopes and α₁ = α₂ = 1, z₁ = 3.0 m, y₁ = 1.2 m, V₁ = 2 m/s, z₂ = 2.0 m and V₂ = 3 m/s. With head loss hL = 0.15 m and g = 9.81 m/s², find y₂. Both bed elevations use the same datum.",
    "type": "numeric",
    "options": null,
    "answer": 1.7951580020387357,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Use z₁ + y₁ + V₁²/(2g) = z₂ + y₂ + V₂²/(2g) + hL.",
    "explanation": "H₁ = 3 + 1.2 + 4/19.62 = 4.403874 m. H₂ = H₁ − 0.15 = 4.253874 m. Thus y₂ = 4.253874 − 2 − 9/19.62 = 1.795158 m. Head loss is subtracted from available downstream head.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        21,
        25,
        26
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 21,
      "highlightPhrase": "",
      "section": "Energy equation and worked energy-loss example"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "energyDepth",
      "z1": 3,
      "y1": 1.2,
      "V1": 2,
      "z2": 2,
      "V2": 3,
      "hL": 0.15,
      "g": 9.81
    },
    "bankVersion": "r3",
    "learningObjective": "Apply total-energy conservation with head loss"
  },
  {
    "id": "open-10-r3",
    "topic": "open",
    "prompt": "For the baffle-block momentum model on a horizontal apron, take unit discharge q = 2.0 m²/s, upstream depth y₁ = 0.30 m and downstream depth y₂ = 1.20 m. Neglect bed friction, use β₁ = β₂ = 1, ρ = 1000 kg/m³ and g = 9.81 m/s². Find the downstream drag force exerted by water on the block per metre width.",
    "type": "numeric",
    "options": null,
    "answer": 3.378250000000001,
    "unit": "kN/m",
    "tolerance": 0.01,
    "hint": "Per unit width, F₁ − F₂ − FD = ρq(V₂ − V₁), with F = ρgy²/2 and V = q/y.",
    "explanation": "V₁ = 2/0.30 = 6.666667 m/s; V₂ = 2/1.20 = 1.666667 m/s. F₁ − F₂ = (1000 × 9.81/2)(0.30² − 1.20²) = −6621.75 N/m. FD = −6621.75 − 1000 × 2 × (1.666667 − 6.666667) = 3378.25 N/m = 3.37825 kN/m, acting downstream on the block.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        27,
        28,
        31,
        32
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 27,
      "highlightPhrase": "",
      "section": "Momentum equation; Example 1.10 baffle-block drag"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "blockDrag",
      "rho": 1000,
      "g": 9.81,
      "q": 2,
      "y1": 0.3,
      "y2": 1.2
    },
    "bankVersion": "r3",
    "learningObjective": "Separate hydrostatic forces, momentum flux and block drag"
  },
  {
    "id": "energy-1-r2",
    "topic": "energy",
    "prompt": "With a small bed slope and α = 1, specific energy relative to the bed is:",
    "type": "choice",
    "options": [
      "E = y + V²/(2g)",
      "E = y/2 + V²/(2g)",
      "E = y + V²/g",
      "E = y + V/(2g)"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "hint": "Add depth head and velocity head.",
    "explanation": "For small bed slope and α = 1, E = y + V²/(2g), expressed in metres of head.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        3
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 3,
      "highlightPhrase": "specific energy"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "energy-1",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "energy-2-r2",
    "topic": "energy",
    "prompt": "For V = 4 m/s and g = 9.81 m/s², calculate velocity head.",
    "type": "numeric",
    "options": null,
    "answer": 0.8154943934760448,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Square velocity and divide by 2g.",
    "explanation": "V²/(2g) = 4²/(2 × 9.81) = 0.815494 m. This is a head, not a velocity.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        3
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 3,
      "highlightPhrase": "specific energy"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "velocityHead",
      "V": 4,
      "g": 9.81
    },
    "legacyId": "energy-2",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "energy-3-r2",
    "topic": "energy",
    "prompt": "Critical flow, under the conventional small-slope α = 1 definition, has:",
    "type": "choice",
    "options": [
      "Fr > 1, whenever specific energy is fixed",
      "Fr = 1 only when the channel bed slope is zero",
      "Fr = 1",
      "Fr < 1, at every minimum of bed elevation"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "hint": "Critical separates subcritical and supercritical flow.",
    "explanation": "Critical flow has Fr = 1 and minimum specific energy for a fixed discharge.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        4,
        7
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 7,
      "highlightPhrase": "Froude number"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "energy-3",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "energy-4-r2",
    "topic": "energy",
    "prompt": "For rectangular flow with unit discharge q = 2 m²/s and g = 9.81 m/s², find critical depth.",
    "type": "numeric",
    "options": null,
    "answer": 0.7415327354153678,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Use yc = (q²/g)^(1/3).",
    "explanation": "yc = (2²/9.81)^(1/3) = 0.741533 m, assuming α = 1 and small bed slope.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        13
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 13,
      "highlightPhrase": "critical depth"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "criticalDepth",
      "q": 2,
      "g": 9.81
    },
    "legacyId": "energy-4",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "energy-5-r2",
    "topic": "energy",
    "prompt": "A rectangular channel carries Q = 4.8 m³/s at b = 2 m and y = 1.2 m. For α = 1, g = 9.81 m/s² and small bed slope, calculate the specific energy relative to the bed.",
    "type": "numeric",
    "options": null,
    "answer": 1.4038735983690112,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Compute A = by and V = Q/A before E = y + V²/(2g).",
    "explanation": "A = by = 2.4 m². V = Q/A = 2 m/s. E = y + V²/(2g) = 1.2 + 4/19.62 = 1.403874 m.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        3
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 3,
      "highlightPhrase": "specific energy"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "energyFromQ",
      "Q": 4.8,
      "b": 2,
      "y": 1.2,
      "g": 9.81
    },
    "legacyId": "energy-5",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "energy-6-r2",
    "topic": "energy",
    "prompt": "At a fixed discharge, two positive depths are obtained from the same specific-energy curve. Which property defines these alternate depths, rather than hydraulic-jump sequent depths?",
    "type": "choice",
    "options": [
      "Momentum function, because no energy is dissipated between the two mathematical roots",
      "Hydraulic radius, because geometry and discharge are fixed",
      "Velocity head, because both roots convey the same discharge",
      "Specific energy"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "Use the two branches of the specific-energy curve.",
    "explanation": "Alternate depths share specific energy at a fixed discharge. Do not confuse them with the sequent depths of a hydraulic jump.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        4,
        11
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 4,
      "highlightPhrase": "alternate depths"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "energy-6",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "energy-7-r3",
    "topic": "energy",
    "prompt": "A trapezoidal channel has bed width b = 4.0 m and side slopes m = 1.5 H:1 V. Its critical depth is yc = 1.70 m. Assuming α = 1 and small bed slope, calculate critical discharge Q using g = 9.81 m/s².",
    "type": "numeric",
    "options": null,
    "answer": 38.578837741521916,
    "unit": "m³/s",
    "tolerance": 0.05,
    "hint": "At critical flow, Q²Tc/(gAc³) = 1. For a trapezoid, Ac = (b + myc)yc and Tc = b + 2myc.",
    "explanation": "Ac = (4 + 1.5 × 1.70) × 1.70 = 11.135 m². Tc = 4 + 2 × 1.5 × 1.70 = 9.10 m. Q = √(9.81 × 11.135³/9.10) = 38.578838 m³/s. This reproduces only the discharge part of the lecture example.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        16,
        17,
        19
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 16,
      "highlightPhrase": "",
      "section": "Nonrectangular critical flow; Example 4"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "criticalTrapezoid",
      "b": 4,
      "m": 1.5,
      "yc": 1.7,
      "g": 9.81
    },
    "bankVersion": "r3",
    "learningObjective": "Apply the general critical-flow condition to a trapezoid"
  },
  {
    "id": "energy-8-r3",
    "topic": "energy",
    "prompt": "A symmetric triangular channel is at critical flow with yc = 0.80 m. For α = 1 and small bed slope, find the minimum specific energy Ec.",
    "type": "numeric",
    "options": null,
    "answer": 1.0,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "For a triangular section, Ac/Tc = yc/2. Combine Vc² = gAc/Tc with Ec = yc + Vc²/(2g).",
    "explanation": "For a triangular channel, Vc²/(2g) = yc/4. Ec = yc + yc/4 = 1.25yc = 1.25 × 0.80 = 1.00 m. The rectangular factor 1.5 must not be used for a triangular section.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        14,
        18,
        20
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Triangular critical-depth energy; nonrectangular examples"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "triangularEnergy",
      "yc": 0.8
    },
    "bankVersion": "r3",
    "learningObjective": "Distinguish triangular and rectangular critical specific energies"
  },
  {
    "id": "energy-9-r3",
    "topic": "energy",
    "prompt": "A rectangular channel carries unit discharge q = 2.0 m²/s at subcritical depth y₁ = 1.50 m. With g = 9.81 m/s², α = 1 and negligible losses, find the limiting smooth-hump height that makes flow just critical at the crest without changing upstream energy.",
    "type": "numeric",
    "options": null,
    "answer": 0.4783113850409535,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Calculate E₁, then yc = (q²/g)^(1/3). The limiting hump height is Δzm = E₁ − 1.5yc.",
    "explanation": "E₁ = 1.50 + 2²/(2 × 9.81 × 1.50²) = 1.590610 m. yc = (4/9.81)^(1/3) = 0.741533 m; Ec = 1.5yc = 1.112299 m. Δzm = E₁ − Ec = 0.478311 m. A larger hump requires an upstream adjustment.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        21,
        24,
        25,
        26
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 21,
      "highlightPhrase": "",
      "section": "Hump transitions and limiting height"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "humpLimit",
      "q": 2,
      "y1": 1.5,
      "g": 9.81
    },
    "bankVersion": "r3",
    "learningObjective": "Use minimum specific energy to calculate choking threshold"
  },
  {
    "id": "energy-10-r3",
    "topic": "energy",
    "prompt": "In the lecture hump example, a 2.0 m wide rectangular channel carries Q = 4.80 m³/s at y₁ = 1.60 m. A smooth 0.10 m hump is added. Neglect losses and take α = 1, g = 9.81 m/s². Find the subcritical depth over the crest.",
    "type": "numeric",
    "options": null,
    "answer": 1.4807930242653855,
    "unit": "m",
    "tolerance": 0.003,
    "hint": "Compute q = Q/b and E₂ = E₁ − 0.10. Solve y₂ + q²/(2gy₂²) = E₂ for the root above yc.",
    "explanation": "q = 4.80/2.0 = 2.40 m²/s. E₁ = 1.60 + 2.40²/(2 × 9.81 × 1.60²) = 1.714679 m; E₂ = 1.614679 m. Solving y₂ + 2.40²/(19.62y₂²) = E₂ for y₂ > yc = 0.837371 m gives y₂ = 1.480793 m. The water-surface elevation change is y₂ + 0.10 − 1.60 = -0.019207 m.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        29,
        30,
        31
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 29,
      "highlightPhrase": "",
      "section": "Worked hump transition, subcritical alternate root"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "humpDepth",
      "Q": 4.8,
      "b": 2,
      "y1": 1.6,
      "hump": 0.1,
      "g": 9.81
    },
    "bankVersion": "r3",
    "learningObjective": "Solve the energy relation for the physically appropriate crest depth"
  },
  {
    "id": "uniform-1-r2",
    "topic": "uniform",
    "prompt": "In steady uniform flow in a prismatic channel:",
    "type": "choice",
    "options": [
      "Sw = S₀, while Sf must be greater because friction dissipates energy",
      "Sf = Sw, but both must be zero when velocity is constant",
      "Sf = Sw = S₀",
      "Sf = S₀, but Sw can differ in steady uniform flow"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "hint": "The bed, water surface and energy line are parallel.",
    "explanation": "Depth and velocity are constant along the reach, so energy, water surface and bed slopes are equal.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        4
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 4,
      "highlightPhrase": "uniform flow"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "uniform-1",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "uniform-2-r2",
    "topic": "uniform",
    "prompt": "For flow area A = 6 m² and wetted perimeter P = 7 m, calculate hydraulic radius.",
    "type": "numeric",
    "options": null,
    "answer": 0.8571428571428571,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Use R = A/P.",
    "explanation": "R = 6/7 = 0.857143 m. The free-surface width is not included in wetted perimeter.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        7
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 7,
      "highlightPhrase": "hydraulic radius"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "radius",
      "A": 6,
      "P": 7
    },
    "legacyId": "uniform-2",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "uniform-3-r2",
    "topic": "uniform",
    "prompt": "Which is Manning’s mean-velocity equation in SI units?",
    "type": "choice",
    "options": [
      "V = (1/n)R^(2/3)Sf^(1/2)",
      "V = (1/n)R^(1/2)Sf^(2/3)",
      "V = nR^(2/3)Sf^(1/2)",
      "V = (1/n)R^(2/3)Sf"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "hint": "Roughness opposes flow; slope drives flow.",
    "explanation": "In SI units V = R^(2/3)√Sf/n. For uniform flow, Sf = S₀. R is in m, n in s/m^(1/3), V in m/s.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        9,
        14
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 9,
      "highlightPhrase": "MANNING"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "uniform-3",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "uniform-4-r2",
    "topic": "uniform",
    "prompt": "For A = 6 m², R = 1 m, n = 0.020 s/m^(1/3) and S₀ = 0.0016, find uniform-flow discharge (SI).",
    "type": "numeric",
    "options": null,
    "answer": 12,
    "unit": "m³/s",
    "tolerance": 0.05,
    "hint": "Use Q = A R^(2/3)√S₀/n.",
    "explanation": "√0.0016 = 0.04. V = (1/0.020) × 1^(2/3) × 0.04 = 2 m/s. Q = 6 × 2 = 12 m³/s.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        9,
        14
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 9,
      "highlightPhrase": "Manning"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "manningQ",
      "A": 6,
      "R": 1,
      "n": 0.02,
      "S": 0.0016
    },
    "legacyId": "uniform-4",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "uniform-5-r2",
    "topic": "uniform",
    "prompt": "A rectangular channel has b = 3 m, y = 1 m, n = 0.015 s/m^(1/3) and uniform-flow slope S₀ = 0.001. Calculate Q using the SI Manning formula.",
    "type": "numeric",
    "options": null,
    "answer": 4.499153694556565,
    "unit": "m³/s",
    "tolerance": 0.01,
    "hint": "Compute A, wetted P and R = A/P, then apply Manning Q = AR^(2/3)√S₀/n.",
    "explanation": "A = by = 3 m². P = b + 2y = 5 m. R = A/P = 0.6 m. Q = AR^(2/3)√S₀/n = 4.499154 m³/s.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        7,
        9,
        14
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 14,
      "highlightPhrase": "Manning"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "manningRectangle",
      "b": 3,
      "y": 1,
      "n": 0.015,
      "S": 0.001
    },
    "legacyId": "uniform-5",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "uniform-6-r2",
    "topic": "uniform",
    "prompt": "For fixed flow area, roughness and slope, which geometric quantity must be minimized to obtain the hydraulically efficient section with maximum conveyance?",
    "type": "choice",
    "options": [
      "Conveyance, to maximize discharge for the same slope",
      "Wetted perimeter",
      "Top width, irrespective of wetted perimeter",
      "Hydraulic radius, while keeping area fixed"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "Consider R = A/P in Manning’s equation.",
    "explanation": "Minimum wetted perimeter maximizes hydraulic radius and conveyance when area, slope and roughness are fixed.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        25
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 25,
      "highlightPhrase": "minimum perimeter"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "uniform-6",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "uniform-7-r3",
    "topic": "uniform",
    "prompt": "For steady uniform flow, Chezy coefficient C = 50 m^(1/2)/s, hydraulic radius R = 0.80 m and slope S₀ = 0.0016. Calculate mean velocity V.",
    "type": "numeric",
    "options": null,
    "answer": 1.788854381999832,
    "unit": "m/s",
    "tolerance": 0.005,
    "hint": "Use Chezy’s V = C√(RS₀).",
    "explanation": "RS₀ = 0.80 × 0.0016 = 0.00128 m. V = 50√0.00128 = 1.788854 m/s. C has units m^(1/2)/s, so C√R has units of velocity.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        7,
        8,
        10
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Chezy equation and relation to Manning"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "chezy",
      "C": 50,
      "R": 0.8,
      "S": 0.0016
    },
    "bankVersion": "r3",
    "learningObjective": "Use the Chezy resistance law with consistent units"
  },
  {
    "id": "uniform-8-r3",
    "topic": "uniform",
    "prompt": "A wetted perimeter consists of P₁ = 4 m with n₁ = 0.015 and P₂ = 2 m with n₂ = 0.030. Using Horton’s equal-partial-velocity method, find equivalent Manning n in SI units.",
    "type": "numeric",
    "options": null,
    "answer": 0.02060064776855145,
    "unit": "s/m^(1/3)",
    "tolerance": 0.0001,
    "hint": "Use ne = [Σ(Pi ni^(3/2))/ΣPi]^(2/3); do not use a simple arithmetic mean.",
    "explanation": "P = 4 + 2 = 6 m. ne = [(4 × 0.015^(3/2) + 2 × 0.030^(3/2))/6]^(2/3) = 0.02060065 s/m^(1/3). Horton’s method assumes equal mean velocity in each partial area.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        12,
        13
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 12,
      "highlightPhrase": "",
      "section": "Horton composite roughness"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "horton",
      "perimeters": [
        4,
        2
      ],
      "roughness": [
        0.015,
        0.03
      ]
    },
    "bankVersion": "r3",
    "learningObjective": "Compute equivalent roughness under the stated velocity assumption"
  },
  {
    "id": "uniform-9-r3",
    "topic": "uniform",
    "prompt": "A hydraulically efficient rectangular open-channel section must convey flow with fixed cross-sectional area A = 8.0 m². Find its depth y when the wetted perimeter is minimum.",
    "type": "numeric",
    "options": null,
    "answer": 2,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "For the best rectangular section, b = 2y, so A = 2y².",
    "explanation": "P = b + 2y = A/y + 2y. Setting dP/dy = −A/y² + 2 = 0 gives y = √(A/2) = √(8/2) = 2.00 m. Then b = 4.00 m and R = y/2 = 1.00 m.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        25,
        26,
        27
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 25,
      "highlightPhrase": "",
      "section": "Hydraulically efficient rectangle"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "bestRectangle",
      "A": 8
    },
    "bankVersion": "r3",
    "learningObjective": "Determine best-section proportions from fixed area"
  },
  {
    "id": "uniform-10-r3",
    "topic": "uniform",
    "prompt": "A hydraulically efficient trapezoidal section has depth y = 1.00 m and a required side slope m = 1.5 H:1 V. Find the bed width b. The side slope is fixed, as in the constrained worked example.",
    "type": "numeric",
    "options": null,
    "answer": 0.6055512754639891,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Use b = 2y[√(1 + m²) − m] for specified m. Do not replace the required side slope by the unconstrained optimum.",
    "explanation": "b = 2 × 1.00[√(1 + 1.5²) − 1.5] = 0.605551 m. The efficient-section relation R = y/2 holds. Because m is prescribed, the separate optimum m = 1/√3 does not apply.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        28,
        29,
        32,
        33,
        34
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 28,
      "highlightPhrase": "",
      "section": "Efficient trapezoid; constrained versus unconstrained computations"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "bestTrapezoid",
      "y": 1,
      "m": 1.5
    },
    "bankVersion": "r3",
    "learningObjective": "Apply efficient geometry while respecting a prescribed side slope"
  },
  {
    "id": "gvf-1-r2",
    "topic": "gvf",
    "prompt": "Gradually varied flow is characterized by:",
    "type": "choice",
    "options": [
      "Steady nonuniform flow with appreciable normal acceleration at a short roller",
      "Unsteady flow with constant depth along the channel at every instant",
      "Steady uniform flow with parallel water surface and energy line",
      "Gradual spatial variation of depth in steady nonuniform flow"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "Separate uniform, gradually varied and rapidly varied flow.",
    "explanation": "GVF is steady nonuniform flow with gradual changes in water-surface elevation along a prismatic channel.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        2
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 2,
      "highlightPhrase": "gradually varied flow"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "gvf-1",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "gvf-2-r2",
    "topic": "gvf",
    "prompt": "The GVF analysis excludes regions of high water-surface curvature. Which pressure-distribution assumption does this exclusion support?",
    "type": "choice",
    "options": [
      "Nonhydrostatic because any spatial velocity change gives large normal acceleration",
      "Uniform pressure over the entire wetted cross-section",
      "Approximately hydrostatic",
      "Hydrostatic only when Sf = S₀"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "hint": "Small streamline curvature gives small normal acceleration.",
    "explanation": "Gradual surface curvature permits approximately hydrostatic pressure. Regions with high curvature are excluded.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        3
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 3,
      "highlightPhrase": "hydrostatic"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "gvf-2",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "gvf-3-r2",
    "topic": "gvf",
    "prompt": "In GVF, the slope used in Manning’s resistance equation is:",
    "type": "choice",
    "options": [
      "The arithmetic mean of S₀ and Sw without checking the energy gradient",
      "Energy slope Sf",
      "Bed slope S₀, even where the surface profile changes",
      "Water-surface slope Sw for every subcritical profile"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "Energy dissipation determines the resistance slope.",
    "explanation": "Use Sf in the resistance relation. Bed, water-surface and energy slopes generally differ in GVF.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        2,
        3
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 2,
      "highlightPhrase": "energy slope"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "gvf-3",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "gvf-4-r2",
    "topic": "gvf",
    "prompt": "With downstream x, S₀ = 0.002, Sf = 0.001 and Fr = 0.5, find dy/dx using small-slope GVF theory (α = 1). Give your answer to at least 3 significant figures.",
    "type": "numeric",
    "options": null,
    "answer": 0.0013333333333333333,
    "unit": "m/m",
    "tolerance": 1e-05,
    "hint": "Use dy/dx = (S₀ − Sf)/(1 − Fr²).",
    "explanation": "Numerator = 0.002 − 0.001 = 0.001. Denominator = 1 − 0.5² = 0.75. dy/dx = 0.00133333 m/m; depth increases downstream.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        4,
        5,
        6
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 6,
      "highlightPhrase": ""
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "gvf",
      "S0": 0.002,
      "Sf": 0.001,
      "Fr": 0.5
    },
    "legacyId": "gvf-4",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "gvf-5-r2",
    "topic": "gvf",
    "prompt": "A mild-slope channel has normal depth yn > yc. At y > yn, the profile is:",
    "type": "choice",
    "options": [
      "M2",
      "M3",
      "S1",
      "M1"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "M identifies mild slope; region 1 lies above both reference depths.",
    "explanation": "For a mild slope, yn > yc. Above yn and yc is region 1, giving an M1 profile.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        9,
        10
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 9,
      "highlightPhrase": "CLASSIFICATION OF FLOW PROFILES"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "gvf-5",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "gvf-6-r2",
    "topic": "gvf",
    "prompt": "For S₀ = 0.001, Sf = 0.003, Fr = 2 and downstream x, calculate dy/dx (small slope, α = 1). Give your answer to at least 3 significant figures.",
    "type": "numeric",
    "options": null,
    "answer": 0.0006666666666666666,
    "unit": "m/m",
    "tolerance": 1e-05,
    "hint": "Both numerator and denominator are negative.",
    "explanation": "dy/dx = (0.001 − 0.003)/(1 − 2²) = (−0.002)/(−3) = 0.000666667 m/m. Depth increases downstream.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        4,
        5,
        6,
        13
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 6,
      "highlightPhrase": ""
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "gvf",
      "S0": 0.001,
      "Sf": 0.003,
      "Fr": 2
    },
    "legacyId": "gvf-6",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "gvf-7-r3",
    "topic": "gvf",
    "prompt": "In the worked GVF example, the normal depth is about 0.426 m, critical depth is 0.243 m and observed depth is 0.300 m. Which profile type applies?",
    "type": "choice",
    "options": [
      "S2",
      "M1",
      "M2",
      "M3"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "hint": "First compare normal and critical depth to determine slope category; then locate the observed depth.",
    "explanation": "yn = 0.426 > yc = 0.243 m, so the channel is mild. Since yn > y = 0.300 > yc, the flow is in region 2: M2. This is the classification in the lecture’s worked Example 4.1.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        9,
        15,
        18,
        19
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Profile classification; worked Example 4.1"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": null,
    "bankVersion": "r3",
    "learningObjective": "Classify a mild-slope profile using calculated reference depths"
  },
  {
    "id": "gvf-8-r3",
    "topic": "gvf",
    "prompt": "For a GVF calculation approaching critical depth with S₀ − Sf nonzero, the denominator 1 − Fr² tends to zero. How should the resulting very steep mathematical gradient be interpreted?",
    "type": "choice",
    "options": [
      "It proves the real water surface must be exactly vertical",
      "It identifies a near-critical region where the GVF approximation must be ended or started a short distance away",
      "It means the flow has become uniform with zero surface gradient",
      "It means boundary roughness can be omitted without checking"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "The lecture calls the critical-depth endpoint only indicative; the gradually varied assumption is not valid in the high-curvature region.",
    "explanation": "As Fr approaches 1, the GVF equation becomes singular unless its numerator also vanishes. The lecture explicitly cautions that actual curvature is high near critical-depth endpoints, violating GVF assumptions; a computed vertical tangent is not a literal physical prediction.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        3,
        6,
        14
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 3,
      "highlightPhrase": "",
      "section": "GVF limiting behavior at critical-depth endpoints"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": null,
    "bankVersion": "r3",
    "learningObjective": "Recognize the validity limit of the differential equation"
  },
  {
    "id": "gvf-9-r3",
    "topic": "gvf",
    "prompt": "A constant-width rectangular channel changes from a mild upstream reach to a steep downstream reach. Flow approaches normal conditions far from the junction, with no backwater or hydraulic jump. Which profile pair passes through critical flow near the slope break?",
    "type": "choice",
    "options": [
      "M3 upstream and S3 downstream",
      "M2 upstream and S2 downstream",
      "M2 upstream and an unchanged uniform mild-channel depth downstream",
      "M1 upstream and S1 downstream"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "Compare the normal and critical depths in each reach: the mild upstream flow draws down toward critical depth, then becomes supercritical in the steep reach.",
    "explanation": "An M2 drawdown profile approaches critical flow from the mild reach. An S2 profile then carries supercritical flow above the steep reach’s normal depth. The near-critical transition itself is outside ordinary GVF validity.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        14,
        15,
        24,
        25
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Final composite-profile analysis; figure (f)"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": null,
    "bankVersion": "r3",
    "learningObjective": "Interpret a mild-to-steep transition rather than treating the reach as uniform"
  },
  {
    "id": "gvf-10-r3",
    "topic": "gvf",
    "prompt": "In steady open-channel flow from a steep reach to a mild reach, does the change in bed slope alone force a hydraulic jump to occur exactly at the junction?",
    "type": "choice",
    "options": [
      "No jump can occur because the entire system must remain gradually varied",
      "Its position is determined by critical depth alone, independently of the downstream control",
      "Yes; a change in bed slope fixes the jump at one point in every case",
      "No; downstream depth conditions can place the jump upstream or downstream of the break"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "A slope change alone does not prescribe a unique downstream water depth. Consider how the downstream control affects the connection between the two flow regimes.",
    "explanation": "Depending on downstream depth and control conditions, the connection may require a jump in the steep reach or in the mild reach. The slope change alone does not fix the jump at the junction. A hydraulic jump is rapidly varied and cannot be represented by one smooth GVF curve.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        20,
        21,
        22,
        25
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 20,
      "highlightPhrase": "",
      "section": "Final composite-profile analysis; figure (e)"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": null,
    "bankVersion": "r3",
    "learningObjective": "Distinguish profile branches, boundary conditions and hydraulic-jump location"
  },
  {
    "id": "jump-1-r2",
    "topic": "jump",
    "prompt": "A hydraulic jump typically changes flow from:",
    "type": "choice",
    "options": [
      "Supercritical to a deeper state with unchanged specific energy",
      "Subcritical to a deeper state with conserved velocity head",
      "Supercritical to subcritical",
      "Subcritical to supercritical with a decrease in depth"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "hint": "The fast shallow stream becomes slower and deeper.",
    "explanation": "A hydraulic jump connects supercritical upstream flow to subcritical downstream flow, dissipating mechanical energy.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        2,
        3
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 2,
      "highlightPhrase": ""
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "jump-1",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "jump-2-r2",
    "topic": "jump",
    "prompt": "Why is boundary friction often neglected in a simplified short hydraulic-jump control volume?",
    "type": "choice",
    "options": [
      "Uniform flow makes the boundary shear stress exactly zero",
      "It is secondary relative to momentum effects",
      "Hydrostatic pressure forces cancel for unequal sequent depths",
      "The energy loss is zero when the bed is horizontal"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "Consider the short control-volume length.",
    "explanation": "For a short jump, boundary friction is commonly secondary. This is a modeling assumption, not a claim that water is inviscid.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        5
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 5,
      "highlightPhrase": "frictional force"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "jump-2",
    "bankVersion": "r2",
    "difficulty": "easy"
  },
  {
    "id": "jump-3-r2",
    "topic": "jump",
    "prompt": "For a rectangular channel, unit discharge q is:",
    "type": "choice",
    "options": [
      "Vy",
      "Qy/b",
      "Vb",
      "Q/(by)"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "hint": "Apply continuity per unit width.",
    "explanation": "q = Q/b = Vy, in m²/s. Discharge Q has units of m³/s.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        6
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 6,
      "highlightPhrase": "Sequent Depth Ratio"
    },
    "origin": "Existing bank · revised",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "jump-3",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "jump-4-r2",
    "topic": "jump",
    "prompt": "In an ideal horizontal rectangular jump, y₁ = 0.5 m and Fr₁ = 3. Find sequent depth y₂ (β₁ = β₂ = 1).",
    "type": "numeric",
    "options": null,
    "answer": 1.8860009363293826,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Use y₂/y₁ = (√(1 + 8Fr₁²) − 1)/2.",
    "explanation": "Depth ratio = (√73 − 1)/2 = 3.772002. y₂ = 0.5 × 3.772002 = 1.886001 m.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        6,
        7
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 6,
      "highlightPhrase": "Sequent Depth Ratio"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": false,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "sequentDepth",
      "y1": 0.5,
      "Fr1": 3
    },
    "legacyId": "jump-4",
    "bankVersion": "r2",
    "difficulty": "standard"
  },
  {
    "id": "jump-5-r2",
    "topic": "jump",
    "prompt": "For an ideal horizontal rectangular hydraulic jump, the sequent depths are y₁ = 0.500 m and y₂ = 1.886 m. With α = β = 1, calculate the energy loss ΔE.",
    "type": "numeric",
    "options": null,
    "answer": 0.7058590816542948,
    "unit": "m",
    "tolerance": 0.005,
    "hint": "Use the two given sequent depths in ΔE = (y₂ − y₁)³/(4y₁y₂). The result is a head loss in metres.",
    "explanation": "ΔE = (1.886 − 0.500)³/(4 × 0.500 × 1.886) = 0.705859 m of head. The sequent depths are supplied, so no Froude-number calculation is required.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        6,
        7,
        8
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 8,
      "highlightPhrase": "Energy Loss"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": {
      "kind": "jumpLoss",
      "y1": 0.5,
      "y2": 1.886
    },
    "legacyId": "jump-5",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "jump-6-r2",
    "topic": "jump",
    "prompt": "For a short jump in a horizontal rectangular channel, take β₁ = β₂ = 1 and neglect boundary friction. Which function is equated to calculate the sequent depths despite energy dissipation?",
    "type": "choice",
    "options": [
      "Total mechanical head despite turbulence in the roller",
      "Momentum function",
      "Specific energy because the channel is horizontal",
      "Velocity head because discharge is unchanged"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "hint": "A jump dissipates energy.",
    "explanation": "With negligible external longitudinal force, the momentum function is equal across the jump. Specific energy decreases.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        4,
        5,
        6,
        8
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 4,
      "highlightPhrase": "momentum"
    },
    "origin": "AI-drafted · lecture-based",
    "newAIDraft": true,
    "verification": "Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.",
    "calculation": null,
    "legacyId": "jump-6",
    "bankVersion": "r2",
    "difficulty": "hard"
  },
  {
    "id": "jump-7-r3",
    "topic": "jump",
    "prompt": "Using the lecture’s jump classification, which category corresponds to upstream Froude number Fr₁ = 6.0?",
    "type": "choice",
    "options": [
      "Undular jump",
      "Weak jump",
      "Oscillating jump",
      "Steady, well-developed jump"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "hint": "The lecture assigns the steady-jump category to 4.5 < Fr₁ ≤ 9.0.",
    "explanation": "Fr₁ = 6.0 lies in 4.5 < Fr₁ ≤ 9.0, so it is the lecture’s steady, well-developed jump category. This is a classification term, not a claim that all turbulent fluctuations vanish.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        9,
        10,
        11,
        13
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Classification of hydraulic jumps"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": null,
    "bankVersion": "r3",
    "learningObjective": "Use upstream Froude number to classify the jump"
  },
  {
    "id": "jump-8-r3",
    "topic": "jump",
    "prompt": "A rectangular hydraulic jump has sequent depths y₁ = 0.40 m and y₂ = 1.60 m. Estimate its length using the lecture’s empirical Elevatorski relation Lj = 6.9(y₂ − y₁).",
    "type": "numeric",
    "options": null,
    "answer": 8.28,
    "unit": "m",
    "tolerance": 0.02,
    "hint": "Calculate jump height y₂ − y₁, then multiply by 6.9. Treat the result as an empirical length estimate.",
    "explanation": "Jump height Hj = 1.60 − 0.40 = 1.20 m. Lj = 6.9 × 1.20 = 8.28 m. The numerical coefficient is an empirical estimate, not an exact conservation law.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        12,
        13
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 12,
      "highlightPhrase": "",
      "section": "Jump characteristics and empirical length"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "jumpLength",
      "y1": 0.4,
      "y2": 1.6,
      "factor": 6.9
    },
    "bankVersion": "r3",
    "learningObjective": "Distinguish jump height from estimated jump length"
  },
  {
    "id": "jump-9-r3",
    "topic": "jump",
    "prompt": "Downstream of a horizontal rectangular hydraulic jump, Q = 5.0 m³/s, channel width b = 2.0 m and depth y₂ = 1.50 m. Calculate downstream Froude number Fr₂ using g = 9.81 m/s². Give your answer to at least 3 significant figures.",
    "type": "numeric",
    "options": null,
    "answer": 0.4344788261143195,
    "unit": "dimensionless",
    "tolerance": 0.002,
    "hint": "Compute V₂ = Q/(by₂), then Fr₂ = V₂/√(gy₂).",
    "explanation": "A₂ = 2.0 × 1.50 = 3.00 m². V₂ = 5.0/3.00 = 1.666667 m/s. Fr₂ = 1.666667/√(9.81 × 1.50) = 0.434479, confirming subcritical downstream flow. This uses the downstream checks requested in the final worked application.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        6,
        7,
        14,
        15,
        17
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 6,
      "highlightPhrase": "",
      "section": "Worked jump applications; downstream velocity and Froude checks"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "downstreamFroude",
      "Q": 5,
      "b": 2,
      "y2": 1.5,
      "g": 9.81
    },
    "bankVersion": "r3",
    "learningObjective": "Combine continuity and the rectangular Froude relation"
  },
  {
    "id": "jump-10-r3",
    "topic": "jump",
    "prompt": "For an ideal horizontal rectangular jump, sequent depths are y₁ = 0.50 m and y₂ = 1.50 m, and upstream specific energy is E₁ = 2.00 m. Calculate the percentage of upstream specific energy dissipated, using α = β = 1.",
    "type": "numeric",
    "options": null,
    "answer": 16.666666666666668,
    "unit": "%",
    "tolerance": 0.05,
    "hint": "First use ΔE = (y₂ − y₁)³/(4y₁y₂), then calculate 100ΔE/E₁.",
    "explanation": "ΔE = (1.50 − 0.50)³/(4 × 0.50 × 1.50) = 1/3 m. Percentage dissipated = 100 × (1/3)/2.00 = 16.666667%. The given E₁ is consistent with these ideal sequent depths; E₂ = 1.666667 m.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        8,
        13,
        14,
        17
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 8,
      "highlightPhrase": "",
      "section": "Energy-loss ratio and worked jump computations"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.",
    "calculation": {
      "kind": "jumpLossPercent",
      "y1": 0.5,
      "y2": 1.5,
      "E1": 2
    },
    "bankVersion": "r3",
    "learningObjective": "Convert calculated head loss into an energy-dissipation percentage"
  },
  {
    "id": "intro-1-r4",
    "topic": "intro",
    "prompt": "A city needs reliable drinking water, wastewater removal and flood protection. Which combination best matches the lecture scope of water resources engineering?",
    "hint": "Recall all three practical tasks listed in the introduction.",
    "explanation": "The lecture connects water resources engineering to supplying water, removing used water and avoiding damage from excess water. Planning and management of facilities support all three.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        5
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 5,
      "highlightPhrase": "",
      "section": "Scope of water resources engineering"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Scope of water resources engineering",
    "type": "choice",
    "options": [
      "Water supply and irrigation only, with wastewater and flood management outside the field",
      "Water supply, removal of used water and management of excess water",
      "Flood protection and drainage only, with no resource-supply planning",
      "Water-quality testing only, without planning or managing water facilities"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-2-r4",
    "topic": "intro",
    "prompt": "Which investigation most directly fits the lecture definition of hydrology?",
    "hint": "The definition includes movement, distribution and quality.",
    "explanation": "Hydrology covers movement, distribution and quality of water, including the water cycle, resources and watershed sustainability. It is broader than rainfall measurement alone.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        6
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 6,
      "highlightPhrase": "",
      "section": "Hydrology definition and scope"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Hydrology definition and scope",
    "type": "choice",
    "options": [
      "Studying pipe and channel capacity while excluding the natural water cycle",
      "Studying water chemistry alone while excluding movement and storage",
      "Studying how water moves, is distributed and changes quality within the water cycle",
      "Studying rainfall measurements alone while excluding storage and water quality"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-3-r4",
    "topic": "intro",
    "prompt": "A reservoir study predicts both inflow hydrographs and stored water volume. Why are both quantities relevant to hydrological engineering?",
    "hint": "Distinguish transfer of water from accumulation of water.",
    "explanation": "The lecture identifies flow and storage as the central concerns of hydrological engineering. An inflow hydrograph describes transfer; reservoir volume describes storage.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        7
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Flow and storage"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Flow and storage",
    "type": "choice",
    "options": [
      "Only transfer rates are relevant; stored water is excluded",
      "Only stored volume is relevant; inflow timing has no role",
      "Flow and storage are alternatives that cannot appear in the same hydrologic study",
      "The specialty is concerned with both the flow and the storage of water"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-4-r4",
    "topic": "intro",
    "prompt": "According to the reservoir-volume table in the supplied lecture, which reservoir contains the largest total volume of water?",
    "hint": "Compare the listed volumes, not the usefulness of the water for drinking.",
    "explanation": "The supplied table lists ocean water at 1370 million km³, larger than the other listed reservoirs. This is a question about the lecture table, not a claim that all ocean water is usable freshwater.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        9
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Interpret the lecture water-reservoir table"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Interpret the lecture water-reservoir table",
    "type": "choice",
    "options": [
      "Oceans",
      "Groundwater",
      "Lakes",
      "Atmosphere"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-5-r4",
    "topic": "intro",
    "prompt": "In the supplied freshwater-distribution chart, which store contains the largest share of freshwater?",
    "hint": "Use the freshwater column rather than the total-water column.",
    "explanation": "The freshwater column in this historical lecture chart is dominated by glaciers and ice caps. Its denominator differs from the total global-water column.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        8
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 8,
      "highlightPhrase": "",
      "section": "Interpret freshwater storage proportions"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Interpret freshwater storage proportions",
    "type": "choice",
    "options": [
      "Rivers alone",
      "Glaciers and ice caps",
      "Freshwater lakes alone",
      "Atmospheric water vapor"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-6-r4",
    "topic": "intro",
    "prompt": "Rain reaches the ground and enters the soil surface rather than flowing overland. Which water-cycle process is illustrated?",
    "hint": "Identify the direction of transfer through the soil surface.",
    "explanation": "Infiltration transfers surface water into the soil. Runoff travels over the surface; transpiration transfers plant water to the atmosphere; condensation changes vapor to liquid.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        10,
        11
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 10,
      "highlightPhrase": "",
      "section": "Water-cycle pathways"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Water-cycle pathways",
    "type": "choice",
    "options": [
      "Transpiration",
      "Condensation",
      "Infiltration",
      "Surface runoff"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-7-r4",
    "topic": "intro",
    "prompt": "In the lecture groundwater diagram, an aquifer lies below a less-permeable confining layer. Which description fits this aquifer?",
    "hint": "Look at the layer above the saturated water-bearing formation.",
    "explanation": "The diagram distinguishes the deeper confined aquifer beneath a confining layer from the upper unconfined aquifer whose water table is exposed to atmospheric pressure through the unsaturated zone.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        11
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 11,
      "highlightPhrase": "",
      "section": "Confined versus unconfined storage"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Confined versus unconfined storage",
    "type": "choice",
    "options": [
      "Unconfined aquifer with its upper boundary at the water table",
      "Surface detention basin",
      "Unsaturated soil above the water table",
      "Confined aquifer"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-8-r4",
    "topic": "intro",
    "prompt": "A plan meets present water demand by permanently degrading the resource system. Why does it fail the lecture definition of sustainable management?",
    "hint": "The definition addresses both present and long-term needs.",
    "explanation": "The lecture defines sustainable systems as meeting changing demands now and in the future without system degradation. Meeting current demand alone does not satisfy that definition.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        25
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 25,
      "highlightPhrase": "",
      "section": "Water resources sustainability"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Water resources sustainability",
    "type": "choice",
    "options": [
      "It neglects future demands and the requirement to avoid system degradation",
      "Sustainability considers only current water quantity",
      "Any constructed water facility is automatically unsustainable",
      "Future demand matters only if present demand is zero"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-9-r4",
    "topic": "intro",
    "prompt": "Which planning concern is directly consistent with the climate-change consequences listed in the lecture?",
    "hint": "The slide lists changes in rainfall patterns and more extreme storms.",
    "explanation": "Changing rainfall patterns and storm extremes can alter flood loads and water availability. The lecture motivates reviewing planning assumptions rather than assuming permanent stationarity.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        27
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 27,
      "highlightPhrase": "",
      "section": "Climate-related water planning"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Climate-related water planning",
    "type": "choice",
    "options": [
      "Assuming rainfall patterns must stay unchanged",
      "Reviewing flood design assumptions when rainfall patterns and storm extremes change",
      "Removing evaporation from every water budget",
      "Assuming sea level cannot affect water-resource planning"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-10-r4",
    "topic": "intro",
    "prompt": "For a surface-water catchment budget, what defines the watershed used as the control area?",
    "hint": "The control area is based on drainage toward a selected outlet.",
    "explanation": "The water-budget text defines the watershed as the topographically contributing area that supplies flow through the selected stream location. A channel cross-section alone is not the whole catchment.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        29
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 29,
      "highlightPhrase": "",
      "section": "Watershed control area"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Watershed control area",
    "type": "choice",
    "options": [
      "Only the wetted cross-section of the river at that location",
      "All land receiving the same annual rainfall, regardless of drainage",
      "The land area contributing surface flow to the selected stream location",
      "Only the lake or river water surface inside the region"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "intro-11-r4",
    "topic": "intro",
    "prompt": "Over one year, a catchment has precipitation P = 900 mm and groundwater inflow Gin = 40 mm. Evaporation E = 180 mm, transpiration T = 220 mm, groundwater outflow Gout = 60 mm and stream outflow Q = 350 mm. All are equivalent depths over the same area. Find storage change ΔS.",
    "hint": "Use ΔS = P + Gin − E − T − Gout − Q.",
    "explanation": "Inputs = 900 + 40 = 940 mm; outputs = 180 + 220 + 60 + 350 = 810 mm. ΔS = 940 − 810 = +130 mm, an increase in storage. Result: 130 mm.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        29
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 29,
      "highlightPhrase": "",
      "section": "Catchment water-budget calculation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Catchment water-budget calculation",
    "type": "numeric",
    "options": null,
    "answer": 130,
    "unit": "mm",
    "tolerance": 0.65,
    "calculation": {
      "kind": "waterBudget",
      "inputs": [
        900,
        40
      ],
      "outputs": [
        180,
        220,
        60,
        350
      ]
    }
  },
  {
    "id": "intro-12-r4",
    "topic": "intro",
    "prompt": "For a lake, annual storage change is −20 mm, precipitation is 400 mm, evaporation is 600 mm, surface inflow is 100 mm and surface outflow is 700 mm. All terms are equivalent depths over the lake area; neglect transpiration. Calculate net groundwater inflow G = Gin − Gout.",
    "hint": "Rearrange the lake budget to G = ΔS − P + E − Qin + Qout.",
    "explanation": "G = −20 − 400 + 600 − 100 + 700 = +780 mm over the year. The positive sign means groundwater supplies a net inflow to the lake. Result: 780 mm.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        30
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 30,
      "highlightPhrase": "",
      "section": "Net groundwater exchange from a lake budget"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Net groundwater exchange from a lake budget",
    "type": "numeric",
    "options": null,
    "answer": 780,
    "unit": "mm",
    "tolerance": 3.9,
    "calculation": {
      "kind": "lakeGroundwater",
      "delta": -20,
      "P": 400,
      "E": 600,
      "Qin": 100,
      "Qout": 700
    }
  },
  {
    "id": "intro-13-r4",
    "topic": "intro",
    "prompt": "A water-footprint calculator reports 2.4 m³ per person per day. Convert this to the L/day reporting unit requested in the lecture homework.",
    "hint": "One cubic metre equals 1000 litres.",
    "explanation": "2.4 m³/day × 1000 L/m³ = 2400 L/day. The time basis remains one day. Result: 2400 L/day.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        31
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 31,
      "highlightPhrase": "",
      "section": "Water-footprint unit conversion"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Water-footprint unit conversion",
    "type": "numeric",
    "options": null,
    "answer": 2400,
    "unit": "L/day",
    "tolerance": 12.0,
    "calculation": {
      "kind": "litresPerDay",
      "m3PerDay": 2.4
    }
  },
  {
    "id": "intro-14-r4",
    "topic": "intro",
    "prompt": "The supplied reservoir table lists groundwater volume as 9.5 × 10⁶ km³ and lake volume as 0.125 × 10⁶ km³. How many times the listed lake volume is the listed groundwater volume?",
    "hint": "Divide the two volumes; the common multiplier and units cancel.",
    "explanation": "Ratio = (9.5 × 10⁶)/(0.125 × 10⁶) = 76. This compares only the two values in the lecture table. Result: 76 dimensionless.",
    "source": {
      "chapter": 0,
      "label": "0",
      "pages": [
        9
      ],
      "file": "materials/chapter-0.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Compare stored-water volumes"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Compare stored-water volumes",
    "type": "numeric",
    "options": null,
    "answer": 76.0,
    "unit": "dimensionless",
    "tolerance": 0.38,
    "calculation": {
      "kind": "volumeRatio",
      "numerator": 9.5,
      "denominator": 0.125
    }
  },
  {
    "id": "open-11-r4",
    "topic": "open",
    "prompt": "The lecture suggests a single-point estimate of the mean velocity along a vertical at 0.6y below the free surface. If local depth y = 1.80 m, how far below the free surface should the measurement be taken?",
    "hint": "Measure downward from the free surface, not upward from the bed.",
    "explanation": "Measurement depth below surface = 0.6 × 1.80 = 1.08 m; its height above the bed would instead be 0.72 m. Result: 1.08 m.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        12
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 12,
      "highlightPhrase": "",
      "section": "Velocity measurement along a vertical"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Velocity measurement along a vertical",
    "type": "numeric",
    "options": null,
    "answer": 1.08,
    "unit": "m",
    "tolerance": 0.0054,
    "calculation": {
      "kind": "velocitySampleDepth",
      "fraction": 0.6,
      "depth": 1.8
    }
  },
  {
    "id": "open-12-r4",
    "topic": "open",
    "prompt": "An open-channel section has two equal subareas of 1.0 m² with uniform longitudinal velocities 1.0 and 3.0 m/s. Find the momentum correction factor β = Σ(vᵢ²Aᵢ)/(V²A), where V is the section mean velocity.",
    "hint": "First calculate V = Σ(vᵢAᵢ)/A, then use the squared velocities in β.",
    "explanation": "A = 2 m² and V = (1 × 1 + 3 × 1)/2 = 2 m/s. β = (1² × 1 + 3² × 1)/(2² × 2) = 10/8 = 1.25. Result: 1.25 dimensionless.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        15
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 15,
      "highlightPhrase": "",
      "section": "Momentum correction for a nonuniform velocity distribution"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Momentum correction for a nonuniform velocity distribution",
    "type": "numeric",
    "options": null,
    "answer": 1.25,
    "unit": "dimensionless",
    "tolerance": 0.00625,
    "calculation": {
      "kind": "momentumBeta",
      "areas": [
        1,
        1
      ],
      "velocities": [
        1,
        3
      ]
    }
  },
  {
    "id": "open-13-r4",
    "topic": "open",
    "prompt": "A channel bed is eroded and deposited sediment changes its width and planform. Which boundary classification is appropriate?",
    "hint": "Boundary classification concerns whether the bed and banks can deform.",
    "explanation": "The lecture describes mobile boundaries as deforming through erosion and deposition; width, slope and planform can change. Steady discharge does not make an erodible boundary rigid.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        5,
        6
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 5,
      "highlightPhrase": "",
      "section": "Mobile versus rigid channel boundaries"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Mobile versus rigid channel boundaries",
    "type": "choice",
    "options": [
      "Rigid-boundary channel because water is incompressible",
      "Prismatic channel solely because the discharge is steady",
      "Mobile-boundary channel",
      "Uniform flow solely because sediment is present"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "open-14-r4",
    "topic": "open",
    "prompt": "A steady incompressible stream carries Q = 2.0 m³/s. Longitudinal mean velocity decreases from V₁ = 3.0 m/s to V₂ = 1.0 m/s. With β₁ = β₂ = 1 and ρ = 1000 kg/m³, find the resultant longitudinal external force on the WATER. Take downstream as positive; report a signed force in kN.",
    "hint": "The resultant on the water equals downstream momentum outflow minus upstream momentum inflow.",
    "explanation": "Fnet = ρQ(V₂ − V₁) = 1000 × 2 × (1 − 3) = −4000 N = −4 kN. The negative sign means the resultant on the water points upstream. Result: -4 kN.",
    "source": {
      "chapter": 1,
      "label": "1",
      "pages": [
        27
      ],
      "file": "materials/chapter-1.pdf",
      "previewPage": 27,
      "highlightPhrase": "",
      "section": "Signed linear-momentum balance"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Signed linear-momentum balance",
    "type": "numeric",
    "options": null,
    "answer": -4,
    "unit": "kN",
    "tolerance": 0.02,
    "calculation": {
      "kind": "netMomentumForce",
      "rho": 1000,
      "Q": 2,
      "V1": 3,
      "V2": 1
    }
  },
  {
    "id": "energy-11-r4",
    "topic": "energy",
    "prompt": "For a fixed channel geometry and discharge, with α = 1 and small bed slope, which change does NOT alter the critical-depth condition?",
    "hint": "The critical condition follows from geometry and discharge, not a uniform-flow resistance formula.",
    "explanation": "The lecture states that critical flow is governed by geometry, discharge and α. Roughness determines resistance/normal flow, but not this critical-depth condition for fixed geometry and Q.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        7
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Critical-depth governing variables"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Critical-depth governing variables",
    "type": "choice",
    "options": [
      "Changing the channel width",
      "Changing Manning roughness while leaving geometry and discharge unchanged",
      "Changing the discharge",
      "Changing the cross-section from rectangular to triangular"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "energy-12-r4",
    "topic": "energy",
    "prompt": "For a rectangular channel with fixed specific energy E = 1.80 m, α = 1 and small slope, calculate the maximum possible unit discharge q. Use g = 9.81 m/s².",
    "hint": "Maximum discharge occurs at critical flow; for a rectangle Ec = 3yc/2.",
    "explanation": "yc = 2E/3 = 1.20 m. At critical flow q² = gyc³, so qmax = √(9.81 × 1.20³). Result: 4.1172418 m²/s.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        10,
        13
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 10,
      "highlightPhrase": "",
      "section": "Maximum discharge for prescribed specific energy"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Maximum discharge for prescribed specific energy",
    "type": "numeric",
    "options": null,
    "answer": 4.11724179518279,
    "unit": "m²/s",
    "tolerance": 0.0206,
    "calculation": {
      "kind": "maximumUnitDischarge",
      "E": 1.8,
      "g": 9.81
    }
  },
  {
    "id": "energy-13-r4",
    "topic": "energy",
    "prompt": "A rectangular channel carries Q = 3.0 m³/s at width b = 2.0 m and depth y = 0.75 m. With kinetic-energy correction α = 1.20, g = 9.81 m/s² and small bed slope, calculate specific energy E relative to the bed.",
    "hint": "Use E = y + αV²/(2g), with V = Q/(by).",
    "explanation": "V = 3/(2 × 0.75) = 2 m/s. E = 0.75 + 1.20 × 2²/(2 × 9.81); α multiplies only the velocity head. Result: 0.994648318 m.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        3,
        12
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 3,
      "highlightPhrase": "",
      "section": "Specific energy with non-unity α"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Specific energy with non-unity α",
    "type": "numeric",
    "options": null,
    "answer": 0.9946483180428134,
    "unit": "m",
    "tolerance": 0.00497,
    "calculation": {
      "kind": "alphaEnergy",
      "Q": 3,
      "b": 2,
      "y": 0.75,
      "alpha": 1.2,
      "g": 9.81
    }
  },
  {
    "id": "energy-14-r4",
    "topic": "energy",
    "prompt": "Supercritical flow passes over a small smooth hump without choking or appreciable energy loss. On the supercritical branch, how does depth over the hump change relative to the upstream depth?",
    "hint": "For y < yc, the specific-energy curve has a negative slope dE/dy.",
    "explanation": "The raised bed reduces specific energy. On the supercritical branch, a reduction in E moves depth upward toward yc. This statement assumes the hump does not force a change in upstream conditions.",
    "source": {
      "chapter": 2,
      "label": "2",
      "pages": [
        27,
        28
      ],
      "file": "materials/chapter-2.pdf",
      "previewPage": 27,
      "highlightPhrase": "",
      "section": "Supercritical flow over a smooth hump"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Supercritical flow over a smooth hump",
    "type": "choice",
    "options": [
      "It increases as the available specific energy decreases",
      "It decreases for exactly the same reason as subcritical flow",
      "It must equal the upstream depth because Q is constant",
      "It must become subcritical at every hump, however small"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "uniform-11-r4",
    "topic": "uniform",
    "prompt": "At fixed flow area, hydraulic radius and slope, a lining change doubles Manning n. Under the SI Manning relation, what happens to discharge?",
    "hint": "For fixed A, R and S, Manning discharge is proportional to 1/n.",
    "explanation": "Q = AR^(2/3)√S/n. Replacing n with 2n therefore gives Qnew = Qold/2; geometry being fixed does not remove roughness dependence.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        9,
        14
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Sensitivity of conveyance to roughness"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Sensitivity of conveyance to roughness",
    "type": "choice",
    "options": [
      "It doubles",
      "It becomes one-quarter of its original value",
      "It becomes one-half of its original value",
      "It stays unchanged because the geometry is fixed"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "uniform-12-r4",
    "topic": "uniform",
    "prompt": "A uniform-flow section must carry Q = 10 m³/s with A = 5 m², R = 0.80 m and n = 0.020 s/m^(1/3). Find the required slope S₀ from the SI Manning equation.",
    "hint": "Rearrange Q = AR^(2/3)√S₀/n and square the result.",
    "explanation": "√S₀ = nQ/[AR^(2/3)]. Thus S₀ = [0.020 × 10/(5 × 0.80^(2/3))]². Result: 0.00215443469 dimensionless.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        14
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Invert Manning to obtain slope"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Invert Manning to obtain slope",
    "type": "numeric",
    "options": null,
    "answer": 0.0021544346900318834,
    "unit": "dimensionless",
    "tolerance": 1.08e-05,
    "calculation": {
      "kind": "requiredManningSlope",
      "n": 0.02,
      "Q": 10,
      "A": 5,
      "R": 0.8
    }
  },
  {
    "id": "uniform-13-r4",
    "topic": "uniform",
    "prompt": "For steady uniform water flow, hydraulic radius R = 0.75 m and S₀ = 0.002. With ρ = 1000 kg/m³ and g = 9.81 m/s², calculate average boundary shear stress τ₀ = ρgRS₀.",
    "hint": "Use hydraulic radius, not flow depth unless those happen to be equal.",
    "explanation": "τ₀ = 1000 × 9.81 × 0.75 × 0.002 = 14.715 N/m². One N/m² is one pascal. Result: 14.715 Pa.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        7
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Uniform-flow boundary shear balance"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Uniform-flow boundary shear balance",
    "type": "numeric",
    "options": null,
    "answer": 14.715,
    "unit": "Pa",
    "tolerance": 0.0736,
    "calculation": {
      "kind": "boundaryShear",
      "rho": 1000,
      "g": 9.81,
      "R": 0.75,
      "S": 0.002
    }
  },
  {
    "id": "uniform-14-r4",
    "topic": "uniform",
    "prompt": "For the hydraulically most efficient trapezoidal section, both geometry and side slope are free to optimize at fixed flow area. Find the optimum side-slope ratio m (horizontal:vertical).",
    "hint": "This is the freely optimized case, not the case where m is prescribed.",
    "explanation": "The lecture optimum is m = 1/√3 = cot 60°. It may be used only when the side slope is a design variable. Result: 0.577350269 dimensionless.",
    "source": {
      "chapter": 3,
      "label": "3",
      "pages": [
        29,
        30
      ],
      "file": "materials/chapter-3.pdf",
      "previewPage": 29,
      "highlightPhrase": "",
      "section": "Freely optimized trapezoidal section"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Freely optimized trapezoidal section",
    "type": "numeric",
    "options": null,
    "answer": 0.5773502691896258,
    "unit": "dimensionless",
    "tolerance": 0.00289,
    "calculation": {
      "kind": "freeTrapezoidSideSlope"
    }
  },
  {
    "id": "gvf-11-r4",
    "topic": "gvf",
    "prompt": "For nonzero discharge with positive resistance, what does the lecture profile classification say about a finite normal depth on a horizontal bed (S₀ = 0)?",
    "hint": "Normal flow requires the bed slope to supply the friction slope.",
    "explanation": "A horizontal bed has no positive downstream bed slope to balance friction in uniform flow. The lecture therefore classifies horizontal beds as unable to sustain standard uniform flow at nonzero discharge.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        9,
        10
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Horizontal-bed normal-depth limit"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Horizontal-bed normal-depth limit",
    "type": "choice",
    "options": [
      "It always equals critical depth",
      "It always equals half the critical depth",
      "It exists independently of resistance at any positive depth",
      "The standard uniform-flow normal depth does not exist"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "gvf-12-r4",
    "topic": "gvf",
    "prompt": "A steep-slope channel has yn < yc. A water depth y lies below both, so y < yn < yc. Which GVF profile designation applies?",
    "hint": "Use S for steep slope and region 3 below the lower reference line.",
    "explanation": "The channel category is steep because yn < yc. Region 3 is below the lower reference depth, here yn. The designation is therefore S3.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        9,
        10,
        13
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Steep-slope region classification"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Steep-slope region classification",
    "type": "choice",
    "options": [
      "S3",
      "S1",
      "S2",
      "M3"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "gvf-13-r4",
    "topic": "gvf",
    "prompt": "At a GVF section, mean V = 2.0 m/s, hydraulic radius R = 1.0 m and Manning n = 0.015 s/m^(1/3). Calculate friction slope Sf using the lecture resistance approximation.",
    "hint": "Use Sf = n²V²/R^(4/3); this need not equal the bed slope.",
    "explanation": "Sf = 0.015² × 2²/1^(4/3) = 0.0009. This is the energy/friction slope at that section. Result: 0.0009 dimensionless.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        3
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 3,
      "highlightPhrase": "",
      "section": "Manning friction slope in GVF"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Manning friction slope in GVF",
    "type": "numeric",
    "options": null,
    "answer": 0.0009,
    "unit": "dimensionless",
    "tolerance": 4.5e-06,
    "calculation": {
      "kind": "gvfFrictionSlope",
      "n": 0.015,
      "V": 2,
      "R": 1
    }
  },
  {
    "id": "gvf-14-r4",
    "topic": "gvf",
    "prompt": "Take x positive downstream, bed slope S₀ = −dz/dx = 0.0015, and local depth gradient dy/dx = 0.0008. Find the positive-downstream water-surface slope Sw = −d(z + y)/dx.",
    "hint": "Depth gradient and water-surface slope differ because the bed elevation also changes.",
    "explanation": "d(z+y)/dx = −S₀ + dy/dx. Therefore Sw = S₀ − dy/dx = 0.0015 − 0.0008 = 0.0007. Result: 0.0007 dimensionless.",
    "source": {
      "chapter": 4,
      "label": "4",
      "pages": [
        4,
        6
      ],
      "file": "materials/chapter-4.pdf",
      "previewPage": 4,
      "highlightPhrase": "",
      "section": "Distinguish bed, depth and water-surface gradients"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Distinguish bed, depth and water-surface gradients",
    "type": "numeric",
    "options": null,
    "answer": 0.0007,
    "unit": "dimensionless",
    "tolerance": 3.5e-06,
    "calculation": {
      "kind": "waterSurfaceSlope",
      "S0": 0.0015,
      "depthGradient": 0.0008
    }
  },
  {
    "id": "jump-11-r4",
    "topic": "jump",
    "prompt": "Why is a hydraulic jump deliberately used downstream of a spillway or sluice gate?",
    "hint": "The lecture identifies the jump as an energy dissipator.",
    "explanation": "The turbulent roller and mixing dissipate mechanical energy. A hydraulic jump is therefore useful for reducing the excess energy of high-speed flow downstream of hydraulic structures.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        2
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 2,
      "highlightPhrase": "",
      "section": "Engineering purpose of a hydraulic jump"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Engineering purpose of a hydraulic jump",
    "type": "choice",
    "options": [
      "To dissipate excess flow energy before the downstream reach",
      "To increase total mechanical energy without an external input",
      "To keep both depth and velocity unchanged across the structure",
      "To eliminate turbulence while conserving specific energy"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "jump-12-r4",
    "topic": "jump",
    "prompt": "Which statement correctly distinguishes hydraulic-jump sequent depths from alternate depths on a loss-free specific-energy curve?",
    "hint": "A real jump has energy dissipation, even when boundary friction is neglected.",
    "explanation": "Sequent depths are the upstream and downstream jump depths related by momentum balance. The downstream specific energy is lower. Alternate depths instead share the same specific energy for a given discharge.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        3,
        8
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 3,
      "highlightPhrase": "",
      "section": "Sequent versus alternate depths"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Sequent versus alternate depths",
    "type": "choice",
    "options": [
      "Sequent depths must have identical specific energy",
      "Sequent depths satisfy the jump momentum relation while specific energy decreases",
      "Alternate depths require a turbulent jump between them",
      "Both pairs are defined only by equal water-surface elevation"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "jump-13-r4",
    "topic": "jump",
    "prompt": "An ideal horizontal rectangular jump has sequent depths y₁ = 0.40 m and y₂ = 1.60 m. With β₁ = β₂ = 1 and g = 9.81 m/s², find unit discharge q from q²/g = y₁y₂(y₁ + y₂)/2.",
    "hint": "Multiply the depth product by g, then take the positive square root.",
    "explanation": "q² = 9.81 × 0.40 × 1.60 × (0.40 + 1.60)/2 = 6.2784 m⁴/s². Take the positive root for discharge magnitude. Result: 2.50567356 m²/s.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        6,
        8
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 6,
      "highlightPhrase": "",
      "section": "Recover unit discharge from sequent depths"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Recover unit discharge from sequent depths",
    "type": "numeric",
    "options": null,
    "answer": 2.5056735621385324,
    "unit": "m²/s",
    "tolerance": 0.0125,
    "calculation": {
      "kind": "jumpUnitDischarge",
      "g": 9.81,
      "y1": 0.4,
      "y2": 1.6
    }
  },
  {
    "id": "jump-14-r4",
    "topic": "jump",
    "prompt": "A horizontal rectangular channel has the same width before and after a steady jump, with y₁ = 0.60 m and y₂ = 1.80 m and no lateral inflow. Calculate the mean-velocity ratio V₂/V₁.",
    "hint": "Use continuity V₁y₁ = V₂y₂, not equality of the velocities.",
    "explanation": "V₂/V₁ = y₁/y₂ = 0.60/1.80 = 1/3. Velocity falls as depth rises while discharge per unit width stays constant. Result: 0.333333333 dimensionless.",
    "source": {
      "chapter": 5,
      "label": "5",
      "pages": [
        6,
        13
      ],
      "file": "materials/chapter-5.pdf",
      "previewPage": 6,
      "highlightPhrase": "",
      "section": "Continuity across a hydraulic jump"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Continuity across a hydraulic jump",
    "type": "numeric",
    "options": null,
    "answer": 0.3333333333333333,
    "unit": "dimensionless",
    "tolerance": 0.00167,
    "calculation": {
      "kind": "jumpVelocityRatio",
      "y1": 0.6,
      "y2": 1.8
    }
  },
  {
    "id": "dimension-1-r4",
    "topic": "dimension",
    "prompt": "Which requirement expresses the principle of dimensional homogeneity?",
    "hint": "Dimensional equality is different from numerical equality.",
    "explanation": "An equation can contain dimensional variables and constants, but terms added together must have the same dimensions. Dimensional consistency is necessary; it does not by itself prove a physical law.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        11
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 11,
      "highlightPhrase": "",
      "section": "Principle of dimensional homogeneity"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Principle of dimensional homogeneity",
    "type": "choice",
    "options": [
      "All variables must have the same numerical value",
      "Every coefficient must equal one",
      "Every variable must be dimensionless before an equation can be written",
      "All additive terms in a physical equation must have the same dimensions"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "dimension-2-r4",
    "topic": "dimension",
    "prompt": "In the M-L-T system used in the lecture table, what are the dimensions of pressure?",
    "hint": "Pressure is force divided by area.",
    "explanation": "Force has dimensions M L T⁻²; dividing by L² gives M L⁻¹ T⁻². Density, force and energy per unit mass have different dimensions.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        24
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 24,
      "highlightPhrase": "",
      "section": "Dimensions of fluid-mechanics quantities"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Dimensions of fluid-mechanics quantities",
    "type": "choice",
    "options": [
      "M L⁻¹ T⁻²",
      "M L T⁻²",
      "L² T⁻²",
      "M L⁻³"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "dimension-3-r4",
    "topic": "dimension",
    "prompt": "A model test has ρ = 1000 kg/m³, V = 0.40 m/s, characteristic length L = 0.050 m and dynamic viscosity μ = 0.001 Pa·s. Calculate Reynolds number Re = ρVL/μ.",
    "hint": "Use dynamic viscosity with density; do not substitute kinematic viscosity in the same expression.",
    "explanation": "Re = 1000 × 0.40 × 0.050/0.001 = 20000. The units cancel to give a dimensionless group. Result: 20000 dimensionless.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        4,
        9,
        10
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 4,
      "highlightPhrase": "",
      "section": "Reynolds number in model testing"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Reynolds number in model testing",
    "type": "numeric",
    "options": null,
    "answer": 20000.0,
    "unit": "dimensionless",
    "tolerance": 100.0,
    "calculation": {
      "kind": "reynolds",
      "rho": 1000,
      "V": 0.4,
      "L": 0.05,
      "mu": 0.001
    }
  },
  {
    "id": "dimension-4-r4",
    "topic": "dimension",
    "prompt": "The lecture defines CF = F/(ρV²L²), without a factor of 1/2. For F = 12 N, ρ = 1000 kg/m³, V = 2.0 m/s and L = 0.50 m, calculate CF using that convention.",
    "hint": "Keep the lecture normalization; do not insert a different drag-coefficient convention.",
    "explanation": "Denominator = 1000 × 2² × 0.50² = 1000 N. CF = 12/1000 = 0.012. Result: 0.012 dimensionless.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        4,
        26,
        27
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 4,
      "highlightPhrase": "",
      "section": "Lecture force-coefficient normalization"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Lecture force-coefficient normalization",
    "type": "numeric",
    "options": null,
    "answer": 0.012,
    "unit": "dimensionless",
    "tolerance": 6e-05,
    "calculation": {
      "kind": "forceCoefficient",
      "F": 12,
      "rho": 1000,
      "V": 2,
      "L": 0.5
    }
  },
  {
    "id": "dimension-5-r4",
    "topic": "dimension",
    "prompt": "Which property must a valid set of repeating variables have in Buckingham analysis?",
    "hint": "The repeating variables must supply independent dimensional information.",
    "explanation": "The lecture requires repeating variables to be dimensionally independent. Adding a nonrepeating variable then permits a dimensionless product. Choosing the plotted output as a repeating variable is discouraged.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        15,
        16
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 15,
      "highlightPhrase": "",
      "section": "Select independent repeating variables"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Select independent repeating variables",
    "type": "choice",
    "options": [
      "They must include every dependent output variable",
      "They must all carry identical dimensions",
      "They must each be dimensionless before use",
      "They must not form a dimensionless product among themselves"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "dimension-6-r4",
    "topic": "dimension",
    "prompt": "A process has n = 5 dimensional variables and dimensional rank j = 3. How many independent π groups are predicted by the Buckingham theorem?",
    "hint": "Use k = n − j; j is the independent dimensional rank.",
    "explanation": "k = 5 − 3 = 2 independent dimensionless groups. Result: 2 groups.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        19,
        20
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 19,
      "highlightPhrase": "",
      "section": "Buckingham π-group count"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Buckingham π-group count",
    "type": "numeric",
    "options": null,
    "answer": 2,
    "unit": "groups",
    "tolerance": 0,
    "calculation": {
      "kind": "piGroups",
      "n": 5,
      "rank": 3
    }
  },
  {
    "id": "dimension-7-r4",
    "topic": "dimension",
    "prompt": "In the lecture cantilever example, five variables involve M, L and T, but the dimensional rank is j = 2. How many independent π groups result? Use the given rank rather than the number of dimension symbols.",
    "hint": "The number of independent dimensional combinations can be smaller than the number of dimension symbols.",
    "explanation": "k = n − j = 5 − 2 = 3. The special rank in the beam example is why merely counting M, L and T would give the wrong answer. Result: 3 groups.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        37,
        38,
        39
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 37,
      "highlightPhrase": "",
      "section": "Dimensional rank in the cantilever example"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Dimensional rank in the cantilever example",
    "type": "numeric",
    "options": null,
    "answer": 3,
    "unit": "groups",
    "tolerance": 0,
    "calculation": {
      "kind": "piGroups",
      "n": 5,
      "rank": 2
    }
  },
  {
    "id": "dimension-8-r4",
    "topic": "dimension",
    "prompt": "For Reynolds similarity, a glycerin model has ρm = 1263 kg/m³, μm = 1.5 Pa·s, Lm = 0.10 m and Vm = 0.30 m/s. The water prototype has ρp = 998 kg/m³, μp = 0.001 Pa·s and Lp = 0.001 m. Calculate prototype velocity Vp.",
    "hint": "Set ρmVmLm/μm = ρpVpLp/μp.",
    "explanation": "Rem = 1263 × 0.30 × 0.10/1.5 = 25.26. Vp = 25.26 × 0.001/(998 × 0.001), approximately 0.02531 m/s. Result: 0.0253106212 m/s.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        9,
        10
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Reynolds-matched prototype velocity"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Reynolds-matched prototype velocity",
    "type": "numeric",
    "options": null,
    "answer": 0.02531062124248497,
    "unit": "m/s",
    "tolerance": 0.000127,
    "calculation": {
      "kind": "reynoldsModelVelocity",
      "rhoM": 1263,
      "muM": 1.5,
      "LM": 0.1,
      "VM": 0.3,
      "rhoP": 998,
      "muP": 0.001,
      "LP": 0.001
    }
  },
  {
    "id": "dimension-9-r4",
    "topic": "dimension",
    "prompt": "For the lecture pump-power group Cp = P/(ρΩ³D⁵), take P = 1600 W, ρ = 1000 kg/m³, angular rate Ω = 20 s⁻¹ and D = 0.20 m. Calculate Cp; Ω is already an angular rate, not rpm.",
    "hint": "Cube the angular rate and raise diameter to the fifth power.",
    "explanation": "ρΩ³D⁵ = 1000 × 20³ × 0.20⁵ = 2560 W. Cp = 1600/2560 = 0.625. Result: 0.625 dimensionless.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        29,
        30,
        31
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 29,
      "highlightPhrase": "",
      "section": "Dimensionless pump power"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Dimensionless pump power",
    "type": "numeric",
    "options": null,
    "answer": 0.6249999999999999,
    "unit": "dimensionless",
    "tolerance": 0.00312,
    "calculation": {
      "kind": "pumpPowerCoefficient",
      "P": 1600,
      "rho": 1000,
      "omega": 20,
      "D": 0.2
    }
  },
  {
    "id": "dimension-10-r4",
    "topic": "dimension",
    "prompt": "A pump has Q = 0.020 m³/s, angular rate Ω = 20 s⁻¹ and impeller diameter D = 0.20 m. Find the lecture flow coefficient Cq = Q/(ΩD³).",
    "hint": "Q and ΩD³ must both have dimensions of volume per time.",
    "explanation": "ΩD³ = 20 × 0.20³ = 0.16 m³/s; Cq = 0.020/0.16 = 0.125. Result: 0.125 dimensionless.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        29,
        32
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 29,
      "highlightPhrase": "",
      "section": "Dimensionless pump discharge"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Dimensionless pump discharge",
    "type": "numeric",
    "options": null,
    "answer": 0.12499999999999997,
    "unit": "dimensionless",
    "tolerance": 0.000625,
    "calculation": {
      "kind": "pumpFlowCoefficient",
      "Q": 0.02,
      "omega": 20,
      "D": 0.2
    }
  },
  {
    "id": "dimension-11-r4",
    "topic": "dimension",
    "prompt": "The pump derivation chooses a viscosity π group that is directly proportional to μ and inversely proportional to ρ. Which displayed group has that convention?",
    "hint": "The lecture uses an inverse Reynolds-type group for this pump example.",
    "explanation": "The printed viscosity group is μ/(ρΩD²), which is dimensionless and proportional to μ. Its reciprocal is also a valid dimensionless quantity, but is not the convention requested here.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        32
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 32,
      "highlightPhrase": "",
      "section": "Pump viscosity-group convention"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Pump viscosity-group convention",
    "type": "choice",
    "options": [
      "ρΩD²/μ",
      "μ/(ρΩD²)",
      "μ/(ρΩD)",
      "μΩD²/ρ"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "dimension-12-r4",
    "topic": "dimension",
    "prompt": "Which model alteration would violate geometric similarity with a prototype?",
    "hint": "All three spatial coordinates must share one linear scale ratio.",
    "explanation": "Geometric similarity requires the same linear ratio in every direction and preservation of angles and orientation. Unequal width/depth scales make the model geometrically distorted.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        40
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 40,
      "highlightPhrase": "",
      "section": "Geometric similarity"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Geometric similarity",
    "type": "choice",
    "options": [
      "Scaling every length by the same factor",
      "Keeping corresponding angles equal",
      "Using one length scale for width and a different scale for depth",
      "Keeping the model orientation consistent with the surroundings"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "dimension-13-r4",
    "topic": "dimension",
    "prompt": "A geometrically similar model has length ratio Lm/Lp = 0.10 and time ratio tm/tp = 0.20. Under kinematic similarity, find velocity ratio Vm/Vp.",
    "hint": "Velocity scales as length divided by time.",
    "explanation": "Vm/Vp = (Lm/Lp)/(tm/tp) = 0.10/0.20 = 0.50. Result: 0.5 dimensionless.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        41
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 41,
      "highlightPhrase": "",
      "section": "Kinematic scale ratios"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Kinematic scale ratios",
    "type": "numeric",
    "options": null,
    "answer": 0.5,
    "unit": "dimensionless",
    "tolerance": 0.0025,
    "calculation": {
      "kind": "kinematicVelocityRatio",
      "lengthRatio": 0.1,
      "timeRatio": 0.2
    }
  },
  {
    "id": "dimension-14-r4",
    "topic": "dimension",
    "prompt": "A geometrically similar model matches a prototype length scale but fails to match a dynamically relevant force coefficient. What can be concluded?",
    "hint": "Dynamic similarity requires more than matching shape.",
    "explanation": "The lecture requires appropriate force/pressure coefficients and relevant dimensionless parameters to match, with geometric and kinematic similarity. A shared shape alone does not establish full similarity.",
    "source": {
      "chapter": 6,
      "label": "6",
      "pages": [
        40,
        41
      ],
      "file": "materials/chapter-6.pdf",
      "previewPage": 40,
      "highlightPhrase": "",
      "section": "Dynamic similarity requirements"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Dynamic similarity requirements",
    "type": "choice",
    "options": [
      "Geometric similarity alone has not established dynamic similarity",
      "Matching length automatically guarantees dynamic similarity",
      "Matching length eliminates the need to consider time scales",
      "Every force in the two systems must have the same dimensional value"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "rainfall-1-r4",
    "topic": "rainfall",
    "prompt": "Two neighboring catchments discharge to different outlets. What topographic feature normally separates their surface drainage areas?",
    "hint": "Trace the land that sends surface runoff to each outlet.",
    "explanation": "The lecture delineates a catchment using the ridge/divide on a topographic map. Isohyets describe rainfall, not drainage boundaries.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        11
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 11,
      "highlightPhrase": "",
      "section": "Catchment delineation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Catchment delineation",
    "type": "choice",
    "options": [
      "A drainage divide following the ridge",
      "The channel centerline of either outlet",
      "An arbitrary straight line between rain gauges",
      "A line of equal annual rainfall"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "rainfall-2-r4",
    "topic": "rainfall",
    "prompt": "In a water budget, which quantity is a storage component rather than a transport flux?",
    "hint": "Storage describes an amount held; a flux describes transfer over time.",
    "explanation": "The lecture distinguishes transport components from stored water. Groundwater volume is storage; precipitation, runoff and evaporation represent transfers.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        9,
        13,
        14
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Storage versus flux in hydrology"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Storage versus flux in hydrology",
    "type": "choice",
    "options": [
      "Rainfall entering during an interval",
      "Water held in groundwater storage at an instant",
      "Streamflow leaving during an interval",
      "Evaporation during an interval"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "rainfall-3-r4",
    "topic": "rainfall",
    "prompt": "A uniform storm produces 25 mm of rain over a 2.0 km² catchment. Neglect spatial variation and calculate the rainfall volume over the catchment.",
    "hint": "Convert depth to metres and area to square metres before multiplying.",
    "explanation": "25 mm = 0.025 m and 2.0 km² = 2,000,000 m². Volume = 0.025 × 2,000,000 = 50,000 m³. Result: 50000 m³.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        22
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 22,
      "highlightPhrase": "",
      "section": "Rainfall depth-to-volume conversion"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Rainfall depth-to-volume conversion",
    "type": "numeric",
    "options": null,
    "answer": 50000.0,
    "unit": "m³",
    "tolerance": 250.0,
    "calculation": {
      "kind": "rainfallVolume",
      "depthMM": 25,
      "areaKM2": 2
    }
  },
  {
    "id": "rainfall-4-r4",
    "topic": "rainfall",
    "prompt": "A lake has constant surface area 1.0 km². Over exactly 30 days, mean surface inflow is 0.20 m³/s, outflow is 0.15 m³/s, precipitation is 80 mm and evaporation is 120 mm. With no groundwater exchange, find the change in water-surface elevation; a rise is positive.",
    "hint": "Divide the net stream volume by lake area, then add precipitation depth and subtract evaporation depth.",
    "explanation": "Net stream depth = (0.20 − 0.15) × 30 × 86400/1,000,000 = 0.1296 m. Δh = 0.1296 + 0.080 − 0.120 = +0.0896 m. Result: 0.0896 m.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        13,
        16,
        17
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 13,
      "highlightPhrase": "",
      "section": "Lake water-budget elevation change"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Lake water-budget elevation change",
    "type": "numeric",
    "options": null,
    "answer": 0.08960000000000007,
    "unit": "m",
    "tolerance": 0.000448,
    "calculation": {
      "kind": "lakeLevelChange",
      "Qin": 0.2,
      "Qout": 0.15,
      "days": 30,
      "areaM2": 1000000.0,
      "Pmm": 80,
      "Emm": 120
    }
  },
  {
    "id": "rainfall-5-r4",
    "topic": "rainfall",
    "prompt": "Why is a recording rain gauge preferable to a non-recording totalizer when developing a storm hyetograph?",
    "hint": "A hyetograph needs rainfall amount together with its timing.",
    "explanation": "A total accumulation alone does not specify the storm intensity pattern. Recording gauges provide temporal information from which mass curves and intensity intervals can be obtained.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        23,
        24,
        32
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 23,
      "highlightPhrase": "",
      "section": "Recording versus non-recording gauges"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Recording versus non-recording gauges",
    "type": "choice",
    "options": [
      "It provides time-resolved information needed to obtain rainfall intensity",
      "It automatically converts point rainfall into catchment-average precipitation",
      "It makes a storm total sufficient to determine the time pattern without recording times",
      "It directly supplies the catchment runoff hydrograph without accounting for abstractions"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "rainfall-6-r4",
    "topic": "rainfall",
    "prompt": "For rain-gauge adequacy, coefficient of variation Cv = 15% and allowable error ε = 5%. Using N = (Cv/ε)², find the minimum TOTAL number of gauges. Use the two percentages consistently and round up if necessary.",
    "hint": "The formula gives a total station count, not the number of extra stations.",
    "explanation": "N = (15/5)² = 9. Since this result is already an integer, the required total is nine gauges. Result: 9 gauges.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        28
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 28,
      "highlightPhrase": "",
      "section": "Rain-gauge network adequacy"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Rain-gauge network adequacy",
    "type": "numeric",
    "options": null,
    "answer": 9,
    "unit": "gauges",
    "tolerance": 0,
    "calculation": {
      "kind": "gaugeAdequacy",
      "Cv": 15,
      "error": 5
    }
  },
  {
    "id": "rainfall-7-r4",
    "topic": "rainfall",
    "prompt": "What does the slope of a rainfall mass curve represent over a time interval?",
    "hint": "A mass curve plots cumulative rainfall against time.",
    "explanation": "The change in cumulative depth divided by elapsed time is intensity. Integrating a hyetograph, rather than taking its slope, recovers storm depth.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        32,
        34
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 32,
      "highlightPhrase": "",
      "section": "Interpret a rainfall mass curve"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Interpret a rainfall mass curve",
    "type": "choice",
    "options": [
      "Total catchment area",
      "Groundwater head at the end of the interval",
      "Mean rainfall intensity during that interval",
      "Annual probability of exceedance"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "rainfall-8-r4",
    "topic": "rainfall",
    "prompt": "A rainfall mass curve increases from 12 mm to 30 mm between 14:00 and 14:30. Find the mean intensity over that interval in mm/h.",
    "hint": "Use the increase in cumulative depth and convert 30 minutes to 0.5 hour.",
    "explanation": "Interval depth = 30 − 12 = 18 mm. Mean intensity = 18/0.5 = 36 mm/h. Result: 36 mm/h.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        32
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 32,
      "highlightPhrase": "",
      "section": "Extract intensity from cumulative rainfall"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Extract intensity from cumulative rainfall",
    "type": "numeric",
    "options": null,
    "answer": 36.0,
    "unit": "mm/h",
    "tolerance": 0.18,
    "calculation": {
      "kind": "massCurveIntensity",
      "startDepth": 12,
      "endDepth": 30,
      "hours": 0.5
    }
  },
  {
    "id": "rainfall-9-r4",
    "topic": "rainfall",
    "prompt": "A storm hyetograph plots intensity against time. What physical quantity is represented by the area under its bars?",
    "hint": "Intensity has units of length/time; multiply by time.",
    "explanation": "The area under intensity versus time is Σ(iΔt), a rainfall depth. It is not runoff unless abstractions are separately accounted for.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        34
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 34,
      "highlightPhrase": "",
      "section": "Integrate a hyetograph"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Integrate a hyetograph",
    "type": "choice",
    "options": [
      "Total rainfall depth during the plotted storm",
      "Maximum instantaneous discharge",
      "Mean annual rainfall probability",
      "Catchment infiltration capacity at storm end"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "rainfall-10-r4",
    "topic": "rainfall",
    "prompt": "Three Thiessen polygons have areas 2, 3 and 5 km², with corresponding storm rainfall depths 20, 40 and 60 mm. Calculate the catchment-average precipitation.",
    "hint": "Weight each gauge depth by its polygon area, then divide by total area.",
    "explanation": "P̄ = (2 × 20 + 3 × 40 + 5 × 60)/(2 + 3 + 5) = 460/10 = 46 mm. Result: 46 mm.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        39,
        40
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 39,
      "highlightPhrase": "",
      "section": "Thiessen area-weighted precipitation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Thiessen area-weighted precipitation",
    "type": "numeric",
    "options": null,
    "answer": 46.0,
    "unit": "mm",
    "tolerance": 0.23,
    "calculation": {
      "kind": "weightedRain",
      "areas": [
        2,
        3,
        5
      ],
      "depths": [
        20,
        40,
        60
      ]
    }
  },
  {
    "id": "rainfall-11-r4",
    "topic": "rainfall",
    "prompt": "Two inter-isohyetal belts cover an entire catchment. Their areas are 4 and 6 km², bounded by 20–40 mm and 40–60 mm isohyets respectively. Using the mean of each pair of bounding isohyets, find average catchment rain depth.",
    "hint": "Each belt uses the average of its two contour depths before area weighting.",
    "explanation": "Belt means are (20 + 40)/2 = 30 mm and (40 + 60)/2 = 50 mm. P̄ = (4 × 30 + 6 × 50)/10 = 42 mm. Result: 42 mm.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        44,
        45
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 44,
      "highlightPhrase": "",
      "section": "Isohyetal precipitation averaging"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Isohyetal precipitation averaging",
    "type": "numeric",
    "options": null,
    "answer": 42.0,
    "unit": "mm",
    "tolerance": 0.21,
    "calculation": {
      "kind": "isohyetalMean",
      "areas": [
        4,
        6
      ],
      "bounds": [
        20,
        40,
        60
      ]
    }
  },
  {
    "id": "rainfall-12-r4",
    "topic": "rainfall",
    "prompt": "An annual-maximum rainfall series has N = 24 years. A storm has descending rank m = 5 with no tie. Find the empirical Weibull return period T = (N + 1)/m.",
    "hint": "Use N + 1 in the numerator and rank in the denominator.",
    "explanation": "Estimated exceedance probability P = 5/25 = 0.20. T = 1/P = 25/5 = 5 years; a return period is not a fixed recurrence schedule. Result: 5 years.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        51
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 51,
      "highlightPhrase": "",
      "section": "Weibull plotting position and return period"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Weibull plotting position and return period",
    "type": "numeric",
    "options": null,
    "answer": 5,
    "unit": "years",
    "tolerance": 0.025,
    "calculation": {
      "kind": "weibullReturnPeriod",
      "N": 24,
      "rank": 5
    }
  },
  {
    "id": "rainfall-13-r4",
    "topic": "rainfall",
    "prompt": "A design rainfall has annual exceedance probability 1/50. Assuming independent years and an unchanged probability, find the chance of at least one exceedance in 30 years. Report percent.",
    "hint": "First compute the probability of no exceedance in all 30 years, then take its complement.",
    "explanation": "Risk = 100[1 − (1 − 1/50)^30] = 100[1 − 0.98^30]. The independence and constant-probability assumptions are essential. Result: 45.4515681 %.",
    "source": {
      "chapter": 7,
      "label": "7",
      "pages": [
        55
      ],
      "file": "materials/chapter-7.pdf",
      "previewPage": 55,
      "highlightPhrase": "",
      "section": "Multi-year exceedance risk"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Multi-year exceedance risk",
    "type": "numeric",
    "options": null,
    "answer": 45.45156806175631,
    "unit": "%",
    "tolerance": 0.227,
    "calculation": {
      "kind": "rainRisk",
      "T": 50,
      "years": 30
    }
  },
  {
    "id": "runoff-1-r4",
    "topic": "runoff",
    "prompt": "When converting storm rainfall to direct surface runoff, which item is an abstraction listed in the lecture?",
    "hint": "Abstractions reduce the water immediately available for surface runoff.",
    "explanation": "The listed abstractions include evaporation, transpiration, infiltration and surface detention/storage. Surface runoff is the resulting outflow, not itself an abstraction from rainfall.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        2
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 2,
      "highlightPhrase": "",
      "section": "Abstractions from precipitation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Abstractions from precipitation",
    "type": "choice",
    "options": [
      "Direct surface runoff leaving the catchment",
      "Infiltration into the soil",
      "The rainfall intensity used as input",
      "The total precipitation before any losses"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "runoff-2-r4",
    "topic": "runoff",
    "prompt": "A Class A pan records 8.0 mm/day evaporation and the applicable pan coefficient Cp is 0.70. Estimate lake evaporation using the lecture relation.",
    "hint": "Multiply pan evaporation by the pan coefficient.",
    "explanation": "Elake = CpEpan = 0.70 × 8.0 = 5.6 mm/day. Do not divide by Cp. Result: 5.6 mm/day.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        3
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 3,
      "highlightPhrase": "",
      "section": "Pan-to-lake evaporation correction"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Pan-to-lake evaporation correction",
    "type": "numeric",
    "options": null,
    "answer": 5.6,
    "unit": "mm/day",
    "tolerance": 0.028,
    "calculation": {
      "kind": "panEvap",
      "Cp": 0.7,
      "Epan": 8
    }
  },
  {
    "id": "runoff-3-r4",
    "topic": "runoff",
    "prompt": "Vegetation and atmospheric demand stay the same, but soil moisture becomes insufficient. Which interpretation of PET and AET is appropriate?",
    "hint": "Potential ET assumes enough moisture to meet vegetation needs.",
    "explanation": "The lecture defines PET under adequate moisture and full vegetation cover, while AET is the real evapotranspiration in the actual situation. Moisture shortage can constrain AET below PET.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        4
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 4,
      "highlightPhrase": "",
      "section": "Potential versus actual evapotranspiration"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Potential versus actual evapotranspiration",
    "type": "choice",
    "options": [
      "PET is measured actual ET under all soil-moisture conditions",
      "AET must increase without limit as the soil dries",
      "PET and AET must be equal because vegetation is unchanged",
      "PET represents demand with sufficient moisture; actual ET can be lower when water is limited"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "runoff-4-r4",
    "topic": "runoff",
    "prompt": "What does a lysimeter study estimate using a soil-and-plant tank and a measured water balance?",
    "hint": "The tank contains soil and plants comparable to the surrounding field.",
    "explanation": "The lecture lysimeter maintains or monitors soil-water conditions and measures water additions/losses to estimate evapotranspiration. It is not a rain-frequency or open-channel instrument.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        5
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 5,
      "highlightPhrase": "",
      "section": "Lysimeter purpose"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Lysimeter purpose",
    "type": "choice",
    "options": [
      "Evapotranspiration of the soil-vegetation system",
      "Evaporation from an exposed water pan alone",
      "Rainfall depth collected by an isolated rain gauge",
      "Ponded infiltration capacity alone, with no plant-water balance"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "runoff-5-r4",
    "topic": "runoff",
    "prompt": "During a field-plot water balance, precipitation P = 60 mm, irrigation I = 25 mm, runoff R = 10 mm, increase in soil storage ΔS = 15 mm and drainage loss D = 8 mm. No other exchange occurs. Find ET = P + I − R − ΔS − D.",
    "hint": "A positive increase in storage retains water and must be subtracted from the ET residual.",
    "explanation": "Inputs = 60 + 25 = 85 mm. Measured non-ET uses = 10 + 15 + 8 = 33 mm. ET = 85 − 33 = 52 mm for the same interval. Result: 52 mm.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        7
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Field-plot evapotranspiration budget"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Field-plot evapotranspiration budget",
    "type": "numeric",
    "options": null,
    "answer": 52,
    "unit": "mm",
    "tolerance": 0.26,
    "calculation": {
      "kind": "fieldET",
      "P": 60,
      "I": 25,
      "R": 10,
      "deltaS": 15,
      "D": 8
    }
  },
  {
    "id": "runoff-6-r4",
    "topic": "runoff",
    "prompt": "Why must temperature units be checked before substituting into the lecture empirical ET formulas?",
    "hint": "Read the temperature definition printed beneath each displayed formula.",
    "explanation": "The shown Blaney–Criddle expression defines its mean temperature in °F, while the Thornthwaite slide uses °C. Empirical formulas must be used with their stated units and coefficients.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        8,
        9
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 8,
      "highlightPhrase": "",
      "section": "Unit conventions in empirical ET formulas"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Unit conventions in empirical ET formulas",
    "type": "choice",
    "options": [
      "Temperature has no effect in any empirical ET formula",
      "A numerical temperature is identical in °C and °F",
      "The displayed Blaney–Criddle and Thornthwaite forms specify different temperature units",
      "Using either unit is valid without changing empirical coefficients"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "runoff-7-r4",
    "topic": "runoff",
    "prompt": "For a brief unponded interval, rainfall intensity i = 0.80 cm/h and soil infiltration capacity fp = 1.50 cm/h. With no surface-water supply other than rainfall, calculate actual infiltration rate f.",
    "hint": "Actual infiltration cannot exceed the rainfall water supply when there is no ponding.",
    "explanation": "Since i < fp, actual infiltration is rainfall-limited: f = min(i, fp) = 0.80 cm/h. Capacity is a maximum, not necessarily the actual rate. Result: 0.8 cm/h.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        10,
        11
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 10,
      "highlightPhrase": "",
      "section": "Rainfall-limited infiltration"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Rainfall-limited infiltration",
    "type": "numeric",
    "options": null,
    "answer": 0.8,
    "unit": "cm/h",
    "tolerance": 0.004,
    "calculation": {
      "kind": "infiltration",
      "i": 0.8,
      "fp": 1.5
    }
  },
  {
    "id": "runoff-8-r4",
    "topic": "runoff",
    "prompt": "During 0.60 h, constant rainfall intensity is 2.50 cm/h and infiltration capacity is 1.00 cm/h. Assume no change in surface detention and no other loss. Find rainfall-excess depth available for surface runoff.",
    "hint": "Excess rate is i − fp when rainfall exceeds infiltration capacity; multiply by duration.",
    "explanation": "Excess depth = (2.50 − 1.00) × 0.60 = 0.90 cm. This simplified balance assumes all excess leaves as direct surface runoff. Result: 0.9 cm.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        10,
        11
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 10,
      "highlightPhrase": "",
      "section": "Capacity-limited rainfall excess"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Capacity-limited rainfall excess",
    "type": "numeric",
    "options": null,
    "answer": 0.8999999999999999,
    "unit": "cm",
    "tolerance": 0.0045,
    "calculation": {
      "kind": "rainExcess",
      "i": 2.5,
      "phi": 1,
      "t": 0.6
    }
  },
  {
    "id": "runoff-9-r4",
    "topic": "runoff",
    "prompt": "When using a constant φ-index with a rainfall hyetograph, which intervals contribute direct-runoff depth?",
    "hint": "The excess contribution is max(i − φ, 0) times the interval duration.",
    "explanation": "Intervals at or below φ have zero rainfall excess in this index model. Including their negative i − φ values would incorrectly reduce direct runoff.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        14,
        15
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Interpret the φ-index excess threshold"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Interpret the φ-index excess threshold",
    "type": "choice",
    "options": [
      "All intervals, even if i is less than φ",
      "Only intervals whose intensity exceeds φ",
      "Only intervals whose intensity is below φ",
      "Only the single interval with the maximum intensity"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "runoff-10-r4",
    "topic": "runoff",
    "prompt": "Four consecutive 0.50-hour rainfall intervals have intensities 0.5, 2.0, 3.0 and 0.5 cm/h. Observed direct-runoff depth is 1.50 cm. Find the constant φ-index satisfying R = Σmax(i − φ, 0)Δt.",
    "hint": "Try the two central intervals as the excess-producing intervals, then verify the threshold.",
    "explanation": "The two central intervals contain (2 + 3) × 0.5 = 2.5 cm over 1 h. φ = (2.5 − 1.5)/1 = 1 cm/h. The outer intensities 0.5 are below φ, while 2 and 3 exceed it, so the assumption is consistent. Result: 1 cm/h.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        15,
        17,
        18,
        19
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 15,
      "highlightPhrase": "",
      "section": "Solve and validate a φ-index"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Solve and validate a φ-index",
    "type": "numeric",
    "options": null,
    "answer": 1,
    "unit": "cm/h",
    "tolerance": 0.005,
    "calculation": {
      "kind": "phiIndex",
      "intensities": [
        0.5,
        2,
        3,
        0.5
      ],
      "durations": [
        0.5,
        0.5,
        0.5,
        0.5
      ],
      "runoff": 1.5
    }
  },
  {
    "id": "runoff-11-r4",
    "topic": "runoff",
    "prompt": "Rainfall intervals have intensities 1.0, 3.0 and 2.0 cm/h and durations 0.25, 0.50 and 1.00 h respectively. For φ = 1.50 cm/h, calculate total direct-runoff depth using the φ-index model.",
    "hint": "Apply the zero floor separately to every interval before multiplying by its own duration.",
    "explanation": "R = 0 × 0.25 + (3 − 1.5) × 0.50 + (2 − 1.5) × 1.00 = 0 + 0.75 + 0.50 = 1.25 cm. Result: 1.25 cm.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        14,
        15
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Integrate rainfall excess over unequal intervals"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Integrate rainfall excess over unequal intervals",
    "type": "numeric",
    "options": null,
    "answer": 1.25,
    "unit": "cm",
    "tolerance": 0.00625,
    "calculation": {
      "kind": "rainExcessVariable",
      "intensities": [
        1,
        3,
        2
      ],
      "durations": [
        0.25,
        0.5,
        1
      ],
      "phi": 1.5
    }
  },
  {
    "id": "runoff-12-r4",
    "topic": "runoff",
    "prompt": "What distinction does the lecture make when introducing the W-index as a refinement of the φ-index?",
    "hint": "Read the role of Ia in the W-index expression.",
    "explanation": "The W-index separates initial losses Ia before averaging the remaining loss. A time convention must still be specified; the lecture wording and final worked example use different duration conventions, so they must not be silently interchanged.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        14,
        16
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 14,
      "highlightPhrase": "",
      "section": "Initial losses and W-index interpretation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Initial losses and W-index interpretation",
    "type": "choice",
    "options": [
      "Initial losses are separated from total abstractions in the W-index numerator",
      "The W-index always has units of depth rather than rate",
      "The W-index is the maximum instantaneous runoff intensity",
      "The W-index eliminates the need to state an averaging duration"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "runoff-13-r4",
    "topic": "runoff",
    "prompt": "Use the final worked-slide full-storm convention W = (P − R − Ia)/t, where t is explicitly the ENTIRE storm duration. If P = 8.0 cm, R = 3.4 cm, initial loss Ia = 0.4 cm and t = 3.0 h, calculate W.",
    "hint": "Subtract both runoff and initial loss before dividing by the stated full duration.",
    "explanation": "W = (8.0 − 3.4 − 0.4)/3.0 = 1.4 cm/h. This question explicitly uses the full-storm averaging convention of the final example, not an unspecified excess-rainfall duration. Result: 1.4 cm/h.",
    "source": {
      "chapter": 8,
      "label": "8",
      "pages": [
        16,
        20
      ],
      "file": "materials/chapter-8.pdf",
      "previewPage": 16,
      "highlightPhrase": "",
      "section": "W-index with an explicit duration convention"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "W-index with an explicit duration convention",
    "type": "numeric",
    "options": null,
    "answer": 1.3999999999999997,
    "unit": "cm/h",
    "tolerance": 0.007,
    "calculation": {
      "kind": "fullStormW",
      "P": 8,
      "R": 3.4,
      "Ia": 0.4,
      "t": 3
    }
  },
  {
    "id": "groundA-1-r4",
    "topic": "groundA",
    "prompt": "Which statement distinguishes the saturation zone from the aeration zone in the lecture model?",
    "hint": "The distinction concerns pore filling, not whether the material has pores.",
    "explanation": "The lecture aeration zone contains both air and water in its pores; in the saturation zone, pores are completely water filled.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        7,
        8
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Saturated versus unsaturated zones"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Saturated versus unsaturated zones",
    "type": "choice",
    "options": [
      "Aeration-zone pores contain water only and never air",
      "The saturation zone is necessarily above the water table",
      "The saturation-zone pores are completely filled with water",
      "Both zones must have zero pore volume"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-2-r4",
    "topic": "groundA",
    "prompt": "In an unconfined aquifer under the lecture groundwater model, what does the water table represent?",
    "hint": "Zero gauge pressure does not mean zero elevation head.",
    "explanation": "The water table is the upper saturation surface. Pressure there is atmospheric in the ideal unconfined model, but hydraulic head can be nonzero because of elevation above the selected datum.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        9,
        14
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Water-table interpretation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Water-table interpretation",
    "type": "choice",
    "options": [
      "The bottom of every impermeable stratum",
      "The top of the ground surface everywhere",
      "A surface of zero total hydraulic head regardless of datum",
      "The upper surface of the main saturated zone"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-3-r4",
    "topic": "groundA",
    "prompt": "Why can a permeable sand-and-gravel formation be an aquifer in the lecture classification?",
    "hint": "Aquifer classification requires both storage and transmission.",
    "explanation": "The lecture defines an aquifer as a permeable formation containing and transmitting water in economic amounts. Storage alone does not establish a productive aquifer.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        10,
        12
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 10,
      "highlightPhrase": "",
      "section": "Aquifer storage and transmission"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Aquifer storage and transmission",
    "type": "choice",
    "options": [
      "It can both contain water and transmit it in economically useful amounts",
      "It can store water but transmits effectively none of it",
      "It transmits only negligible quantities despite containing water",
      "Its classification depends only on total porosity, irrespective of transmission"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-4-r4",
    "topic": "groundA",
    "prompt": "Which upper boundary distinguishes a typical unconfined aquifer from a confined aquifer in the lecture diagrams?",
    "hint": "Compare the top of the saturated formation in the two diagrams.",
    "explanation": "The unconfined aquifer is bounded above by its water table; a confined aquifer has an overlying confining layer and can have piezometric head above the aquifer top.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        17,
        18,
        19
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 17,
      "highlightPhrase": "",
      "section": "Aquifer confinement"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Aquifer confinement",
    "type": "choice",
    "options": [
      "Its upper saturated boundary must coincide with the ground surface",
      "The unconfined aquifer has a water table rather than an overlying confining layer",
      "Its upper boundary is the impermeable layer forming the aquifer base",
      "Its upper boundary is always a piezometric surface above ground level"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-5-r4",
    "topic": "groundA",
    "prompt": "A local low-permeability lens holds a saturated body above the main regional water table. Which term describes it?",
    "hint": "The key feature is a local saturated body separated from the main groundwater level.",
    "explanation": "The lecture perched aquifer occurs above the main water table where a relatively small impervious or semipervious layer locally supports groundwater.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        21
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 21,
      "highlightPhrase": "",
      "section": "Perched groundwater"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Perched groundwater",
    "type": "choice",
    "options": [
      "The main regional unconfined aquifer itself",
      "A regional confined aquifer beneath the main water table",
      "Perched aquifer",
      "A completely impervious formation that cannot contain the observed groundwater"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-6-r4",
    "topic": "groundA",
    "prompt": "A stream receives groundwater discharge through its bed and banks. Which term used in the lecture applies?",
    "hint": "Identify which system is supplying water to the other.",
    "explanation": "The lecture calls a stream fed by groundwater effluent. An influent stream instead supplies water to groundwater.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        5
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 5,
      "highlightPhrase": "",
      "section": "Stream–groundwater exchange direction"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Stream–groundwater exchange direction",
    "type": "choice",
    "options": [
      "Influent, or losing, stream",
      "A stream with no groundwater exchange",
      "A stream defined solely by rainfall intensity",
      "Effluent, or gaining, stream"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-7-r4",
    "topic": "groundA",
    "prompt": "A well taps a confined aquifer. Ignoring well losses, what head condition permits the well to flow at the ground surface without pumping?",
    "hint": "Water rises toward the piezometric level; compare that level with the outlet elevation.",
    "explanation": "A flowing artesian well requires sufficient piezometric head to rise above its surface outlet. Confinement alone does not guarantee flow at ground level.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        19,
        20
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 19,
      "highlightPhrase": "",
      "section": "Flowing confined-well condition"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Flowing confined-well condition",
    "type": "choice",
    "options": [
      "The piezometric head is above the ground-surface elevation at the well",
      "The head is above the aquifer top but still below the ground surface",
      "The porosity equals zero",
      "The water table is always below the aquifer base"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-8-r4",
    "topic": "groundA",
    "prompt": "At a groundwater point, elevation z = 12.0 m and gauge water pressure p = 49,050 Pa. With ρ = 1000 kg/m³ and g = 9.81 m/s², calculate piezometric head H = z + p/(ρg).",
    "hint": "Convert pressure to a head in metres before adding elevation.",
    "explanation": "Pressure head = 49050/(1000 × 9.81) = 5 m. H = 12 + 5 = 17 m relative to the selected datum. Result: 17 m.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        13,
        14,
        15
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 13,
      "highlightPhrase": "",
      "section": "Calculate piezometric head"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Calculate piezometric head",
    "type": "numeric",
    "options": null,
    "answer": 17,
    "unit": "m",
    "tolerance": 0.085,
    "calculation": {
      "kind": "pressureHead",
      "z": 12,
      "p": 49050,
      "rho": 1000,
      "g": 9.81
    }
  },
  {
    "id": "groundA-9-r4",
    "topic": "groundA",
    "prompt": "A representative soil sample has total bulk volume 0.60 m³ and void volume 0.18 m³. Calculate porosity n as a fraction, not a percentage.",
    "hint": "Porosity uses void volume divided by total bulk volume.",
    "explanation": "n = Vvoid/Vbulk = 0.18/0.60 = 0.30. In percentage notation this is 30%, but the requested answer is the fraction. Result: 0.3 dimensionless.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        25
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 25,
      "highlightPhrase": "",
      "section": "Porosity from measured volumes"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Porosity from measured volumes",
    "type": "numeric",
    "options": null,
    "answer": 0.3,
    "unit": "dimensionless",
    "tolerance": 0.0015,
    "calculation": {
      "kind": "porosity",
      "voidVolume": 0.18,
      "bulkVolume": 0.6
    }
  },
  {
    "id": "groundA-10-r4",
    "topic": "groundA",
    "prompt": "Why does high clay porosity not necessarily imply high aquifer productivity?",
    "hint": "Compare the lecture discussion of sand and clay pore spaces.",
    "explanation": "The lecture explicitly notes that clay may have high porosity but yield little water. Pore size/connectivity and retention affect transmission and drainable water.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        25,
        26
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 25,
      "highlightPhrase": "",
      "section": "Porosity versus usable yield"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Porosity versus usable yield",
    "type": "choice",
    "options": [
      "Every pore in clay is necessarily an open pipe",
      "Porosity measures only the rock-solid volume",
      "Higher porosity always guarantees greater pumping yield regardless of pore characteristics",
      "The ability to transmit and release water is not determined by total porosity alone"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundA-11-r4",
    "topic": "groundA",
    "prompt": "A saturated material has porosity n = 0.35 and specific yield Sy = 0.22, both fractions of bulk volume. Using n = Sy + Sr, calculate specific retention Sr.",
    "hint": "Specific retention is the part of pore water not released by gravity in this partition.",
    "explanation": "Sr = n − Sy = 0.35 − 0.22 = 0.13. Sy and Sr are dimensionless bulk-volume fractions. Result: 0.13 dimensionless.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        30,
        31
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 30,
      "highlightPhrase": "",
      "section": "Specific yield and specific retention"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Specific yield and specific retention",
    "type": "numeric",
    "options": null,
    "answer": 0.12999999999999998,
    "unit": "dimensionless",
    "tolerance": 0.00065,
    "calculation": {
      "kind": "specificRetention",
      "porosity": 0.35,
      "yieldFraction": 0.22
    }
  },
  {
    "id": "groundA-12-r4",
    "topic": "groundA",
    "prompt": "A confined aquifer has storativity S = 0.001 over plan area A = 20,000 m². A uniform piezometric-head decline Δh = 3.0 m occurs. Using released volume ΔV = SAΔh, find the water volume released from storage.",
    "hint": "Storativity is dimensionless; multiply by area and head decline.",
    "explanation": "ΔV = 0.001 × 20,000 × 3.0 = 60 m³. The volume is positive for released water during a decline. Result: 60 m³.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        27,
        33
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 27,
      "highlightPhrase": "",
      "section": "Storativity and released volume"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Storativity and released volume",
    "type": "numeric",
    "options": null,
    "answer": 60.0,
    "unit": "m³",
    "tolerance": 0.3,
    "calculation": {
      "kind": "storageRelease",
      "S": 0.001,
      "A": 20000,
      "headDecline": 3
    }
  },
  {
    "id": "groundA-13-r4",
    "topic": "groundA",
    "prompt": "A confined aquifer is b = 20 m thick and has specific storage Ss = 5.0 × 10⁻⁵ m⁻¹. Using the lecture relation S = bSs for elastic confined storage, calculate storativity S.",
    "hint": "Specific storage has inverse-length units; storativity does not.",
    "explanation": "S = bSs = 20 × 5.0 × 10⁻⁵ = 0.001. The length units cancel; this is not a dimensional comparison between Ss and specific yield. Result: 0.001 dimensionless.",
    "source": {
      "chapter": 9,
      "label": "9",
      "pages": [
        28,
        32,
        33
      ],
      "file": "materials/chapter-9.pdf",
      "previewPage": 28,
      "highlightPhrase": "",
      "section": "Specific storage versus storativity"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Specific storage versus storativity",
    "type": "numeric",
    "options": null,
    "answer": 0.001,
    "unit": "dimensionless",
    "tolerance": 5e-06,
    "calculation": {
      "kind": "confinedStorativity",
      "b": 20,
      "Ss": 5e-05
    }
  },
  {
    "id": "groundB-1-r4",
    "topic": "groundB",
    "prompt": "The lecture defines Darcy (discharge) velocity as Q/A. Which area is A?",
    "hint": "Darcy velocity and pore-water velocity use different effective flow areas.",
    "explanation": "Darcy velocity uses the bulk representative cross-section. Under the lecture idealization, dividing it by porosity gives the mean pore-water velocity.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        3,
        9
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 3,
      "highlightPhrase": "",
      "section": "Darcy velocity definition"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Darcy velocity definition",
    "type": "choice",
    "options": [
      "Only the connected pore-flow area, with the solid portion excluded",
      "The total horizontal recharge area of the catchment",
      "The wetted external surface area of the well casing",
      "The representative total cross-sectional area of the porous medium"
    ],
    "answer": 3,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundB-2-r4",
    "topic": "groundB",
    "prompt": "Why is the piezometric level commonly treated as the total energy line in the lecture groundwater-flow model?",
    "hint": "Consider the V²/(2g) term relative to pressure and elevation head.",
    "explanation": "Negligible velocity head leaves H ≈ z + p/(ρg), which is piezometric head. Both pressure and elevation can remain important.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        4,
        5
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 4,
      "highlightPhrase": "",
      "section": "Negligible groundwater velocity head"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Negligible groundwater velocity head",
    "type": "choice",
    "options": [
      "Groundwater velocities are small, making velocity head negligible",
      "Pressure head can be omitted from every confined-aquifer balance",
      "Elevation head can be omitted whenever the medium is saturated",
      "A nonzero Darcy discharge requires zero total hydraulic gradient"
    ],
    "answer": 0,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundB-3-r4",
    "topic": "groundB",
    "prompt": "For K > 0, what does the minus sign in v = −K dH/dl indicate?",
    "hint": "The sign relates the chosen coordinate direction to the head gradient.",
    "explanation": "Darcy flow is down the hydraulic-head gradient. A negative sign does not mean that conductivity is negative or that flow has a fixed geographical direction.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        7,
        8
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Darcy sign convention"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Darcy sign convention",
    "type": "choice",
    "options": [
      "Hydraulic conductivity itself must be negative",
      "Flow is directed toward decreasing hydraulic head",
      "Flow must always be vertically downward, even against the head gradient",
      "Flow follows decreasing pressure alone, irrespective of elevation head"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundB-4-r4",
    "topic": "groundB",
    "prompt": "For one-dimensional saturated Darcy flow, K = 2.0 × 10⁻⁴ m/s, hydraulic-gradient magnitude i = 0.010 and bulk area A = 30 m². Find positive discharge magnitude Q = KiA.",
    "hint": "Use total cross-sectional area with Darcy velocity.",
    "explanation": "Q = KiA = 2.0 × 10⁻⁴ × 0.010 × 30 = 6.0 × 10⁻⁵ m³/s. Result: 6e-05 m³/s.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        7,
        8
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 7,
      "highlightPhrase": "",
      "section": "Darcy discharge calculation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Darcy discharge calculation",
    "type": "numeric",
    "options": null,
    "answer": 6.000000000000001e-05,
    "unit": "m³/s",
    "tolerance": 3e-07,
    "calculation": {
      "kind": "darcyQ",
      "K": 0.0002,
      "i": 0.01,
      "A": 30
    }
  },
  {
    "id": "groundB-5-r4",
    "topic": "groundB",
    "prompt": "A saturated medium has K = 3.0 × 10⁻⁴ m/s, gradient magnitude i = 0.020 and connected-flow porosity n = 0.30. Under the lecture idealization, calculate mean pore-water velocity va = Ki/n.",
    "hint": "Compute Darcy velocity Ki, then divide by the porosity fraction.",
    "explanation": "v = Ki = 6.0 × 10⁻⁶ m/s. va = v/n = 6.0 × 10⁻⁶/0.30 = 2.0 × 10⁻⁵ m/s. Result: 2e-05 m/s.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        9
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Pore velocity versus Darcy velocity"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Pore velocity versus Darcy velocity",
    "type": "numeric",
    "options": null,
    "answer": 1.9999999999999998e-05,
    "unit": "m/s",
    "tolerance": 1e-07,
    "calculation": {
      "kind": "darcySeepage",
      "K": 0.0003,
      "i": 0.02,
      "p": 0.3
    }
  },
  {
    "id": "groundB-6-r4",
    "topic": "groundB",
    "prompt": "A confined aquifer has uniform hydraulic conductivity K = 4.0 × 10⁻⁴ m/s and saturated thickness b = 15 m. Calculate transmissivity T.",
    "hint": "Use T = Kb with a consistent time unit.",
    "explanation": "T = 4.0 × 10⁻⁴ × 15 = 0.006 m²/s. Transmissivity has area/time units, unlike conductivity. Result: 0.006 m²/s.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        9,
        22
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 9,
      "highlightPhrase": "",
      "section": "Aquifer transmissivity"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Aquifer transmissivity",
    "type": "numeric",
    "options": null,
    "answer": 0.006,
    "unit": "m²/s",
    "tolerance": 3e-05,
    "calculation": {
      "kind": "transmissivity",
      "K": 0.0004,
      "b": 15
    }
  },
  {
    "id": "groundB-7-r4",
    "topic": "groundB",
    "prompt": "Which flow idealization is part of the lecture Dupuit assumption for a gently sloping water table?",
    "hint": "The assumption simplifies the flow direction and its vertical distribution.",
    "explanation": "The lecture assumes small water-table slope and approximately horizontal flow with a simplified uniform velocity through the vertical section. It is an approximation, not a claim that the water table never varies.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        10,
        11
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 10,
      "highlightPhrase": "",
      "section": "Dupuit flow approximation"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Dupuit flow approximation",
    "type": "choice",
    "options": [
      "Vertical velocity dominates and pressure is arbitrary",
      "Flow is approximately horizontal and velocity is treated as uniform through a vertical section",
      "Every water table is perfectly horizontal under every pumping condition",
      "All variations in saturated thickness must be ignored in unconfined flow"
    ],
    "answer": 1,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundB-8-r4",
    "topic": "groundB",
    "prompt": "For steady radial pumping, why does the unconfined Thiem relation contain h₂² − h₁² whereas the confined relation contains b(H₂ − H₁)?",
    "hint": "Compare the cylindrical flow areas 2πrh and 2πrb.",
    "explanation": "Unconfined radial area depends on local saturated height h, so integration gives a difference of squared heights. A fully saturated confined layer retains constant b, giving a linear head difference.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        15,
        21,
        22
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 15,
      "highlightPhrase": "",
      "section": "Confined versus unconfined radial-flow equations"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Confined versus unconfined radial-flow equations",
    "type": "choice",
    "options": [
      "Darcy flow changes from laminar to turbulent solely because the aquifer is confined",
      "The natural logarithm is replaced by a base-10 logarithm in every confined case",
      "The unconfined saturated thickness varies with head, while confined thickness b is treated as constant",
      "Head and depth have no units in the unconfined relation"
    ],
    "answer": 2,
    "unit": "",
    "tolerance": 0,
    "calculation": null
  },
  {
    "id": "groundB-9-r4",
    "topic": "groundB",
    "prompt": "For steady laminar radial flow to a fully penetrating well in a horizontal homogeneous isotropic unconfined aquifer, use K = 2.0 × 10⁻⁴ m/s. At radii r₁ = 20 m and r₂ = 60 m, saturated heights above the impermeable base are h₁ = 10 m and h₂ = 12 m. Find positive pumping magnitude Q = πK(h₂² − h₁²)/ln(r₂/r₁).",
    "hint": "Use saturated heights from the same base and the natural logarithm of the radius ratio.",
    "explanation": "Q = π × 2.0 × 10⁻⁴ × (144 − 100)/ln(3). The outer height exceeds the inner height, so the pumping magnitude is positive. Result: 0.0251644876 m³/s.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        13,
        14,
        15
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 13,
      "highlightPhrase": "",
      "section": "Steady unconfined radial discharge"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Steady unconfined radial discharge",
    "type": "numeric",
    "options": null,
    "answer": 0.02516448763294512,
    "unit": "m³/s",
    "tolerance": 0.000126,
    "calculation": {
      "kind": "unconfinedRadialQ",
      "K": 0.0002,
      "h1": 10,
      "h2": 12,
      "r1": 20,
      "r2": 60
    }
  },
  {
    "id": "groundB-10-r4",
    "topic": "groundB",
    "prompt": "For a fully penetrating well in a steady laminar confined aquifer of constant transmissivity T = 0.003 m²/s, observation heads on one datum are H₁ = 23 m at r₁ = 25 m and H₂ = 25 m at r₂ = 100 m. Assuming a horizontal homogeneous isotropic layer, calculate positive Q = 2πT(H₂ − H₁)/ln(r₂/r₁).",
    "hint": "Use the linear head difference and natural logarithm; T already includes aquifer thickness.",
    "explanation": "Q = 2π × 0.003 × (25 − 23)/ln(4). Do not multiply by thickness again after using transmissivity. Result: 0.0271941609 m³/s.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        19,
        21,
        22
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 19,
      "highlightPhrase": "",
      "section": "Steady confined radial discharge"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Steady confined radial discharge",
    "type": "numeric",
    "options": null,
    "answer": 0.027194160850963163,
    "unit": "m³/s",
    "tolerance": 0.000136,
    "calculation": {
      "kind": "confinedRadialQ",
      "T": 0.003,
      "H1": 23,
      "H2": 25,
      "r1": 25,
      "r2": 100
    }
  },
  {
    "id": "groundB-11-r4",
    "topic": "groundB",
    "prompt": "In a linear confined-aquifer model, three wells acting independently would cause drawdowns of 1.2 m, 0.8 m and 0.4 m at the same observation point. Under the stated superposition assumption, calculate combined drawdown.",
    "hint": "Add the individual drawdowns at the same point; do not average them.",
    "explanation": "s = s₁ + s₂ + s₃ = 1.2 + 0.8 + 0.4 = 2.4 m. This uses a linear response model; simple drawdown addition is not a universal nonlinear unconfined-flow rule. Result: 2.4 m.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        25,
        26,
        27
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 25,
      "highlightPhrase": "",
      "section": "Linear drawdown superposition"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Linear drawdown superposition",
    "type": "numeric",
    "options": null,
    "answer": 2.4,
    "unit": "m",
    "tolerance": 0.012,
    "calculation": {
      "kind": "superposedDrawdown",
      "drawdowns": [
        1.2,
        0.8,
        0.4
      ]
    }
  },
  {
    "id": "groundB-12-r4",
    "topic": "groundB",
    "prompt": "In the lecture unconfined-well example, Q = 0.020 m³/s, initial saturated thickness is 35 m, and drawdowns are 3.6 m at r₁ = 17 m and 2.2 m at r₂ = 48 m. Under the stated steady radial-flow assumptions, calculate K = Qln(r₂/r₁)/[π(h₂² − h₁²)], with h = 35 − s.",
    "hint": "Observation heights are 31.4 and 32.8 m; well diameter is not needed for this part.",
    "explanation": "h₁ = 35 − 3.6 = 31.4 m; h₂ = 35 − 2.2 = 32.8 m. K = 0.020 ln(48/17)/[π(32.8² − 31.4²)], about 7.352 × 10⁻⁵ m/s. Result: 7.35206355e-05 m/s.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        28,
        29,
        30
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 28,
      "highlightPhrase": "",
      "section": "Conductivity from the final unconfined worked example"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Conductivity from the final unconfined worked example",
    "type": "numeric",
    "options": null,
    "answer": 7.352063553532157e-05,
    "unit": "m/s",
    "tolerance": 3.68e-07,
    "calculation": {
      "kind": "unconfinedObservationK",
      "Q": 0.02,
      "r1": 17,
      "r2": 48,
      "initialDepth": 35,
      "s1": 3.6,
      "s2": 2.2
    }
  },
  {
    "id": "groundB-13-r4",
    "topic": "groundB",
    "prompt": "For the final confined-aquifer example, thickness b = 6 m, Q = 0.050 m³/s and K = 0.077 cm/s. Head is H₂ = 13.0 m at r₂ = 120 m. Under the lecture steady confined radial-flow assumptions, find head H₁ on the same datum at r₁ = 50 m: H₁ = H₂ − Qln(r₂/r₁)/(2πKb).",
    "hint": "Convert 0.077 cm/s to 0.00077 m/s before calculating transmissivity.",
    "explanation": "K = 0.00077 m/s and T = Kb = 0.00462 m²/s. H₁ = 13 − 0.050 ln(120/50)/(2π × 0.00462), approximately 11.492 m. The small difference from the slide rounding is covered by the stated tolerance. Result: 11.4920435 m.",
    "source": {
      "chapter": 10,
      "label": "9B",
      "pages": [
        32,
        33
      ],
      "file": "materials/chapter-10.pdf",
      "previewPage": 32,
      "highlightPhrase": "",
      "section": "Head from the final confined worked example"
    },
    "origin": "AI-drafted · original lecture-based extension",
    "newAIDraft": true,
    "verification": "AI-assisted review of cited original lecture text/rendered slides on 2026-12-17; numerical keys checked by formula-specific automated recomputation. Independent human/instructor review pending.",
    "bankVersion": "r4",
    "learningObjective": "Head from the final confined worked example",
    "type": "numeric",
    "options": null,
    "answer": 11.492043538178642,
    "unit": "m",
    "tolerance": 0.0575,
    "calculation": {
      "kind": "confinedObservationHead",
      "H2": 13,
      "Q": 0.05,
      "r2": 120,
      "r1": 50,
      "KcmPerS": 0.077,
      "b": 6
    }
  }
];
export const practiceTopics = chapters.filter(c => questions.some(q => q.topic === c.id));

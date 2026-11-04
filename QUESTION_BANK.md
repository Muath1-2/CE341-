# CE341 question bank — 50-question edition

50 questions, ten per Chapter 1–5. Latest QA: complete parallel wording in open-4-r2; jump-5-r2 now supplies sequent depths to test energy loss directly; jump-10-r3 accepts three-significant-figure rounding with ±0.05 percentage-point tolerance. IDs and original PDF references remain. AI provenance is documented here, not displayed in the student interface. No independent human/instructor approval is claimed.

## open-1-r2 · CORE QUESTION · Existing bank · revised

In the lecture definition of open-channel flow, which feature distinguishes it from a pipe flowing full under pressure?

1. A free surface exposed to atmospheric pressure

2. A hydraulic grade line above the pipe crown

3. A completely filled cross-section with pressure varying along it

4. A pressure surface that is everywhere below atmospheric pressure

Answer: A free surface exposed to atmospheric pressure

Hint: Consider the liquid-air interface.

Explanation: An open channel has a free surface. A full pressurized pipe has no free surface.

Source: materials/chapter-1.pdf, PDF pages [2]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## open-2-r2 · CORE QUESTION · Existing bank · revised

A steady, incompressible stream passes two sections with no lateral inflow or withdrawal. Which continuity condition must hold?

1. A₁ = A₂ even when the cross-section changes

2. V₁ = V₂ even when the flow area changes

3. Q₁/Q₂ = A₁/A₂ when the mean velocities differ

4. Q₁ = Q₂

Answer: Q₁ = Q₂

Hint: Apply conservation of mass.

Explanation: Discharge is conserved: A₁V₁ = A₂V₂. Areas and velocities may differ.

Source: materials/chapter-1.pdf, PDF pages [20]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## open-3-r2 · CORE QUESTION · Existing bank · revised

For A = 3 m² and mean V = 2 m/s, calculate discharge Q.

Answer: 6 m³/s (absolute tolerance ±0.01 m³/s)

Hint: Use Q = AV.

Explanation: Q = AV = 3 × 2 = 6 m³/s. Area times velocity gives volume per time.

Source: materials/chapter-1.pdf, PDF pages [20]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## open-4-r2 · CORE QUESTION · Existing bank · revised

Which statement defines steady flow at a fixed channel section, rather than uniform flow along a reach?

1. Velocity is uniform over the entire cross-section

2. Flow properties at a fixed section do not change with time

3. Flow properties do not change with distance at a particular instant

4. Water depth is equal at every cross-section

Answer: Flow properties at a fixed section do not change with time

Hint: Distinguish time variation from spatial variation.

Explanation: Steady refers to time at a fixed section; uniform refers to variation with distance.

Source: materials/chapter-1.pdf, PDF pages [7]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## open-5-r2 · NEW AI DRAFT · AI-drafted · lecture-based

A steady incompressible flow has b₁ = 4 m, y₁ = 0.75 m and V₁ = 2 m/s. At a second rectangular section b₂ = 2 m and y₂ = 0.5 m. With no lateral flow, calculate V₂.

Answer: 6 m/s (absolute tolerance ±0.01 m/s)

Hint: First obtain upstream Q = b₁y₁V₁; then use V₂ = Q/(b₂y₂).

Explanation: Q = b₁y₁V₁ = 4 × 0.75 × 2 = 6 m³/s. A₂ = 2 × 0.5 = 1 m². V₂ = Q/A₂ = 6 m/s.

Source: materials/chapter-1.pdf, PDF pages [20]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## open-6-r2 · NEW AI DRAFT · AI-drafted · lecture-based

A channel has constant cross-sectional shape, size and bottom slope along its length. A downstream control creates a backwater profile. Which term describes the channel geometry?

1. Uniform, irrespective of the downstream control

2. Steady, irrespective of time-varying inflow

3. Non-prismatic because its water depth may vary

4. Prismatic

Answer: Prismatic

Hint: Look at the geometry along the reach.

Explanation: A prismatic channel has constant cross-sectional geometry and bed slope. This alone does not require uniform flow.

Source: materials/chapter-1.pdf, PDF pages [4]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## open-7-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

When velocity is perfectly uniform over a channel cross-section, what values should the kinetic-energy correction factor α and momentum correction factor β take?

1. α = 1 and β = 1

2. α > 1 while β = 1

3. α = 1 while β > 1

4. α = 0 and β = 0

Answer: α = 1 and β = 1

Hint: The correction factors account for departures from a uniform velocity distribution.

Explanation: With uniform velocity v = V everywhere, α = ∫v³dA/(V³A) = 1 and β = ∫v²dA/(V²A) = 1. The factors correct kinetic-energy and momentum fluxes, respectively.

Source: materials/chapter-1.pdf, PDF pages [14, 15, 16]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## open-8-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

In uniform flow down a channel inclined at θ = 30°, a point is y = 2.0 m below the free surface measured normal to that surface. For ρ = 1000 kg/m³ and g = 9.81 m/s², calculate gauge pressure in kPa.

Answer: 16.9914184 kPa (absolute tolerance ±0.02 kPa)

Hint: For depth measured normal to the inclined free surface, use p = ρgy cosθ. Convert Pa to kPa.

Explanation: p = 1000 × 9.81 × 2 × cos30° = 16991.418 Pa. Divide by 1000: p = 16.991418 kPa. The specified depth is normal depth; the cosine factor must not be omitted.

Source: materials/chapter-1.pdf, PDF pages [17, 18, 19]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## open-9-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

At two steady open-channel sections with small bed slopes and α₁ = α₂ = 1, z₁ = 3.0 m, y₁ = 1.2 m, V₁ = 2 m/s, z₂ = 2.0 m and V₂ = 3 m/s. With head loss hL = 0.15 m and g = 9.81 m/s², find y₂. Both bed elevations use the same datum.

Answer: 1.795158 m (absolute tolerance ±0.005 m)

Hint: Use z₁ + y₁ + V₁²/(2g) = z₂ + y₂ + V₂²/(2g) + hL.

Explanation: H₁ = 3 + 1.2 + 4/19.62 = 4.403874 m. H₂ = H₁ − 0.15 = 4.253874 m. Thus y₂ = 4.253874 − 2 − 9/19.62 = 1.795158 m. Head loss is subtracted from available downstream head.

Source: materials/chapter-1.pdf, PDF pages [21, 25, 26]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## open-10-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

For the baffle-block momentum model on a horizontal apron, take unit discharge q = 2.0 m²/s, upstream depth y₁ = 0.30 m and downstream depth y₂ = 1.20 m. Neglect bed friction, use β₁ = β₂ = 1, ρ = 1000 kg/m³ and g = 9.81 m/s². Find the downstream drag force exerted by water on the block per metre width.

Answer: 3.37825 kN/m (absolute tolerance ±0.01 kN/m)

Hint: Per unit width, F₁ − F₂ − FD = ρq(V₂ − V₁), with F = ρgy²/2 and V = q/y.

Explanation: V₁ = 2/0.30 = 6.666667 m/s; V₂ = 2/1.20 = 1.666667 m/s. F₁ − F₂ = (1000 × 9.81/2)(0.30² − 1.20²) = −6621.75 N/m. FD = −6621.75 − 1000 × 2 × (1.666667 − 6.666667) = 3378.25 N/m = 3.37825 kN/m, acting downstream on the block.

Source: materials/chapter-1.pdf, PDF pages [27, 28, 31, 32]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## energy-1-r2 · CORE QUESTION · Existing bank · revised

With a small bed slope and α = 1, specific energy relative to the bed is:

1. E = y + V²/(2g)

2. E = y/2 + V²/(2g)

3. E = y + V²/g

4. E = y + V/(2g)

Answer: E = y + V²/(2g)

Hint: Add depth head and velocity head.

Explanation: For small bed slope and α = 1, E = y + V²/(2g), expressed in metres of head.

Source: materials/chapter-2.pdf, PDF pages [3]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## energy-2-r2 · CORE QUESTION · Existing bank · revised

For V = 4 m/s and g = 9.81 m/s², calculate velocity head.

Answer: 0.815494393 m (absolute tolerance ±0.005 m)

Hint: Square velocity and divide by 2g.

Explanation: V²/(2g) = 4²/(2 × 9.81) = 0.815494 m. This is a head, not a velocity.

Source: materials/chapter-2.pdf, PDF pages [3]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## energy-3-r2 · CORE QUESTION · Existing bank · revised

Critical flow, under the conventional small-slope α = 1 definition, has:

1. Fr > 1, whenever specific energy is fixed

2. Fr = 1 only when the channel bed slope is zero

3. Fr = 1

4. Fr < 1, at every minimum of bed elevation

Answer: Fr = 1

Hint: Critical separates subcritical and supercritical flow.

Explanation: Critical flow has Fr = 1 and minimum specific energy for a fixed discharge.

Source: materials/chapter-2.pdf, PDF pages [4, 7]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## energy-4-r2 · CORE QUESTION · AI-drafted · lecture-based

For rectangular flow with unit discharge q = 2 m²/s and g = 9.81 m/s², find critical depth.

Answer: 0.741532735 m (absolute tolerance ±0.005 m)

Hint: Use yc = (q²/g)^(1/3).

Explanation: yc = (2²/9.81)^(1/3) = 0.741533 m, assuming α = 1 and small bed slope.

Source: materials/chapter-2.pdf, PDF pages [13]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## energy-5-r2 · NEW AI DRAFT · AI-drafted · lecture-based

A rectangular channel carries Q = 4.8 m³/s at b = 2 m and y = 1.2 m. For α = 1, g = 9.81 m/s² and small bed slope, calculate the specific energy relative to the bed.

Answer: 1.4038736 m (absolute tolerance ±0.005 m)

Hint: Compute A = by and V = Q/A before E = y + V²/(2g).

Explanation: A = by = 2.4 m². V = Q/A = 2 m/s. E = y + V²/(2g) = 1.2 + 4/19.62 = 1.403874 m.

Source: materials/chapter-2.pdf, PDF pages [3]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## energy-6-r2 · NEW AI DRAFT · AI-drafted · lecture-based

At a fixed discharge, two positive depths are obtained from the same specific-energy curve. Which property defines these alternate depths, rather than hydraulic-jump sequent depths?

1. Momentum function, because no energy is dissipated between the two mathematical roots

2. Hydraulic radius, because geometry and discharge are fixed

3. Velocity head, because both roots convey the same discharge

4. Specific energy

Answer: Specific energy

Hint: Use the two branches of the specific-energy curve.

Explanation: Alternate depths share specific energy at a fixed discharge. Do not confuse them with the sequent depths of a hydraulic jump.

Source: materials/chapter-2.pdf, PDF pages [4, 11]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## energy-7-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A trapezoidal channel has bed width b = 4.0 m and side slopes m = 1.5 H:1 V. Its critical depth is yc = 1.70 m. Assuming α = 1 and small bed slope, calculate critical discharge Q using g = 9.81 m/s².

Answer: 38.5788377 m³/s (absolute tolerance ±0.05 m³/s)

Hint: At critical flow, Q²Tc/(gAc³) = 1. For a trapezoid, Ac = (b + myc)yc and Tc = b + 2myc.

Explanation: Ac = (4 + 1.5 × 1.70) × 1.70 = 11.135 m². Tc = 4 + 2 × 1.5 × 1.70 = 9.10 m. Q = √(9.81 × 11.135³/9.10) = 38.578838 m³/s. This reproduces only the discharge part of the lecture example.

Source: materials/chapter-2.pdf, PDF pages [16, 17, 19]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## energy-8-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A symmetric triangular channel is at critical flow with yc = 0.80 m. For α = 1 and small bed slope, find the minimum specific energy Ec.

Answer: 1 m (absolute tolerance ±0.005 m)

Hint: For a triangular section, Ac/Tc = yc/2. Combine Vc² = gAc/Tc with Ec = yc + Vc²/(2g).

Explanation: For a triangular channel, Vc²/(2g) = yc/4. Ec = yc + yc/4 = 1.25yc = 1.25 × 0.80 = 1.00 m. The rectangular factor 1.5 must not be used for a triangular section.

Source: materials/chapter-2.pdf, PDF pages [14, 18, 20]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## energy-9-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A rectangular channel carries unit discharge q = 2.0 m²/s at subcritical depth y₁ = 1.50 m. With g = 9.81 m/s², α = 1 and negligible losses, find the limiting smooth-hump height that makes flow just critical at the crest without changing upstream energy.

Answer: 0.478311385 m (absolute tolerance ±0.005 m)

Hint: Calculate E₁, then yc = (q²/g)^(1/3). The limiting hump height is Δzm = E₁ − 1.5yc.

Explanation: E₁ = 1.50 + 2²/(2 × 9.81 × 1.50²) = 1.590610 m. yc = (4/9.81)^(1/3) = 0.741533 m; Ec = 1.5yc = 1.112299 m. Δzm = E₁ − Ec = 0.478311 m. A larger hump requires an upstream adjustment.

Source: materials/chapter-2.pdf, PDF pages [21, 24, 25, 26]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## energy-10-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

In the lecture hump example, a 2.0 m wide rectangular channel carries Q = 4.80 m³/s at y₁ = 1.60 m. A smooth 0.10 m hump is added. Neglect losses and take α = 1, g = 9.81 m/s². Find the subcritical depth over the crest.

Answer: 1.48079302 m (absolute tolerance ±0.003 m)

Hint: Compute q = Q/b and E₂ = E₁ − 0.10. Solve y₂ + q²/(2gy₂²) = E₂ for the root above yc.

Explanation: q = 4.80/2.0 = 2.40 m²/s. E₁ = 1.60 + 2.40²/(2 × 9.81 × 1.60²) = 1.714679 m; E₂ = 1.614679 m. Solving y₂ + 2.40²/(19.62y₂²) = E₂ for y₂ > yc = 0.837371 m gives y₂ = 1.480793 m. The water-surface elevation change is y₂ + 0.10 − 1.60 = -0.019207 m.

Source: materials/chapter-2.pdf, PDF pages [29, 30, 31]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## uniform-1-r2 · CORE QUESTION · AI-drafted · lecture-based

In steady uniform flow in a prismatic channel:

1. Sw = S₀, while Sf must be greater because friction dissipates energy

2. Sf = Sw, but both must be zero when velocity is constant

3. Sf = Sw = S₀

4. Sf = S₀, but Sw can differ in steady uniform flow

Answer: Sf = Sw = S₀

Hint: The bed, water surface and energy line are parallel.

Explanation: Depth and velocity are constant along the reach, so energy, water surface and bed slopes are equal.

Source: materials/chapter-3.pdf, PDF pages [4]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## uniform-2-r2 · CORE QUESTION · AI-drafted · lecture-based

For flow area A = 6 m² and wetted perimeter P = 7 m, calculate hydraulic radius.

Answer: 0.857142857 m (absolute tolerance ±0.005 m)

Hint: Use R = A/P.

Explanation: R = 6/7 = 0.857143 m. The free-surface width is not included in wetted perimeter.

Source: materials/chapter-3.pdf, PDF pages [7]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## uniform-3-r2 · CORE QUESTION · AI-drafted · lecture-based

Which is Manning’s mean-velocity equation in SI units?

1. V = (1/n)R^(2/3)Sf^(1/2)

2. V = (1/n)R^(1/2)Sf^(2/3)

3. V = nR^(2/3)Sf^(1/2)

4. V = (1/n)R^(2/3)Sf

Answer: V = (1/n)R^(2/3)Sf^(1/2)

Hint: Roughness opposes flow; slope drives flow.

Explanation: In SI units V = R^(2/3)√Sf/n. For uniform flow, Sf = S₀. R is in m, n in s/m^(1/3), V in m/s.

Source: materials/chapter-3.pdf, PDF pages [9, 14]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## uniform-4-r2 · CORE QUESTION · AI-drafted · lecture-based

For A = 6 m², R = 1 m, n = 0.020 s/m^(1/3) and S₀ = 0.0016, find uniform-flow discharge (SI).

Answer: 12 m³/s (absolute tolerance ±0.05 m³/s)

Hint: Use Q = A R^(2/3)√S₀/n.

Explanation: √0.0016 = 0.04. V = (1/0.020) × 1^(2/3) × 0.04 = 2 m/s. Q = 6 × 2 = 12 m³/s.

Source: materials/chapter-3.pdf, PDF pages [9, 14]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## uniform-5-r2 · NEW AI DRAFT · AI-drafted · lecture-based

A rectangular channel has b = 3 m, y = 1 m, n = 0.015 s/m^(1/3) and uniform-flow slope S₀ = 0.001. Calculate Q using the SI Manning formula.

Answer: 4.49915369 m³/s (absolute tolerance ±0.01 m³/s)

Hint: Compute A, wetted P and R = A/P, then apply Manning Q = AR^(2/3)√S₀/n.

Explanation: A = by = 3 m². P = b + 2y = 5 m. R = A/P = 0.6 m. Q = AR^(2/3)√S₀/n = 4.499154 m³/s.

Source: materials/chapter-3.pdf, PDF pages [7, 9, 14]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## uniform-6-r2 · NEW AI DRAFT · AI-drafted · lecture-based

For fixed flow area, roughness and slope, which geometric quantity must be minimized to obtain the hydraulically efficient section with maximum conveyance?

1. Conveyance, to maximize discharge for the same slope

2. Wetted perimeter

3. Top width, irrespective of wetted perimeter

4. Hydraulic radius, while keeping area fixed

Answer: Wetted perimeter

Hint: Consider R = A/P in Manning’s equation.

Explanation: Minimum wetted perimeter maximizes hydraulic radius and conveyance when area, slope and roughness are fixed.

Source: materials/chapter-3.pdf, PDF pages [25]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## uniform-7-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

For steady uniform flow, Chezy coefficient C = 50 m^(1/2)/s, hydraulic radius R = 0.80 m and slope S₀ = 0.0016. Calculate mean velocity V.

Answer: 1.78885438 m/s (absolute tolerance ±0.005 m/s)

Hint: Use Chezy’s V = C√(RS₀).

Explanation: RS₀ = 0.80 × 0.0016 = 0.00128 m. V = 50√0.00128 = 1.788854 m/s. C has units m^(1/2)/s, so C√R has units of velocity.

Source: materials/chapter-3.pdf, PDF pages [7, 8, 10]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## uniform-8-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A wetted perimeter consists of P₁ = 4 m with n₁ = 0.015 and P₂ = 2 m with n₂ = 0.030. Using Horton’s equal-partial-velocity method, find equivalent Manning n in SI units.

Answer: 0.0206006478 s/m^(1/3) (absolute tolerance ±0.0001 s/m^(1/3))

Hint: Use ne = [Σ(Pi ni^(3/2))/ΣPi]^(2/3); do not use a simple arithmetic mean.

Explanation: P = 4 + 2 = 6 m. ne = [(4 × 0.015^(3/2) + 2 × 0.030^(3/2))/6]^(2/3) = 0.02060065 s/m^(1/3). Horton’s method assumes equal mean velocity in each partial area.

Source: materials/chapter-3.pdf, PDF pages [12, 13]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## uniform-9-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A hydraulically efficient rectangular open-channel section must convey flow with fixed cross-sectional area A = 8.0 m². Find its depth y when the wetted perimeter is minimum.

Answer: 2 m (absolute tolerance ±0.005 m)

Hint: For the best rectangular section, b = 2y, so A = 2y².

Explanation: P = b + 2y = A/y + 2y. Setting dP/dy = −A/y² + 2 = 0 gives y = √(A/2) = √(8/2) = 2.00 m. Then b = 4.00 m and R = y/2 = 1.00 m.

Source: materials/chapter-3.pdf, PDF pages [25, 26, 27]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## uniform-10-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A hydraulically efficient trapezoidal section has depth y = 1.00 m and a required side slope m = 1.5 H:1 V. Find the bed width b. The side slope is fixed, as in the constrained worked example.

Answer: 0.605551275 m (absolute tolerance ±0.005 m)

Hint: Use b = 2y[√(1 + m²) − m] for specified m. Do not replace the required side slope by the unconstrained optimum.

Explanation: b = 2 × 1.00[√(1 + 1.5²) − 1.5] = 0.605551 m. The efficient-section relation R = y/2 holds. Because m is prescribed, the separate optimum m = 1/√3 does not apply.

Source: materials/chapter-3.pdf, PDF pages [28, 29, 32, 33, 34]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## gvf-1-r2 · CORE QUESTION · AI-drafted · lecture-based

Gradually varied flow is characterized by:

1. Steady nonuniform flow with appreciable normal acceleration at a short roller

2. Unsteady flow with constant depth along the channel at every instant

3. Steady uniform flow with parallel water surface and energy line

4. Gradual spatial variation of depth in steady nonuniform flow

Answer: Gradual spatial variation of depth in steady nonuniform flow

Hint: Separate uniform, gradually varied and rapidly varied flow.

Explanation: GVF is steady nonuniform flow with gradual changes in water-surface elevation along a prismatic channel.

Source: materials/chapter-4.pdf, PDF pages [2]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## gvf-2-r2 · CORE QUESTION · AI-drafted · lecture-based

The GVF analysis excludes regions of high water-surface curvature. Which pressure-distribution assumption does this exclusion support?

1. Nonhydrostatic because any spatial velocity change gives large normal acceleration

2. Uniform pressure over the entire wetted cross-section

3. Approximately hydrostatic

4. Hydrostatic only when Sf = S₀

Answer: Approximately hydrostatic

Hint: Small streamline curvature gives small normal acceleration.

Explanation: Gradual surface curvature permits approximately hydrostatic pressure. Regions with high curvature are excluded.

Source: materials/chapter-4.pdf, PDF pages [3]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## gvf-3-r2 · CORE QUESTION · AI-drafted · lecture-based

In GVF, the slope used in Manning’s resistance equation is:

1. The arithmetic mean of S₀ and Sw without checking the energy gradient

2. Energy slope Sf

3. Bed slope S₀, even where the surface profile changes

4. Water-surface slope Sw for every subcritical profile

Answer: Energy slope Sf

Hint: Energy dissipation determines the resistance slope.

Explanation: Use Sf in the resistance relation. Bed, water-surface and energy slopes generally differ in GVF.

Source: materials/chapter-4.pdf, PDF pages [2, 3]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## gvf-4-r2 · CORE QUESTION · AI-drafted · lecture-based

With downstream x, S₀ = 0.002, Sf = 0.001 and Fr = 0.5, find dy/dx using small-slope GVF theory (α = 1). Give your answer to at least 3 significant figures.

Answer: 0.00133333333 m/m (absolute tolerance ±1e-05 m/m)

Hint: Use dy/dx = (S₀ − Sf)/(1 − Fr²).

Explanation: Numerator = 0.002 − 0.001 = 0.001. Denominator = 1 − 0.5² = 0.75. dy/dx = 0.00133333 m/m; depth increases downstream.

Source: materials/chapter-4.pdf, PDF pages [4, 5, 6]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## gvf-5-r2 · NEW AI DRAFT · AI-drafted · lecture-based

A mild-slope channel has normal depth yn > yc. At y > yn, the profile is:

1. M2

2. M3

3. S1

4. M1

Answer: M1

Hint: M identifies mild slope; region 1 lies above both reference depths.

Explanation: For a mild slope, yn > yc. Above yn and yc is region 1, giving an M1 profile.

Source: materials/chapter-4.pdf, PDF pages [9, 10]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## gvf-6-r2 · NEW AI DRAFT · AI-drafted · lecture-based

For S₀ = 0.001, Sf = 0.003, Fr = 2 and downstream x, calculate dy/dx (small slope, α = 1). Give your answer to at least 3 significant figures.

Answer: 0.000666666667 m/m (absolute tolerance ±1e-05 m/m)

Hint: Both numerator and denominator are negative.

Explanation: dy/dx = (0.001 − 0.003)/(1 − 2²) = (−0.002)/(−3) = 0.000666667 m/m. Depth increases downstream.

Source: materials/chapter-4.pdf, PDF pages [4, 5, 6, 13]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## gvf-7-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

In the worked GVF example, the normal depth is about 0.426 m, critical depth is 0.243 m and observed depth is 0.300 m. Which profile type applies?

1. S2

2. M1

3. M2

4. M3

Answer: M2

Hint: First compare normal and critical depth to determine slope category; then locate the observed depth.

Explanation: yn = 0.426 > yc = 0.243 m, so the channel is mild. Since yn > y = 0.300 > yc, the flow is in region 2: M2. This is the classification in the lecture’s worked Example 4.1.

Source: materials/chapter-4.pdf, PDF pages [9, 15, 18, 19]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## gvf-8-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

For a GVF calculation approaching critical depth with S₀ − Sf nonzero, the denominator 1 − Fr² tends to zero. How should the resulting very steep mathematical gradient be interpreted?

1. It proves the real water surface must be exactly vertical

2. It identifies a near-critical region where the GVF approximation must be ended or started a short distance away

3. It means the flow has become uniform with zero surface gradient

4. It means boundary roughness can be omitted without checking

Answer: It identifies a near-critical region where the GVF approximation must be ended or started a short distance away

Hint: The lecture calls the critical-depth endpoint only indicative; the gradually varied assumption is not valid in the high-curvature region.

Explanation: As Fr approaches 1, the GVF equation becomes singular unless its numerator also vanishes. The lecture explicitly cautions that actual curvature is high near critical-depth endpoints, violating GVF assumptions; a computed vertical tangent is not a literal physical prediction.

Source: materials/chapter-4.pdf, PDF pages [3, 6, 14]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## gvf-9-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A constant-width rectangular channel changes from a mild upstream reach to a steep downstream reach. Flow approaches normal conditions far from the junction, with no backwater or hydraulic jump. Which profile pair passes through critical flow near the slope break?

1. M3 upstream and S3 downstream

2. M2 upstream and S2 downstream

3. M2 upstream and an unchanged uniform mild-channel depth downstream

4. M1 upstream and S1 downstream

Answer: M2 upstream and S2 downstream

Hint: Compare the normal and critical depths in each reach: the mild upstream flow draws down toward critical depth, then becomes supercritical in the steep reach.

Explanation: An M2 drawdown profile approaches critical flow from the mild reach. An S2 profile then carries supercritical flow above the steep reach’s normal depth. The near-critical transition itself is outside ordinary GVF validity.

Source: materials/chapter-4.pdf, PDF pages [14, 15, 24, 25]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## gvf-10-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

In steady open-channel flow from a steep reach to a mild reach, does the change in bed slope alone force a hydraulic jump to occur exactly at the junction?

1. No jump can occur because the entire system must remain gradually varied

2. Its position is determined by critical depth alone, independently of the downstream control

3. Yes; a change in bed slope fixes the jump at one point in every case

4. No; downstream depth conditions can place the jump upstream or downstream of the break

Answer: No; downstream depth conditions can place the jump upstream or downstream of the break

Hint: A slope change alone does not prescribe a unique downstream water depth. Consider how the downstream control affects the connection between the two flow regimes.

Explanation: Depending on downstream depth and control conditions, the connection may require a jump in the steep reach or in the mild reach. The slope change alone does not fix the jump at the junction. A hydraulic jump is rapidly varied and cannot be represented by one smooth GVF curve.

Source: materials/chapter-4.pdf, PDF pages [20, 21, 22, 25]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## jump-1-r2 · CORE QUESTION · Existing bank · revised

A hydraulic jump typically changes flow from:

1. Supercritical to a deeper state with unchanged specific energy

2. Subcritical to a deeper state with conserved velocity head

3. Supercritical to subcritical

4. Subcritical to supercritical with a decrease in depth

Answer: Supercritical to subcritical

Hint: The fast shallow stream becomes slower and deeper.

Explanation: A hydraulic jump connects supercritical upstream flow to subcritical downstream flow, dissipating mechanical energy.

Source: materials/chapter-5.pdf, PDF pages [2, 3]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## jump-2-r2 · CORE QUESTION · Existing bank · revised

Why is boundary friction often neglected in a simplified short hydraulic-jump control volume?

1. Uniform flow makes the boundary shear stress exactly zero

2. It is secondary relative to momentum effects

3. Hydrostatic pressure forces cancel for unequal sequent depths

4. The energy loss is zero when the bed is horizontal

Answer: It is secondary relative to momentum effects

Hint: Consider the short control-volume length.

Explanation: For a short jump, boundary friction is commonly secondary. This is a modeling assumption, not a claim that water is inviscid.

Source: materials/chapter-5.pdf, PDF pages [5]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## jump-3-r2 · CORE QUESTION · Existing bank · revised

For a rectangular channel, unit discharge q is:

1. Vy

2. Qy/b

3. Vb

4. Q/(by)

Answer: Vy

Hint: Apply continuity per unit width.

Explanation: q = Q/b = Vy, in m²/s. Discharge Q has units of m³/s.

Source: materials/chapter-5.pdf, PDF pages [6]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## jump-4-r2 · CORE QUESTION · AI-drafted · lecture-based

In an ideal horizontal rectangular jump, y₁ = 0.5 m and Fr₁ = 3. Find sequent depth y₂ (β₁ = β₂ = 1).

Answer: 1.88600094 m (absolute tolerance ±0.005 m)

Hint: Use y₂/y₁ = (√(1 + 8Fr₁²) − 1)/2.

Explanation: Depth ratio = (√73 − 1)/2 = 3.772002. y₂ = 0.5 × 3.772002 = 1.886001 m.

Source: materials/chapter-5.pdf, PDF pages [6, 7]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## jump-5-r2 · NEW AI DRAFT · AI-drafted · lecture-based

For an ideal horizontal rectangular hydraulic jump, the sequent depths are y₁ = 0.500 m and y₂ = 1.886 m. With α = β = 1, calculate the energy loss ΔE.

Answer: 0.705859082 m (absolute tolerance ±0.005 m)

Hint: Use the two given sequent depths in ΔE = (y₂ − y₁)³/(4y₁y₂). The result is a head loss in metres.

Explanation: ΔE = (1.886 − 0.500)³/(4 × 0.500 × 1.886) = 0.705859 m of head. The sequent depths are supplied, so no Froude-number calculation is required.

Source: materials/chapter-5.pdf, PDF pages [6, 7, 8]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## jump-6-r2 · NEW AI DRAFT · AI-drafted · lecture-based

For a short jump in a horizontal rectangular channel, take β₁ = β₂ = 1 and neglect boundary friction. Which function is equated to calculate the sequent depths despite energy dissipation?

1. Total mechanical head despite turbulence in the roller

2. Momentum function

3. Specific energy because the channel is horizontal

4. Velocity head because discharge is unchanged

Answer: Momentum function

Hint: A jump dissipates energy.

Explanation: With negligible external longitudinal force, the momentum function is equal across the jump. Specific energy decreases.

Source: materials/chapter-5.pdf, PDF pages [4, 5, 6, 8]

Rechecked against cited original PDF pages on 2026-11-03; numerical answers independently recomputed in QA. Human instructor review pending.

## jump-7-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

Using the lecture’s jump classification, which category corresponds to upstream Froude number Fr₁ = 6.0?

1. Undular jump

2. Weak jump

3. Oscillating jump

4. Steady, well-developed jump

Answer: Steady, well-developed jump

Hint: The lecture assigns the steady-jump category to 4.5 < Fr₁ ≤ 9.0.

Explanation: Fr₁ = 6.0 lies in 4.5 < Fr₁ ≤ 9.0, so it is the lecture’s steady, well-developed jump category. This is a classification term, not a claim that all turbulent fluctuations vanish.

Source: materials/chapter-5.pdf, PDF pages [9, 10, 11, 13]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## jump-8-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

A rectangular hydraulic jump has sequent depths y₁ = 0.40 m and y₂ = 1.60 m. Estimate its length using the lecture’s empirical Elevatorski relation Lj = 6.9(y₂ − y₁).

Answer: 8.28 m (absolute tolerance ±0.02 m)

Hint: Calculate jump height y₂ − y₁, then multiply by 6.9. Treat the result as an empirical length estimate.

Explanation: Jump height Hj = 1.60 − 0.40 = 1.20 m. Lj = 6.9 × 1.20 = 8.28 m. The numerical coefficient is an empirical estimate, not an exact conservation law.

Source: materials/chapter-5.pdf, PDF pages [12, 13]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## jump-9-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

Downstream of a horizontal rectangular hydraulic jump, Q = 5.0 m³/s, channel width b = 2.0 m and depth y₂ = 1.50 m. Calculate downstream Froude number Fr₂ using g = 9.81 m/s². Give your answer to at least 3 significant figures.

Answer: 0.434478826 dimensionless (absolute tolerance ±0.002 dimensionless)

Hint: Compute V₂ = Q/(by₂), then Fr₂ = V₂/√(gy₂).

Explanation: A₂ = 2.0 × 1.50 = 3.00 m². V₂ = 5.0/3.00 = 1.666667 m/s. Fr₂ = 1.666667/√(9.81 × 1.50) = 0.434479, confirming subcritical downstream flow. This uses the downstream checks requested in the final worked application.

Source: materials/chapter-5.pdf, PDF pages [6, 7, 14, 15, 17]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.

## jump-10-r3 · NEW AI DRAFT · AI-drafted · original lecture-based extension

For an ideal horizontal rectangular jump, sequent depths are y₁ = 0.50 m and y₂ = 1.50 m, and upstream specific energy is E₁ = 2.00 m. Calculate the percentage of upstream specific energy dissipated, using α = β = 1.

Answer: 16.6666667 % (absolute tolerance ±0.05 %)

Hint: First use ΔE = (y₂ − y₁)³/(4y₁y₂), then calculate 100ΔE/E₁.

Explanation: ΔE = (1.50 − 0.50)³/(4 × 0.50 × 1.50) = 1/3 m. Percentage dissipated = 100 × (1/3)/2.00 = 16.666667%. The given E₁ is consistent with these ideal sequent depths; E₂ = 1.666667 m.

Source: materials/chapter-5.pdf, PDF pages [8, 13, 14, 17]

AI-assisted review of the actual PDF text and cited rendered slides; formula-specific numerical QA where applicable. Independent human/instructor verification pending.
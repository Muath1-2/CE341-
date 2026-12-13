// Study explanations based on the supplied original PDFs. Pages are PDF pages.
// These notes complement, and never replace, the original slides.
import {additionalReadingNotes} from './reading-notes-extra.js';
export const readingNotes={...additionalReadingNotes,
 open:{chapter:1,concepts:[
 ['Free surface','Open-channel flow has a free surface; in the usual water/air application the surface pressure is atmospheric.',[2,3]],
 ['Geometry and flow classification','Prismatic describes constant channel geometry and bed slope. Steady describes no time variation at a fixed section; uniform describes no spatial variation along a reach. These are different properties.',[4,7,8]],
 ['Energy and momentum','Use mean velocity in continuity. Nonuniform cross-sectional velocity is accounted for by energy factor α and momentum factor β. Energy losses and external forces require different balances.',[14,15,16,20,21,27,28]]
 ],formulas:[
 ['Continuity','Q = AV; A₁V₁ = A₂V₂','Q: discharge (m³/s); A: flow area (m²); V: mean velocity (m/s).','Steady incompressible flow without lateral additions or withdrawals.',[20]],
 ['Total energy head','H = z + y + αV²/(2g); H₁ = H₂ + hL','H: total head; z: bed elevation; y: depth; hL: head loss (all m). α: kinetic-energy correction (dimensionless); g: gravitational acceleration (9.81 m/s²).','Small bed slopes; z uses a common datum. Include head loss hL in the flow direction.',[21,25,26]],
 ['Pressure on an inclined channel','p = ρgy cos θ','p: gauge pressure (Pa); ρ: water density (kg/m³); y: normal distance below surface (m); g: gravitational acceleration (m/s²); θ: channel inclination (consistent calculator angle mode).','Uniform straight inclined flow with depth measured normal to the free surface. For a small slope, cos θ ≈ 1.',[17,18,19]]
 ],mistakes:[['Equating steady with uniform','A steady backwater profile can vary with distance.',[7,8]],['Using width instead of area','For a rectangle A = by, then Q = AV. Keep m² and m³/s distinct.',[20]],['Ignoring losses or correction factors','State assumptions before setting α or β to 1, or hL to zero.',[14,16,21,27]]]},
 energy:{chapter:2,concepts:[
 ['Specific energy','Specific energy is mechanical energy head relative to the local channel bed, expressed in metres in the hydraulic equations.',[3]],
 ['Critical and alternate depths','For fixed discharge, specific energy reaches a minimum at critical depth. Above this minimum, two alternate depths can have the same energy. Alternate depths are not hydraulic-jump sequent depths.',[4,6,7,11]],
 ['Channel geometry and humps','The critical condition depends on section geometry and discharge. A smooth bed rise reduces available specific energy; choking occurs when the available energy reaches its critical minimum.',[16,18,21,24,25,26]]
 ],formulas:[
 ['Specific energy','E = y + αV²/(2g)','E: specific energy head (m); y: depth (m); V: mean velocity (m/s); g: gravitational acceleration (m/s²); α: energy correction (dimensionless).','Small bed slopes. The common lecture simplification takes α = 1.',[3]],
 ['General critical condition','Q²T/(gA³) = 1; Fr = V/√(gD), D = A/T','Q: discharge (m³/s); T: surface width (m); A: flow area (m²); D: hydraulic depth (m); V: mean velocity (m/s); Fr: Froude number (dimensionless); g: gravitational acceleration (m/s²).','Small slopes and α = 1; use the actual section geometry.',[6,7,16,17]],
 ['Rectangular critical flow','q = Q/b; yc = (q²/g)^(1/3); Ec = 3yc/2','q: discharge per unit width (m²/s); Q: discharge (m³/s); b: bed width (m); yc: critical depth (m); Ec: minimum specific energy (m); g: m/s².','Rectangular section, small slopes, α = 1. The 3/2 factor does not apply to every cross-section.',[13,14]],
 ['Limiting smooth hump','Δzmax = E₁ − Ec','Δzmax: limiting bed rise; E₁: upstream specific energy; Ec: critical specific energy (all m).','Negligible losses and unchanged upstream energy. Above this rise the upstream flow must adjust.',[21,24,25,26]]
 ],mistakes:[['Using the rectangular formula for every shape','For nonrectangular channels calculate A and T; triangular critical energy is 1.25yc under the stated assumptions.',[14,16,18]],['Choosing the wrong energy root','Check whether the physical flow is subcritical or supercritical before selecting an alternate depth.',[4,29,30,31]],['Confusing head and energy per mass','The equations used here express head in metres; keep velocity head V²/(2g) in metres.',[3]]]},
 uniform:{chapter:3,concepts:[
 ['Steady uniform flow','Depth, flow area and mean velocity are constant along a prismatic reach; bed, water-surface and energy slopes coincide.',[4]],
 ['Hydraulic radius and resistance','Hydraulic radius is flow area divided by wetted perimeter. Chezy and Manning relate resistance, geometry and slope to mean velocity.',[7,8,9,10]],
 ['Roughness and efficient sections','Composite roughness methods have their own assumptions. With area, roughness and slope fixed, a hydraulically efficient section minimizes wetted perimeter.',[12,13,25,26,28,29]]
 ],formulas:[
 ['Hydraulic radius','R = A/P','R: hydraulic radius (m); A: flow area (m²); P: wetted perimeter (m).','P includes the boundary in contact with water, not the free surface.',[7]],
 ['Manning in SI','V = R^(2/3)√Sf/n; Q = AV','V: mean velocity (m/s); Q: discharge (m³/s); A: flow area (m²); R: hydraulic radius (m); n: Manning roughness (s/m^(1/3)); Sf: energy slope (dimensionless).','Use Sf = S₀ for steady uniform flow. In varied flow Sf need not equal bed slope.',[9,14]],
 ['Chezy','V = C√(RS₀)','C: Chezy coefficient (m^(1/2)/s); R: hydraulic radius (m); S₀: bed slope (dimensionless); V: mean velocity (m/s).','Steady uniform flow. C is dimensional in this SI equation.',[7,8,10]],
 ['Efficient section geometry','Rectangle: b = 2y. Fixed-side-slope trapezoid: b = 2y[√(1+m²) − m]','b: bed width (m); y: flow depth (m); m: horizontal/vertical side-slope ratio (dimensionless).','Minimum wetted perimeter at fixed area; the trapezoid relation assumes m is prescribed.',[25,26,27,28,29,32,34]]
 ],mistakes:[['Including the surface in P','A rectangular section has P = b + 2y, not 2b + 2y.',[7]],['Mixing unit systems or slopes','Use SI Manning without a US-unit coefficient; distinguish Sf from S₀.',[9,14]],['Optimizing a fixed side slope again','If m is prescribed, do not also impose the separate unconstrained optimum m = 1/√3.',[28,29,32,34]]]},
 gvf:{chapter:4,concepts:[
 ['Gradually varied flow','GVF is steady nonuniform flow with gradual depth variation. Approximately hydrostatic pressure is supported by small surface curvature.',[2,3]],
 ['Normal and critical reference depths','Normal depth yn and critical depth yc divide the profile into regions. Mild slopes have yn > yc; steep slopes have yn < yc.',[9,10]],
 ['Limits and controls','Near-critical zones and hydraulic jumps fall outside the ordinary GVF approximation. Boundary controls determine how reach profiles connect.',[14,20,21,24,25]]
 ],formulas:[
 ['GVF differential equation','dy/dx = (S₀ − Sf)/(1 − Fr²)','x: downstream distance (m); y: depth (m); S₀: bed slope; Sf: energy slope; Fr: Froude number; dy/dx: depth gradient (last four dimensionless).','Downstream-positive x, small slope and α = 1. Do not apply at the near-critical singularity.',[4,5,6]],
 ['Energy slope from Manning','Sf = [nQ/(A R^(2/3))]²','n: Manning roughness (s/m^(1/3)); Q: discharge (m³/s); A: area (m²); R: hydraulic radius (m); Sf: energy slope (dimensionless).','Compute resistance at the actual local depth. Use energy slope, not bed slope.',[3]],
 ['Froude number','Fr = V/√(gD); D = A/T','D: hydraulic depth (m); T: top width (m); A: flow area (m²); V: mean velocity (m/s); Fr: Froude number (dimensionless); g: gravitational acceleration (m/s²).','Small-slope α = 1 formulation. Combine with the numerator sign to find the sign of dy/dx.',[4,5,6]]
 ],mistakes:[['Assuming all slopes are equal','Unlike uniform flow, GVF generally has different bed, surface and energy slopes.',[2,3]],['Reading the numerator sign alone','For supercritical flow 1 − Fr² is negative; evaluate both numerator and denominator.',[6,13]],['Treating a vertical tangent as a real vertical water surface','Near critical depth, the GVF assumptions lose validity; a jump needs a separate rapidly varied-flow analysis.',[14,20,25]]]},
 jump:{chapter:5,concepts:[
 ['Hydraulic jump','A jump connects supercritical flow to a deeper subcritical state and dissipates mechanical energy. Its two end depths are sequent depths.',[2,3]],
 ['Momentum, not energy conservation','For a short horizontal rectangular jump with negligible boundary friction, equate momentum functions to obtain sequent depths. Specific energy decreases.',[4,5,6,8]],
 ['Classification and length','Upstream Froude number classifies the jump. Jump length is estimated empirically and is distinct from jump height.',[9,10,11,12,13]]
 ],formulas:[
 ['Unit discharge and Froude number','q = Q/b = Vy; Fr = V/√(gy)','q: unit discharge (m²/s); Q: discharge (m³/s); b: width (m); y: depth (m); V: mean velocity (m/s); Fr: Froude number (dimensionless); g: gravitational acceleration (m/s²).','Rectangular section; use upstream depth and velocity for Fr₁.',[6,7]],
 ['Sequent-depth ratio','y₂/y₁ = [√(1 + 8Fr₁²) − 1]/2','y₁: upstream depth (m); y₂: downstream sequent depth (m); Fr₁: upstream Froude number (dimensionless); y₂/y₁: dimensionless depth ratio.','Ideal horizontal rectangular jump, β₁ = β₂ = 1 and negligible boundary friction.',[6,7]],
 ['Energy loss','ΔE = (y₂ − y₁)³/(4y₁y₂); loss % = 100ΔE/E₁','ΔE: head loss (m); E₁: upstream specific energy (m); y₁ and y₂: upstream and downstream sequent depths (m); loss: percent.','Ideal horizontal rectangular jump with α = β = 1. E₁ and E₂ are not equal.',[8,13,14,17]],
 ['Empirical jump length','Lj ≈ 6.9(y₂ − y₁)','Lj: estimated jump length (m); y₁, y₂: upstream and downstream sequent depths (m).','Lecture empirical estimate; not an exact conservation equation.',[12,13]]
 ],mistakes:[['Equating energy across a jump','Use momentum for sequent depths, then calculate the positive energy loss separately.',[5,6,8]],['Confusing alternate and sequent depths','Alternate depths share specific energy; jump sequent depths share the ideal momentum function.',[3,6,8]],['Using total Q in place of unit q','Divide discharge by rectangular width before using unit-width relations; q has units m²/s.',[6,17]]]} 
};

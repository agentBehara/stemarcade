/* Question banks — 100 numeric questions for every game, generated from formula templates.
   Each template: [text, "var:min:max:step ...", formula, unit, hint, solution, condition?]
   Formulas use the classroom formula engine (CR.evaluate) — trig in degrees, pi, sqrt, ln, log …
   A condition (optional) must evaluate > 0 for a question to be kept (e.g. "the box must move").
   QBANK.get(gid) → 100 questions [{id,type:'num',text,answer,unit,tol,hints,solution,topic,game}]
   QBANK.order(gid,seed) → this student's own order of the 100 (different for every student)
   QBANK.setFor(gid,n,k,salt) → the k-th distinct set of n questions (no two k's share the same set) */
window.QBANK = (() => {
  const T = {};
  const add = (g, list) => { T[g] = list; };
  const g = '9.8';

  add('newton', [
    ['A {m} kg box is pulled right with {F1} N and left with {F2} N. What is its acceleration?', 'm:2:20:1 F1:30:90:5 F2:5:25:5', '(F1-F2)/m', 'm/s²', 'Find the net (unbalanced) force first.', 'a = (F₁ − F₂)/m = ({F1} − {F2})/{m} = {ans} m/s²'],
    ['A {m} kg rocket has {F} N of engine thrust straight up. What is its upward acceleration? (g = 9.8 m/s²)', 'm:50:400:25 F:1000:9000:250', '(F-m*9.8)/m', 'm/s²', 'Net force = thrust − weight.', 'a = (F − mg)/m = ({F} − {m}×9.8)/{m} = {ans} m/s²', 'F-m*9.8-1'],
    ['You ({m} kg) stand on a scale in a lift that accelerates UP at {a} m/s². What does the scale read? (g = 9.8 m/s²)', 'm:30:90:5 a:0.5:4:0.5', 'm*(9.8+a)', 'N', 'The floor must hold you up AND speed you up.', 'N = m(g + a) = {m} × (9.8 + {a}) = {ans} N'],
    ['A {m} kg skateboarder pushes a wall with {F} N. What is the skateboarder\'s acceleration away from the wall?', 'm:25:80:5 F:20:150:10', 'F/m', 'm/s²', 'Newton\'s 3rd law: the wall pushes back with the same force.', 'a = F/m = {F}/{m} = {ans} m/s²'],
    ['A net force of {F} N acts on a {m} kg trolley at rest for {t} s. How fast is it moving then?', 'F:10:80:5 m:2:20:1 t:2:10:1', 'F/m*t', 'm/s', 'First a = F/m, then v = a·t.', 'v = (F/m)·t = ({F}/{m}) × {t} = {ans} m/s'],
    ['A {m} kg crate slides at a steady speed while you pull it with {F} N. How big is the friction force?', 'm:10:60:5 F:20:200:10', 'F', 'N', 'Steady speed means zero net force (1st law).', 'Constant velocity → forces balance → friction = {ans} N'],
  ]);
  add('fma', [
    ['A toy car of mass {m} kg feels a net force of {F} N. What is its acceleration?', 'm:0.5:8:0.5 F:2:40:2', 'F/m', 'm/s²', 'a = F ÷ m', 'a = {F}/{m} = {ans} m/s²'],
    ['A cart moving at {u} m/s accelerates at {a} m/s² for {t} s. What is its final speed?', 'u:0:10:1 a:0.5:5:0.5 t:2:12:1', 'u+a*t', 'm/s', 'v = u + a·t', 'v = {u} + {a}×{t} = {ans} m/s'],
    ['A car starts from rest and accelerates at {a} m/s² for {t} s. How far does it go?', 'a:1:6:0.5 t:3:15:1', '0.5*a*t^2', 'm', 'd = ½·a·t² when it starts from rest.', 'd = ½ × {a} × {t}² = {ans} m'],
    ['What net force gives a {m} kg go-kart an acceleration of {a} m/s²?', 'm:80:250:10 a:0.5:6:0.5', 'm*a', 'N', 'F = m·a', 'F = {m} × {a} = {ans} N'],
    ['A {m} kg cart speeds up from {u} m/s to {v} m/s in {t} s. What net force acts on it?', 'm:2:30:2 u:0:5:1 v:8:24:2 t:2:10:1', 'm*(v-u)/t', 'N', 'Find a = (v − u)/t, then F = m·a.', 'F = m(v − u)/t = {m}×({v} − {u})/{t} = {ans} N'],
  ]);
  add('momentum', [
    ['What is the momentum of a {m} kg ball moving at {v} m/s?', 'm:0.2:8:0.2 v:2:30:1', 'm*v', 'kg·m/s', 'p = m·v', 'p = {m} × {v} = {ans} kg·m/s'],
    ['A {m1} kg trolley moving at {u} m/s hits and sticks to a {m2} kg trolley at rest. How fast do they move together?', 'm1:1:10:1 m2:1:10:1 u:2:12:1', 'm1*u/(m1+m2)', 'm/s', 'Momentum before = momentum after.', 'v = m₁u/(m₁ + m₂) = {m1}×{u}/({m1}+{m2}) = {ans} m/s'],
    ['A {M} kg cannon fires a {m} kg ball at {v} m/s. How fast does the cannon recoil?', 'M:200:1500:50 m:2:20:1 v:50:300:10', 'm*v/M', 'm/s', 'Total momentum before firing was zero.', 'V = m·v/M = {m}×{v}/{M} = {ans} m/s'],
    ['A force of {F} N acts on a ball for {t} s. What is the change in its momentum?', 'F:20:500:10 t:0.01:0.5:0.01', 'F*t', 'kg·m/s', 'Impulse = F·Δt = Δp', 'Δp = {F} × {t} = {ans} kg·m/s'],
    ['A {m} kg cricket ball at {u} m/s is stopped by a glove in {t} s. What average force does the glove apply?', 'm:0.15:0.5:0.05 u:10:40:2 t:0.05:0.5:0.05', 'm*u/t', 'N', 'F = Δp ÷ Δt', 'F = m·u/t = {m}×{u}/{t} = {ans} N'],
  ]);
  add('gravity', [
    ['Two masses of {m1} kg and {m2} kg are {r} m apart. What is the gravitational force between them in nanonewtons (nN)? (G = 6.67×10⁻¹¹ N·m²/kg²)', 'm1:50:1000:50 m2:50:1000:50 r:0.5:5:0.5', '6.67e-11*m1*m2/r^2*1e9', 'nN', 'F = G·m₁·m₂/r², then ×10⁹ for nN.', 'F = 6.67×10⁻¹¹ × {m1} × {m2}/{r}² = {ans} nN'],
    ['The distance between two moons is multiplied by {k}. The gravitational force between them becomes how many times SMALLER?', 'k:1.5:10:0.5', 'k^2', '×', 'Inverse-square law.', 'F ∝ 1/r² → smaller by {k}² = {ans} times'],
    ['A planet has mass {M}×10²⁴ kg and radius {R}×10⁶ m. What is the surface gravity? (G = 6.67×10⁻¹¹)', 'M:1:12:0.5 R:3:9:0.5', '6.67e-11*M*1e24/(R*1e6)^2', 'm/s²', 'g = G·M/R²', 'g = 6.67×10⁻¹¹ × {M}×10²⁴/({R}×10⁶)² = {ans} m/s²'],
    ['An astronaut weighs {W} N on Earth. What does she weigh on a planet where g is {k} times Earth\'s?', 'W:400:1000:20 k:0.2:3:0.1', 'W*k', 'N', 'Weight = m·g, and mass does not change.', 'W′ = {W} × {k} = {ans} N'],
    ['Your mass is {m} kg. What is your weight on a world where g = {gg} m/s²?', 'm:25:90:1 gg:1.6:25:0.2', 'm*gg', 'N', 'W = m·g', 'W = {m} × {gg} = {ans} N'],
  ]);
  add('kepler', [
    ['A planet orbits the Sun at {r} AU. How long is its year (in Earth years)?', 'r:0.3:12:0.1', 'r^1.5', 'years', 'T² = r³ when T is in years and r in AU.', 'T = {r}^1.5 = {ans} years'],
    ['A planet takes {T} Earth years to orbit the Sun. How far is it from the Sun (AU)?', 'T:0.2:30:0.2', 'T^(2/3)', 'AU', 'r³ = T²', 'r = {T}^(2/3) = {ans} AU'],
    ['Moon A orbits at {r1} thousand km with a period of {T1} days. Moon B orbits the same planet at {r2} thousand km. What is B\'s period?', 'r1:100:400:20 T1:2:20:1 r2:450:1200:50', 'T1*(r2/r1)^1.5', 'days', 'T² ∝ r³ for the same central body.', 'T₂ = {T1} × ({r2}/{r1})^1.5 = {ans} days'],
    ['Satellite 1 orbits at {r1} thousand km with period {T1} h. Satellite 2 has period {T2} h. What is its orbit radius (thousand km)?', 'r1:7:15:1 T1:1.5:4:0.5 T2:6:24:1', 'r1*(T2/T1)^(2/3)', 'thousand km', 'r ∝ T^(2/3)', 'r₂ = {r1} × ({T2}/{T1})^(2/3) = {ans} thousand km'],
    ['One planet is {k} times farther from its star than another. How many times longer is its year?', 'k:1.2:20:0.2', 'k^1.5', '×', 'T ∝ r^(3/2)', 'T₂/T₁ = {k}^1.5 = {ans}'],
  ]);
  add('hooke', [
    ['A spring with k = {k} N/m is stretched by {x} cm. What force does it pull back with?', 'k:50:800:50 x:1:20:1', 'k*x/100', 'N', 'Convert cm to m, then F = k·x.', 'F = {k} × {x}/100 = {ans} N'],
    ['A {F} N weight stretches a spring by {x} cm. What is the spring constant?', 'F:2:60:2 x:2:25:1', 'F/(x/100)', 'N/m', 'k = F ÷ x (x in metres).', 'k = {F}/({x}/100) = {ans} N/m'],
    ['A spring (k = {k} N/m) is stretched {x} cm. How much energy does it store?', 'k:100:1000:50 x:2:20:1', '0.5*k*(x/100)^2', 'J', 'E = ½·k·x²', 'E = ½ × {k} × ({x}/100)² = {ans} J'],
    ['Two springs, {k1} N/m and {k2} N/m, are joined end-to-end (series). What is the combined spring constant?', 'k1:50:600:50 k2:50:600:50', 'k1*k2/(k1+k2)', 'N/m', '1/k = 1/k₁ + 1/k₂', 'k = {k1}×{k2}/({k1}+{k2}) = {ans} N/m'],
    ['Two springs, {k1} N/m and {k2} N/m, hang side-by-side and share a {F} N load. How far do they stretch (cm)?', 'k1:100:600:50 k2:100:600:50 F:10:120:10', 'F/(k1+k2)*100', 'cm', 'Side-by-side (parallel): k = k₁ + k₂.', 'x = {F}/({k1}+{k2}) m = {ans} cm'],
  ]);
  add('archimedes', [
    ['An object of volume {V} litres is fully under water. What is the buoyant force? (g = 9.8 m/s², 1 L of water = 1 kg)', 'V:0.5:30:0.5', 'V*9.8', 'N', 'Upthrust = weight of water pushed aside.', 'F = {V} kg × 9.8 = {ans} N'],
    ['A {m} kg rock with volume {V} L hangs under water. What is its apparent weight? (g = 9.8)', 'm:4:25:1 V:1:5:0.5', '(m-V)*9.8', 'N', 'Apparent weight = real weight − buoyant force.', 'W′ = ({m} − {V}) × 9.8 = {ans} N', 'm-V'],
    ['An object weighs {W} N in air and {Wa} N in water. What is the buoyant force?', 'W:20:200:5 Wa:5:150:5', 'W-Wa', 'N', 'The weight it "loses" is the buoyant force.', 'F = {W} − {Wa} = {ans} N', 'W-Wa'],
    ['An object weighs {W} N in air and {Wa} N in water. What is its volume in litres? (g = 9.8)', 'W:20:200:5 Wa:5:150:5', '(W-Wa)/9.8', 'L', 'Buoyant force ÷ g = mass of water displaced.', 'V = ({W} − {Wa})/9.8 = {ans} L', 'W-Wa'],
    ['A buoy of volume {V} m³ is held fully under seawater (ρ = 1025 kg/m³). What is the buoyant force in kN? (g = 9.8)', 'V:0.1:3:0.1', '1025*V*9.8/1000', 'kN', 'F = ρ·V·g', 'F = 1025 × {V} × 9.8 = {ans} kN'],
    ['A metal piece weighs {W} N in air and {Wa} N in water. What is its density? (water = 1000 kg/m³)', 'W:20:200:10 Wa:10:180:10', '1000*W/(W-Wa)', 'kg/m³', 'Density ratio = weight ÷ weight lost.', 'ρ = 1000 × {W}/({W} − {Wa}) = {ans} kg/m³', 'W-Wa'],
  ]);
  add('pascal', [
    ['Hydraulic lift: small piston {a1} cm², big piston {a2} cm². You push the small one with {F} N. What force does the big piston give?', 'a1:2:12:1 a2:100:800:50 F:10:120:10', 'F*a2/a1', 'N', 'Pressure is the same everywhere in the liquid.', 'F₂ = {F} × {a2}/{a1} = {ans} N'],
    ['A force of {F} N presses on {A} cm². What is the pressure in kPa?', 'F:10:500:10 A:2:50:1', 'F/(A/10000)/1000', 'kPa', 'P = F/A with A in m².', 'P = {F}/({A}×10⁻⁴) = {ans} kPa'],
    ['A car lift must raise {W} N on a {a2} cm² piston. The small piston is {a1} cm². What force is needed on it?', 'W:5000:20000:1000 a2:200:1000:100 a1:2:20:1', 'W*a1/a2', 'N', 'F₁/A₁ = F₂/A₂', 'F₁ = {W} × {a1}/{a2} = {ans} N'],
    ['The small piston ({a1} cm²) is pushed down {d1} cm. How far does the big piston ({a2} cm²) rise?', 'a1:2:15:1 d1:5:40:5 a2:100:600:50', 'd1*a1/a2', 'cm', 'Volume pushed in = volume pushed out.', 'd₂ = {d1} × {a1}/{a2} = {ans} cm'],
    ['What is the water pressure {h} m below the surface (just from the water)? (ρ = 1000 kg/m³, g = 9.8)', 'h:0.5:50:0.5', '1000*9.8*h/1000', 'kPa', 'P = ρ·g·h', 'P = 1000 × 9.8 × {h} = {ans} kPa'],
  ]);
  add('bernoulli', [
    ['Water flows at {v1} m/s in a pipe of area {A1} cm², which narrows to {A2} cm². How fast does it flow in the narrow part?', 'v1:0.5:5:0.5 A1:20:100:5 A2:2:15:1', 'v1*A1/A2', 'm/s', 'A₁v₁ = A₂v₂', 'v₂ = {v1} × {A1}/{A2} = {ans} m/s'],
    ['Air flows over a wing at {v1} m/s and under it at {v2} m/s. What is the pressure difference? (air ρ = 1.2 kg/m³)', 'v1:40:120:5 v2:30:100:5', '0.5*1.2*(v1^2-v2^2)', 'Pa', 'Faster air → lower pressure.', 'ΔP = ½ × 1.2 × ({v1}² − {v2}²) = {ans} Pa', 'v1-v2'],
    ['Air moves at {v1} m/s above and {v2} m/s below a wing of area {A} m². Estimate the lift force. (ρ = 1.2 kg/m³)', 'v1:50:110:5 v2:40:100:5 A:2:30:1', '0.5*1.2*(v1^2-v2^2)*A', 'N', 'Lift ≈ ΔP × area.', 'L = ½ × 1.2 × ({v1}² − {v2}²) × {A} = {ans} N', 'v1-v2'],
    ['A hole is {h} m below the water surface in a tank. How fast does water shoot out?', 'h:0.2:10:0.2', 'sqrt(2*9.8*h)', 'm/s', 'Torricelli: like falling from height h.', 'v = √(2 × 9.8 × {h}) = {ans} m/s'],
    ['A hose of diameter {d1} cm carries water at {v1} m/s. The nozzle is {d2} cm wide. What is the speed at the nozzle?', 'd1:1.5:4:0.5 v1:0.5:4:0.5 d2:0.3:1.2:0.1', 'v1*(d1/d2)^2', 'm/s', 'Area ∝ diameter².', 'v₂ = {v1} × ({d1}/{d2})² = {ans} m/s'],
  ]);
  add('gaslaw', [
    ['A sealed can of gas at {P} kPa and {T1} K is heated to {T2} K. What is its new pressure?', 'P:100:250:10 T1:270:320:5 T2:330:600:10', 'P*T2/T1', 'kPa', 'Volume fixed: P₁/T₁ = P₂/T₂', 'P₂ = {P} × {T2}/{T1} = {ans} kPa'],
    ['Gas at {P1} kPa in {V1} L is squeezed to {V2} L at the same temperature. New pressure?', 'P1:80:200:10 V1:5:30:1 V2:1:4.5:0.5', 'P1*V1/V2', 'kPa', 'Boyle: P₁V₁ = P₂V₂', 'P₂ = {P1} × {V1}/{V2} = {ans} kPa'],
    ['A balloon holds {V1} L at {T1} K. At the same pressure it is warmed to {T2} K. New volume?', 'V1:1:20:0.5 T1:250:300:5 T2:310:450:10', 'V1*T2/T1', 'L', 'Charles: V ∝ T (kelvin).', 'V₂ = {V1} × {T2}/{T1} = {ans} L'],
    ['{n} mol of gas at {T} K fills a {V} L container. What is the pressure in kPa? (R = 8.31 J/mol·K)', 'n:0.1:5:0.1 T:250:500:10 V:5:60:5', 'n*8.31*T/V', 'kPa', 'PV = nRT (V in L gives kPa).', 'P = {n} × 8.31 × {T}/{V} = {ans} kPa'],
    ['A tyre holds {V1} L of air at {c1} °C. At the same pressure it heats to {c2} °C. New volume?', 'V1:5:30:1 c1:0:25:5 c2:30:80:5', 'V1*(c2+273)/(c1+273)', 'L', 'Always convert °C to kelvin first.', 'V₂ = {V1} × ({c2}+273)/({c1}+273) = {ans} L'],
  ]);
  add('thermo', [
    ['An engine takes in {Q} J of heat and does {W} J of work. How much heat does it release?', 'Q:500:5000:100 W:100:1500:50', 'Q-W', 'J', 'Energy in = work out + heat out.', 'Q_out = {Q} − {W} = {ans} J', 'Q-W'],
    ['An engine takes in {Q} J and does {W} J of useful work. What is its efficiency (%)?', 'Q:500:5000:100 W:100:1500:50', 'W/Q*100', '%', 'η = W ÷ Q_in', 'η = {W}/{Q} × 100 = {ans} %', 'Q-W'],
    ['A heat engine runs between {Th} K and {Tc} K. What is its maximum possible efficiency (%)?', 'Th:400:1200:50 Tc:250:350:10', '(1-Tc/Th)*100', '%', 'Carnot: η = 1 − Tc/Th (kelvin).', 'η = (1 − {Tc}/{Th}) × 100 = {ans} %'],
    ['A gas gets {Q} J of heat and does {W} J of work pushing a piston. By how much does its internal energy rise?', 'Q:200:3000:100 W:50:1500:50', 'Q-W', 'J', '1st law: ΔU = Q − W', 'ΔU = {Q} − {W} = {ans} J', 'Q-W'],
    ['An engine with {e}% efficiency takes in {Q} J. How much useful work does it do?', 'e:10:45:1 Q:1000:9000:500', 'e/100*Q', 'J', 'W = η × Q_in', 'W = {e}/100 × {Q} = {ans} J'],
    ['A steam engine works between {th} °C and {tc} °C. What is its maximum efficiency (%)?', 'th:150:600:25 tc:10:60:5', '(1-(tc+273)/(th+273))*100', '%', 'Convert to kelvin, then 1 − Tc/Th.', 'η = (1 − ({tc}+273)/({th}+273)) × 100 = {ans} %'],
  ]);
  add('coulomb', [
    ['Charges of {q1} µC and {q2} µC are {r} cm apart. What force acts between them? (k = 9×10⁹)', 'q1:1:10:1 q2:1:10:1 r:5:60:5', '9e9*q1*1e-6*q2*1e-6/(r/100)^2', 'N', 'F = k·q₁·q₂/r² (µC → C, cm → m).', 'F = 9×10⁹ × {q1}×10⁻⁶ × {q2}×10⁻⁶/({r}/100)² = {ans} N'],
    ['The distance between two charges is multiplied by {k}. The force becomes how many times smaller?', 'k:1.5:10:0.5', 'k^2', '×', 'Inverse-square law.', 'F ∝ 1/r² → {k}² = {ans} times smaller'],
    ['Two equal charges {r} m apart push each other with {F} N. How big is each charge (µC)? (k = 9×10⁹)', 'F:0.1:9:0.1 r:0.1:1:0.1', 'sqrt(F*r^2/9e9)*1e6', 'µC', 'q² = F·r²/k', 'q = √({F} × {r}²/9×10⁹) = {ans} µC'],
    ['One charge is multiplied by {a} and the other by {b}. The force becomes how many times bigger?', 'a:1:6:1 b:1:6:0.5', 'a*b', '×', 'F ∝ q₁·q₂', 'F changes by {a} × {b} = {ans}'],
    ['What is the electric field {r} cm from a {q} µC point charge, in kN/C? (k = 9×10⁹)', 'q:1:20:1 r:5:100:5', '9e9*q*1e-6/(r/100)^2/1000', 'kN/C', 'E = k·q/r²', 'E = 9×10⁹ × {q}×10⁻⁶/({r}/100)² = {ans} kN/C'],
  ]);
  add('charge', [
    ['Sphere A has {qa} µC and identical sphere B has {qb} µC. They touch and separate. What charge is on each?', 'qa:-10:20:1 qb:-12:12:1', '(qa+qb)/2', 'µC', 'Total charge is shared equally by identical spheres.', 'q = ({qa} + {qb})/2 = {ans} µC'],
    ['How many electrons (in billions) make up a charge of −{q} nC? (e = 1.6×10⁻¹⁹ C)', 'q:0.2:20:0.2', 'q/0.16', 'billion', 'n = q ÷ e', 'n = {q}×10⁻⁹/1.6×10⁻¹⁹ = {ans} billion'],
    ['A rod loses {n} billion electrons. What charge does it now carry (nC)? (e = 1.6×10⁻¹⁹ C)', 'n:1:100:1', 'n*0.16', 'nC', 'q = n·e (positive — electrons left).', 'q = {n}×10⁹ × 1.6×10⁻¹⁹ = {ans} nC'],
    ['Three identical spheres with {a}, {b} and {c} µC are touched together. What is the charge on each afterwards?', 'a:-9:12:1 b:-9:12:1 c:-9:12:3', '(a+b+c)/3', 'µC', 'Add them up, share equally.', 'q = ({a} + {b} + {c})/3 = {ans} µC'],
    ['Two objects have {q1} nC and {q2} nC. After rubbing, one has {q3} nC. What charge does the other have?', 'q1:-10:10:1 q2:-10:10:1 q3:-20:20:2', 'q1+q2-q3', 'nC', 'Charge is conserved: total stays the same.', 'q = {q1} + {q2} − {q3} = {ans} nC'],
  ]);
  add('ohm', [
    ['A {V} V battery is connected across a {R} Ω resistor. What current flows?', 'V:1.5:24:1.5 R:2:60:2', 'V/R', 'A', 'I = V ÷ R', 'I = {V}/{R} = {ans} A'],
    ['A current of {I} A flows through a {R} Ω resistor. What is the voltage across it?', 'I:0.1:5:0.1 R:2:50:2', 'I*R', 'V', 'V = I·R', 'V = {I} × {R} = {ans} V'],
    ['A lamp draws {I} A from a {V} V supply. What is its resistance?', 'I:0.1:4:0.1 V:3:24:1.5', 'V/I', 'Ω', 'R = V ÷ I', 'R = {V}/{I} = {ans} Ω'],
    ['{R1} Ω and {R2} Ω are in series with a {V} V battery. What current flows?', 'R1:2:40:2 R2:2:40:2 V:3:24:1.5', 'V/(R1+R2)', 'A', 'Series: add the resistances.', 'I = {V}/({R1} + {R2}) = {ans} A'],
    ['{R1} Ω and {R2} Ω are in parallel across a {V} V battery. What total current is drawn?', 'R1:2:40:2 R2:2:40:2 V:3:24:1.5', 'V/R1+V/R2', 'A', 'Each branch gets the full voltage.', 'I = {V}/{R1} + {V}/{R2} = {ans} A'],
    ['A {R} Ω lamp is powered by {n} cells of 1.5 V in series. What current flows?', 'R:2:30:1 n:1:8:1', 'n*1.5/R', 'A', 'Total voltage = n × 1.5 V.', 'I = {n}×1.5/{R} = {ans} A'],
  ]);
  add('kirchhoff', [
    ['At a junction, {I1} A and {I2} A flow in, and {I3} A flows out of one wire. How much flows out of the other wire?', 'I1:1:8:0.5 I2:1:8:0.5 I3:0.5:6:0.5', 'I1+I2-I3', 'A', 'Current in = current out.', 'I = {I1} + {I2} − {I3} = {ans} A', 'I1+I2-I3'],
    ['A {V} V battery drives two resistors in series. The first has {V1} V across it. What voltage is across the second?', 'V:6:24:1 V1:1:5:0.5', 'V-V1', 'V', 'Voltages around a loop add up to the battery voltage.', 'V₂ = {V} − {V1} = {ans} V'],
    ['Resistors of {R1} Ω and {R2} Ω are connected in parallel. What is the total resistance?', 'R1:2:40:2 R2:2:40:2', 'R1*R2/(R1+R2)', 'Ω', 'Product over sum.', 'R = {R1}×{R2}/({R1}+{R2}) = {ans} Ω'],
    ['{R1} Ω and {R2} Ω in series sit across {V} V. What voltage is across the {R2} Ω resistor?', 'R1:2:40:2 R2:2:40:2 V:6:24:1', 'V*R2/(R1+R2)', 'V', 'Voltage divides in proportion to resistance.', 'V₂ = {V} × {R2}/({R1}+{R2}) = {ans} V'],
    ['A total current of {I} A splits between {R1} Ω and {R2} Ω in parallel. How much flows through {R1} Ω?', 'I:1:10:0.5 R1:2:40:2 R2:2:40:2', 'I*R2/(R1+R2)', 'A', 'More current takes the easier (smaller) path.', 'I₁ = {I} × {R2}/({R1}+{R2}) = {ans} A'],
  ]);
  add('faraday', [
    ['The flux through a {N}-turn coil changes by {d} mWb in {t} s. What EMF is induced?', 'N:10:500:10 d:1:50:1 t:0.05:2:0.05', 'N*d/1000/t', 'V', 'ε = N·ΔΦ/Δt', 'ε = {N} × {d}×10⁻³/{t} = {ans} V'],
    ['A {B} T field passes through a {A} cm² loop at {th}° to the normal. What is the flux in mWb?', 'B:0.1:2:0.1 A:10:400:10 th:0:80:10', 'B*A/10000*cos(th)*1000', 'mWb', 'Φ = B·A·cosθ', 'Φ = {B} × {A}×10⁻⁴ × cos{th}° = {ans} mWb'],
    ['A generator coil has {N} turns of area {A} cm² spinning at {w} rad/s in a {B} T field. What is the peak EMF?', 'N:20:400:20 A:20:300:20 w:50:400:25 B:0.05:0.8:0.05', 'N*B*A/10000*w', 'V', 'ε_peak = N·B·A·ω', 'ε = {N} × {B} × {A}×10⁻⁴ × {w} = {ans} V'],
    ['A field through a {N}-turn, {A} cm² coil rises from 0 to {B} T in {t} s. What EMF is induced?', 'N:10:300:10 A:10:200:10 B:0.1:1.5:0.1 t:0.1:2:0.1', 'N*B*A/10000/t', 'V', 'ΔΦ = ΔB × A', 'ε = {N} × {B} × {A}×10⁻⁴/{t} = {ans} V'],
    ['A {N}-turn coil gives {E} V while the flux changes for {t} s. By how much did the flux change (mWb)?', 'N:10:400:10 E:0.5:20:0.5 t:0.1:2:0.1', 'E*t/N*1000', 'mWb', 'ΔΦ = ε·Δt/N', 'ΔΦ = {E} × {t}/{N} = {ans} mWb'],
  ]);
  add('lenz', [
    ['A magnet changes the flux through a {N}-turn coil by {d} mWb in {t} s. What EMF opposes the change?', 'N:20:500:20 d:1:40:1 t:0.05:1:0.05', 'N*d/1000/t', 'V', 'ε = N·ΔΦ/Δt (the minus sign is Lenz\'s law).', 'ε = {N} × {d}×10⁻³/{t} = {ans} V'],
    ['That induced EMF ({N} turns, ΔΦ = {d} mWb in {t} s) drives current through a {R} Ω coil. How much current (mA)?', 'N:20:400:20 d:1:30:1 t:0.1:1:0.1 R:2:50:2', 'N*d/1000/t/R*1000', 'mA', 'I = ε ÷ R', 'I = ({N}×{d}×10⁻³/{t})/{R} = {ans} mA'],
    ['An eddy-current brake gives {F} N at {v} m/s. Force grows with speed. What force at {v2} m/s?', 'F:50:500:10 v:5:20:1 v2:2:40:2', 'F*v2/v', 'N', 'F_brake ∝ v', 'F = {F} × {v2}/{v} = {ans} N'],
    ['An eddy brake gives {F} N. The magnet is made {k} times stronger. What brake force now?', 'F:20:300:10 k:1.2:4:0.2', 'F*k^2', 'N', 'F_brake ∝ B²', 'F = {F} × {k}² = {ans} N'],
    ['A {L} m rod moves at {v} m/s across a {B} T field. What EMF appears across it?', 'L:0.1:2:0.1 v:1:20:1 B:0.1:1.5:0.1', 'B*L*v', 'V', 'ε = B·L·v', 'ε = {B} × {L} × {v} = {ans} V'],
  ]);
  add('reflection', [
    ['A ray hits a plane mirror at {i}° to the normal. What is the angle of reflection?', 'i:5:85:1', 'i', '°', 'Angle of incidence = angle of reflection.', 'r = i = {ans}°'],
    ['A ray makes {gg}° with the mirror SURFACE. What is the angle of reflection (from the normal)?', 'gg:5:85:1', '90-gg', '°', 'Angles are measured from the normal.', 'r = 90 − {gg} = {ans}°'],
    ['A mirror is turned by {t}°. By how much does the reflected ray turn?', 't:1:40:0.5', '2*t', '°', 'The reflected ray turns twice as much.', 'Turn = 2 × {t} = {ans}°'],
    ['The angle between the incoming and reflected rays is {a}°. What is the angle of incidence?', 'a:10:170:2', 'a/2', '°', 'i and r are equal and add up to that angle.', 'i = {a}/2 = {ans}°'],
    ['A ray hits a mirror at {i}° to the normal. By how many degrees is it turned from its original path?', 'i:5:85:1', '180-2*i', '°', 'Deviation = 180° − 2i', 'δ = 180 − 2×{i} = {ans}°'],
    ['You stand {d} m in front of a plane mirror. How far are you from your image?', 'd:0.5:20:0.5', '2*d', 'm', 'The image is as far behind as you are in front.', 'Distance = 2 × {d} = {ans} m'],
  ]);
  add('snell', [
    ['Light in air hits glass (n = {n}) at {i}°. What is the angle of refraction?', 'n:1.3:2.4:0.05 i:10:80:5', 'asin(sin(i)/n)', '°', 'sin r = sin i / n', 'r = sin⁻¹(sin{i}°/{n}) = {ans}°'],
    ['What is the speed of light in a material with n = {n}? (answer in ×10⁸ m/s)', 'n:1.1:2.5:0.05', '3/n', '×10⁸ m/s', 'v = c / n', 'v = 3/{n} = {ans} ×10⁸ m/s'],
    ['A coin lies {d} cm deep in a liquid with n = {n}. How deep does it LOOK?', 'd:5:100:5 n:1.3:1.7:0.05', 'd/n', 'cm', 'Apparent depth = real depth ÷ n', 'Apparent = {d}/{n} = {ans} cm'],
    ['Light goes from water (n = 1.33) at {i}° into glass with n = {n}. Angle of refraction?', 'i:10:80:5 n:1.45:2.4:0.05', 'asin(1.33*sin(i)/n)', '°', 'n₁ sin θ₁ = n₂ sin θ₂', 'θ₂ = sin⁻¹(1.33 × sin{i}°/{n}) = {ans}°'],
    ['Light travels at {v}×10⁸ m/s in a material. What is its refractive index?', 'v:1.2:2.8:0.1', '3/v', '', 'n = c / v', 'n = 3/{v} = {ans}'],
    ['A ray goes from air at {a}° to {b}° inside a liquid. What is the refractive index of the liquid?', 'a:20:80:5 b:10:50:2', 'sin(a)/sin(b)', '', 'n = sin(air angle) / sin(liquid angle)', 'n = sin{a}°/sin{b}° = {ans}', 'a-b-5'],
  ]);
  add('superposition', [
    ['Two waves of amplitude {a1} cm and {a2} cm meet IN phase. What is the resultant amplitude?', 'a1:1:20:1 a2:1:20:1', 'a1+a2', 'cm', 'Crest meets crest: add.', 'A = {a1} + {a2} = {ans} cm'],
    ['Two waves of amplitude {a1} cm and {a2} cm meet exactly OUT of phase. What is the resultant amplitude?', 'a1:1:20:1 a2:1:20:1', 'abs(a1-a2)', 'cm', 'Crest meets trough: subtract.', 'A = |{a1} − {a2}| = {ans} cm'],
    ['Two speakers make sound of wavelength {l} m. What is the smallest path difference that gives a QUIET spot?', 'l:0.2:4:0.1', 'l/2', 'm', 'Destructive: path difference = ½λ', 'Δ = {l}/2 = {ans} m'],
    ['Sound of wavelength {l} m: what path difference gives loud spot number {n} (counting from the centre)?', 'l:0.2:3:0.1 n:1:5:1', 'n*l', 'm', 'Constructive: path difference = nλ', 'Δ = {n} × {l} = {ans} m'],
    ['Two tuning forks of {f1} Hz and {f2} Hz sound together. How many beats per second?', 'f1:250:520:2 f2:250:520:3', 'abs(f1-f2)', 'Hz', 'Beat frequency = difference of frequencies.', 'f_beat = |{f1} − {f2}| = {ans} Hz', 'abs(f1-f2)'],
    ['A {f} Hz sound travels at 343 m/s. What path difference gives the first QUIET spot?', 'f:100:1000:20', '343/f/2', 'm', 'λ = v/f, then ½λ.', 'Δ = (343/{f})/2 = {ans} m'],
  ]);
  add('decay', [
    ['A sample has {N} atoms and a half-life of {T} h. How many atoms remain after {t} h?', 'N:1000:100000:1000 T:1:12:1 t:1:36:1', 'N*0.5^(t/T)', 'atoms', 'N = N₀ × (½)^(t/T½)', 'N = {N} × 0.5^({t}/{T}) = {ans}'],
    ['A {N0} g sample decays to {N} g. The half-life is {T} days. How long did that take?', 'N0:40:400:20 N:2:35:1 T:2:30:1', 'T*ln(N0/N)/ln(2)', 'days', 't = T½ × log₂(N₀/N)', 't = {T} × log₂({N0}/{N}) = {ans} days', 'N0-N'],
    ['A nucleus has decay constant λ = {l} per hour. What is its half-life?', 'l:0.01:2:0.01', '0.693/l', 'h', 'T½ = 0.693 / λ', 'T½ = 0.693/{l} = {ans} h'],
    ['What percentage of a sample is left after {n} half-lives?', 'n:0.5:8:0.5', '100*0.5^n', '%', 'Halve it n times.', '100 × 0.5^{n} = {ans} %'],
    ['A source has activity {A} Bq and a half-life of {T} min. What is its activity after {t} min?', 'A:200:8000:100 T:2:30:1 t:2:90:2', 'A*0.5^(t/T)', 'Bq', 'Activity halves every half-life.', 'A = {A} × 0.5^({t}/{T}) = {ans} Bq'],
  ]);
  add('eqmotion', [
    ['A car moving at {u} m/s brakes at {a} m/s². How far does it travel before stopping?', 'u:8:35:1 a:2:9:0.5', 'u^2/(2*a)', 'm', 'v² = u² + 2as with v = 0.', 's = {u}²/(2×{a}) = {ans} m'],
    ['A bus at {u} m/s accelerates at {a} m/s² for {t} s. What is its final speed?', 'u:0:20:1 a:0.5:4:0.5 t:2:15:1', 'u+a*t', 'm/s', 'v = u + at', 'v = {u} + {a}×{t} = {ans} m/s'],
    ['A cyclist at {u} m/s accelerates at {a} m/s² for {t} s. How far does she go?', 'u:1:10:1 a:0.5:3:0.5 t:2:12:1', 'u*t+0.5*a*t^2', 'm', 's = ut + ½at²', 's = {u}×{t} + ½×{a}×{t}² = {ans} m'],
    ['A ball is thrown straight up at {u} m/s. How high does it go? (g = 9.8 m/s²)', 'u:3:30:1', 'u^2/(2*9.8)', 'm', 'At the top v = 0.', 'h = {u}²/(2×9.8) = {ans} m'],
    ['A stone is dropped from {h} m. How long does it take to hit the ground? (g = 9.8 m/s²)', 'h:2:120:2', 'sqrt(2*h/9.8)', 's', 'h = ½gt²', 't = √(2×{h}/9.8) = {ans} s'],
    ['A train goes from {u} m/s to {v} m/s over {s} m. What is its acceleration?', 'u:0:15:1 v:16:40:2 s:50:800:50', '(v^2-u^2)/(2*s)', 'm/s²', 'v² = u² + 2as', 'a = ({v}² − {u}²)/(2×{s}) = {ans} m/s²'],
  ]);
  add('energy', [
    ['A stone is dropped from {h} m. How fast is it moving just before it lands? (g = 9.8 m/s²)', 'h:1:80:1', 'sqrt(2*9.8*h)', 'm/s', 'mgh = ½mv²', 'v = √(2×9.8×{h}) = {ans} m/s'],
    ['A {m} kg box sits on a shelf {h} m high. How much potential energy does it have? (g = 9.8)', 'm:0.5:40:0.5 h:0.5:20:0.5', 'm*9.8*h', 'J', 'PE = m·g·h', 'PE = {m} × 9.8 × {h} = {ans} J'],
    ['A {m} kg runner moves at {v} m/s. What is her kinetic energy?', 'm:30:90:5 v:1:12:0.5', '0.5*m*v^2', 'J', 'KE = ½·m·v²', 'KE = ½ × {m} × {v}² = {ans} J'],
    ['A roller coaster starts at rest at {h1} m. How fast is it at {h2} m high? (no friction, g = 9.8)', 'h1:20:80:5 h2:0:18:2', 'sqrt(2*9.8*(h1-h2))', 'm/s', 'Height lost turns into speed.', 'v = √(2×9.8×({h1} − {h2})) = {ans} m/s'],
    ['A ball is thrown up at {v} m/s. How high will it rise? (g = 9.8)', 'v:2:30:1', 'v^2/(2*9.8)', 'm', '½mv² = mgh', 'h = {v}²/19.6 = {ans} m'],
    ['A pendulum bob passes the bottom at {v} m/s. How high (cm) will it swing up?', 'v:0.5:4:0.1', 'v^2/(2*9.8)*100', 'cm', 'KE at the bottom → PE at the top.', 'h = {v}²/19.6 m = {ans} cm'],
  ]);
  add('workenergy', [
    ['You push a box with {F} N across {d} m. How much work do you do?', 'F:10:300:10 d:1:30:1', 'F*d', 'J', 'W = F × d', 'W = {F} × {d} = {ans} J'],
    ['A {F} N pull at {th}° above the floor drags a sled {d} m. How much work is done?', 'F:20:200:10 th:10:70:5 d:2:30:1', 'F*d*cos(th)', 'J', 'Only the part of F along the motion does work.', 'W = {F} × {d} × cos{th}° = {ans} J'],
    ['A {m} kg cart speeds up from {u} m/s to {v} m/s. How much net work was done on it?', 'm:2:50:2 u:0:5:1 v:6:20:1', '0.5*m*(v^2-u^2)', 'J', 'Work = change in kinetic energy.', 'W = ½ × {m} × ({v}² − {u}²) = {ans} J'],
    ['A crane lifts {m} kg by {h} m in {t} s. What power does it use? (g = 9.8)', 'm:50:1000:50 h:2:30:1 t:2:30:1', 'm*9.8*h/t', 'W', 'P = work ÷ time, work = mgh.', 'P = {m}×9.8×{h}/{t} = {ans} W'],
    ['{W} J of net work is done on a {m} kg trolley starting from rest. What is its final speed?', 'W:10:2000:10 m:1:40:1', 'sqrt(2*W/m)', 'm/s', 'W = ½mv²', 'v = √(2×{W}/{m}) = {ans} m/s'],
  ]);
  add('vectors', [
    ['You walk {a} m east then {b} m north. How far are you from the start?', 'a:2:40:1 b:2:40:1', 'sqrt(a^2+b^2)', 'm', 'Right angle → Pythagoras.', 'R = √({a}² + {b}²) = {ans} m'],
    ['Two forces of {A} N and {B} N act at {th}° to each other. What is the size of the resultant?', 'A:5:50:1 B:5:50:1 th:10:170:10', 'sqrt(A^2+B^2+2*A*B*cos(th))', 'N', 'R = √(A² + B² + 2AB·cosθ)', 'R = √({A}² + {B}² + 2×{A}×{B}×cos{th}°) = {ans} N'],
    ['A boat heads {b} m/s across a river flowing {a} m/s. At what angle to the bank direction (downstream) is its actual path?', 'a:0.5:5:0.5 b:1:8:0.5', 'atan(b/a)', '°', 'tan φ = across ÷ downstream', 'φ = tan⁻¹({b}/{a}) = {ans}°'],
    ['A {A} N force acts at {th}° above the x-axis. What is its x-component?', 'A:5:100:5 th:5:85:5', 'A*cos(th)', 'N', 'Aₓ = A·cosθ', 'Aₓ = {A} × cos{th}° = {ans} N'],
    ['A {A} m/s velocity points {th}° above the ground. What is its vertical component?', 'A:5:60:1 th:5:85:5', 'A*sin(th)', 'm/s', 'A_y = A·sinθ', 'A_y = {A} × sin{th}° = {ans} m/s'],
    ['Two people pull a cart in OPPOSITE directions with {A} N and {B} N. How big is the resultant?', 'A:10:200:5 B:10:200:5', 'abs(A-B)', 'N', 'Opposite → subtract.', 'R = |{A} − {B}| = {ans} N', 'abs(A-B)'],
  ]);
  add('projectile', [
    ['A ball is kicked at {v} m/s at {th}° above the ground. How far away does it land? (g = 9.8)', 'v:5:35:1 th:15:75:5', 'v^2*sin(2*th)/9.8', 'm', 'R = v²·sin2θ / g', 'R = {v}² × sin({th}×2)°/9.8 = {ans} m'],
    ['A ball is launched at {v} m/s at {th}°. What is its maximum height? (g = 9.8)', 'v:5:35:1 th:15:85:5', 'v^2*sin(th)^2/(2*9.8)', 'm', 'H = v²·sin²θ / 2g', 'H = {v}² × sin²{th}°/19.6 = {ans} m'],
    ['A ball is launched at {v} m/s at {th}°. How long is it in the air? (g = 9.8)', 'v:5:35:1 th:15:85:5', '2*v*sin(th)/9.8', 's', 'Time of flight = 2v·sinθ / g', 't = 2×{v}×sin{th}°/9.8 = {ans} s'],
    ['A ball rolls off a {h} m high cliff at {v} m/s. How far from the foot of the cliff does it land? (g = 9.8)', 'h:2:80:2 v:1:20:1', 'v*sqrt(2*h/9.8)', 'm', 'Fall time from h = ½gt², then x = v·t.', 'x = {v} × √(2×{h}/9.8) = {ans} m'],
    ['A cannon fired at 45° lands {R} m away. What was the launch speed? (g = 9.8)', 'R:10:500:10', 'sqrt(R*9.8)', 'm/s', 'At 45°, R = v²/g.', 'v = √({R} × 9.8) = {ans} m/s'],
  ]);
  add('friction', [
    ['A {m} kg box slides on a floor with μk = {mu}. What is the friction force? (g = 9.8)', 'm:2:80:2 mu:0.1:0.8:0.05', 'mu*m*9.8', 'N', 'f = μ·N and N = mg on a flat floor.', 'f = {mu} × {m} × 9.8 = {ans} N'],
    ['You push a {m} kg box with {F} N. μk = {mu}. What is its acceleration? (g = 9.8)', 'm:2:40:2 F:20:300:10 mu:0.1:0.6:0.05', '(F-mu*m*9.8)/m', 'm/s²', 'Net force = push − friction.', 'a = ({F} − {mu}×{m}×9.8)/{m} = {ans} m/s²', 'F-mu*m*9.8-1'],
    ['A block just starts to slip when a ramp is tilted. μs = {mu}. At what angle does it slip?', 'mu:0.1:1.2:0.05', 'atan(mu)', '°', 'tan θ = μs', 'θ = tan⁻¹({mu}) = {ans}°'],
    ['It takes {F} N to just start moving a {m} kg box. What is μs? (g = 9.8)', 'F:10:300:10 m:5:60:5', 'F/(m*9.8)', '', 'μs = F ÷ (m·g)', 'μs = {F}/({m}×9.8) = {ans}', '1.5-F/(m*9.8)'],
    ['A puck slides at {v} m/s on ice with μk = {mu}. How far does it go before stopping? (g = 9.8)', 'v:1:15:0.5 mu:0.02:0.3:0.02', 'v^2/(2*mu*9.8)', 'm', 'Deceleration = μ·g', 'd = {v}²/(2×{mu}×9.8) = {ans} m'],
  ]);
  add('angmom', [
    ['A skater spins at {w1} rev/s with I = {I1} kg·m². She pulls her arms in to I = {I2} kg·m². New spin rate?', 'w1:0.5:3:0.1 I1:2:8:0.5 I2:0.5:1.9:0.1', 'w1*I1/I2', 'rev/s', 'I₁ω₁ = I₂ω₂', 'ω₂ = {w1} × {I1}/{I2} = {ans} rev/s'],
    ['What is the moment of inertia of a {m} kg mass {r} m from the axis?', 'm:0.5:20:0.5 r:0.1:3:0.1', 'm*r^2', 'kg·m²', 'I = m·r²', 'I = {m} × {r}² = {ans} kg·m²'],
    ['A wheel with I = {I} kg·m² spins at {w} rad/s. What is its angular momentum?', 'I:0.1:20:0.1 w:1:60:1', 'I*w', 'kg·m²/s', 'L = I·ω', 'L = {I} × {w} = {ans} kg·m²/s'],
    ['Two {m} kg masses sit {r} m from the axis on opposite sides. What is the total moment of inertia?', 'm:0.5:10:0.5 r:0.2:2:0.1', '2*m*r^2', 'kg·m²', 'Add m·r² for each mass.', 'I = 2 × {m} × {r}² = {ans} kg·m²'],
    ['A diver\'s spin goes from {w1} to {w2} rev/s when she tucks. By what factor did her moment of inertia shrink?', 'w1:0.5:1.5:0.1 w2:1.6:5:0.1', 'w2/w1', '×', 'L stays the same, so I ∝ 1/ω', 'Factor = {w2}/{w1} = {ans}'],
  ]);
  add('flotation', [
    ['A wooden block of density {r} kg/m³ floats in water. What percentage of it is under water?', 'r:200:950:10', 'r/1000*100', '%', 'Fraction under = ρ_object / ρ_water', '{r}/1000 × 100 = {ans} %'],
    ['Ice (917 kg/m³) floats in a liquid of density {rl} kg/m³. What percentage of the ice is ABOVE the surface?', 'rl:950:1300:10', '(1-917/rl)*100', '%', 'Fraction above = 1 − ρ_ice/ρ_liquid', '(1 − 917/{rl}) × 100 = {ans} %'],
    ['A {V} cm³ block floats with {p}% under water. What is its mass in grams?', 'V:50:2000:50 p:10:95:5', 'V*p/100', 'g', 'Mass = mass of water displaced (1 g per cm³).', 'm = {V} × {p}/100 = {ans} g'],
    ['A boat of mass {m} kg floats. What volume of fresh water does it displace?', 'm:50:5000:50', 'm/1000', 'm³', 'Displaced water mass = boat mass.', 'V = {m}/1000 = {ans} m³'],
    ['A cube of side {a} cm and density {r} kg/m³ floats in water. How deep does it sink (cm)?', 'a:2:40:1 r:100:950:50', 'a*r/1000', 'cm', 'Depth = side × (ρ_object/ρ_water)', 'd = {a} × {r}/1000 = {ans} cm'],
  ]);
  add('stokes', [
    ['A sphere of radius {r} mm moves at {v} cm/s through oil (η = {eta} Pa·s). What is the drag force in mN?', 'r:1:10:0.5 v:1:20:1 eta:0.1:2:0.1', '6*pi*eta*r/1000*v/100*1000', 'mN', 'F = 6π·η·r·v (SI units).', 'F = 6π × {eta} × {r}×10⁻³ × {v}×10⁻² = {ans} mN'],
    ['A steel ball (7800 kg/m³) of radius {r} mm falls through glycerine (1260 kg/m³, η = {eta} Pa·s). Terminal speed in cm/s?', 'r:0.5:3:0.1 eta:0.8:1.5:0.1', '2*(r/1000)^2*(7800-1260)*9.8/(9*eta)*100', 'cm/s', 'v_t = 2r²(ρ − σ)g / 9η', 'v = 2×({r}×10⁻³)²×6540×9.8/(9×{eta}) = {ans} cm/s'],
    ['A ball\'s radius is multiplied by {k}. Its terminal speed becomes how many times bigger?', 'k:1.5:5:0.5', 'k^2', '×', 'v_t ∝ r²', 'Factor = {k}² = {ans}'],
    ['A raindrop of radius {r} µm falls through air (η = 1.8×10⁻⁵ Pa·s). Terminal speed in cm/s? (ignore air density)', 'r:5:80:5', '2*(r*1e-6)^2*1000*9.8/(9*1.8e-5)*100', 'cm/s', 'v_t = 2r²ρg / 9η', 'v = 2×({r}×10⁻⁶)²×1000×9.8/(9×1.8×10⁻⁵) = {ans} cm/s'],
    ['The drag on a bead is {F} mN at {v} cm/s. What is the drag at {v2} cm/s?', 'F:0.5:20:0.5 v:1:10:1 v2:2:30:1', 'F*v2/v', 'mN', 'Stokes drag ∝ speed.', 'F = {F} × {v2}/{v} = {ans} mN'],
  ]);
  add('zeroth', [
    ['A thermometer reads {c} °C. What is that in kelvin?', 'c:-50:300:1', 'c+273', 'K', 'K = °C + 273', 'T = {c} + 273 = {ans} K'],
    ['A gas is at {k} K. What is that in °C?', 'k:200:800:5', 'k-273', '°C', '°C = K − 273', 'T = {k} − 273 = {ans} °C'],
    ['It is {c} °C outside. What is that in °F?', 'c:-30:45:1', '9/5*c+32', '°F', '°F = 9/5·°C + 32', 'T = 9/5 × {c} + 32 = {ans} °F'],
    ['A fever reads {f} °F. What is that in °C?', 'f:95:110:0.5', '(f-32)*5/9', '°C', '°C = (°F − 32) × 5/9', 'T = ({f} − 32) × 5/9 = {ans} °C'],
    ['Equal masses of water at {t1} °C and {t2} °C are mixed. What is the final temperature?', 't1:5:45:1 t2:50:95:1', '(t1+t2)/2', '°C', 'They reach thermal equilibrium halfway.', 'T = ({t1} + {t2})/2 = {ans} °C'],
    ['{m1} kg of water at {t1} °C is mixed with {m2} kg at {t2} °C. What is the final temperature?', 'm1:0.5:5:0.5 t1:5:40:1 m2:0.5:5:0.5 t2:50:95:1', '(m1*t1+m2*t2)/(m1+m2)', '°C', 'Heat lost by the hot water = heat gained by the cold.', 'T = ({m1}×{t1} + {m2}×{t2})/({m1}+{m2}) = {ans} °C'],
  ]);
  add('stefan', [
    ['A black body of area {A} m² is at {T} K. How much power does it radiate? (σ = 5.67×10⁻⁸)', 'A:0.1:5:0.1 T:300:1500:50', '5.67e-8*A*T^4', 'W', 'P = σ·A·T⁴', 'P = 5.67×10⁻⁸ × {A} × {T}⁴ = {ans} W'],
    ['An object\'s kelvin temperature is multiplied by {k}. Its radiated power becomes how many times bigger?', 'k:1.1:4:0.1', 'k^4', '×', 'P ∝ T⁴', 'Factor = {k}⁴ = {ans}'],
    ['A surface with emissivity {e} and area {A} m² is at {T} K. Power radiated? (σ = 5.67×10⁻⁸)', 'e:0.1:0.95:0.05 A:0.1:4:0.1 T:300:1200:50', 'e*5.67e-8*A*T^4', 'W', 'P = e·σ·A·T⁴', 'P = {e} × 5.67×10⁻⁸ × {A} × {T}⁴ = {ans} W'],
    ['A {A} m² black body at {T} K sits in a room at {Ts} K. What is its NET radiated power? (σ = 5.67×10⁻⁸)', 'A:0.1:3:0.1 T:350:900:25 Ts:280:320:10', '5.67e-8*A*(T^4-Ts^4)', 'W', 'P_net = σA(T⁴ − Ts⁴)', 'P = 5.67×10⁻⁸ × {A} × ({T}⁴ − {Ts}⁴) = {ans} W'],
    ['A heater radiates {P} W at {T1} K. How much at {T2} K?', 'P:100:2000:50 T1:400:800:50 T2:850:1400:50', 'P*(T2/T1)^4', 'W', 'P ∝ T⁴', 'P₂ = {P} × ({T2}/{T1})⁴ = {ans} W'],
  ]);
  add('cooling', [
    ['Tea at {T0} °C cools in a {Ts} °C room with k = {k} per min. What is its temperature after {t} min?', 'T0:70:95:1 Ts:15:30:1 k:0.02:0.15:0.01 t:2:30:1', 'Ts+(T0-Ts)*exp(-k*t)', '°C', 'T = Ts + (T₀ − Ts)·e^(−kt)', 'T = {Ts} + ({T0} − {Ts}) × e^(−{k}×{t}) = {ans} °C'],
    ['Soup at {T0} °C must cool to {T} °C in a {Ts} °C room (k = {k} per min). How long will it take?', 'T0:80:98:1 T:40:65:1 Ts:15:30:1 k:0.02:0.15:0.01', 'ln((T0-Ts)/(T-Ts))/k', 'min', 't = (1/k)·ln[(T₀ − Ts)/(T − Ts)]', 't = ln(({T0} − {Ts})/({T} − {Ts}))/{k} = {ans} min'],
    ['A cup at {T} °C sits in a {Ts} °C room; k = {k} per min. How fast is it cooling right now (°C/min)?', 'T:40:95:1 Ts:10:30:1 k:0.02:0.2:0.01', 'k*(T-Ts)', '°C/min', 'Rate = k × (T − Ts)', 'Rate = {k} × ({T} − {Ts}) = {ans} °C/min'],
    ['Water cools from {a} °C to {b} °C in {t} min in a {Ts} °C room. What is k (per min)?', 'a:80:98:1 b:45:75:1 t:3:30:1 Ts:15:30:1', 'ln((a-Ts)/(b-Ts))/t', '/min', 'k = ln[(T₀ − Ts)/(T − Ts)] / t', 'k = ln(({a} − {Ts})/({b} − {Ts}))/{t} = {ans} /min'],
    ['The temperature difference to the room halves every {h} min. What is k (per min)?', 'h:2:40:1', 'ln(2)/h', '/min', 'Half-life of the difference = ln2 / k', 'k = 0.693/{h} = {ans} /min'],
  ]);
  add('equipartition', [
    ['What is the average kinetic energy of a helium atom (f = 3) at {T} K? (k = 1.38×10⁻²³ J/K; answer in ×10⁻²¹ J)', 'T:50:1500:10', '1.5*1.38e-23*T*1e21', '×10⁻²¹ J', 'E = (3/2)·k·T', 'E = 1.5 × 1.38×10⁻²³ × {T} = {ans} ×10⁻²¹ J'],
    ['A gas molecule has {f} degrees of freedom. What is γ = Cp/Cv?', 'f:3:12:1', '1+2/f', '', 'γ = 1 + 2/f', 'γ = 1 + 2/{f} = {ans}'],
    ['A gas molecule has {f} degrees of freedom. What is its molar Cv? (R = 8.31 J/mol·K)', 'f:3:12:1', 'f/2*8.31', 'J/mol·K', 'Cv = (f/2)·R', 'Cv = {f}/2 × 8.31 = {ans} J/mol·K'],
    ['What is the average energy of a nitrogen molecule (f = 5) at {T} K? (k = 1.38×10⁻²³; answer in ×10⁻²¹ J)', 'T:50:1500:10', '2.5*1.38e-23*T*1e21', '×10⁻²¹ J', 'E = (5/2)·k·T', 'E = 2.5 × 1.38×10⁻²³ × {T} = {ans} ×10⁻²¹ J'],
    ['What is the total internal energy of {n} mol of a monatomic gas at {T} K? (R = 8.31)', 'n:0.5:10:0.5 T:100:800:25', '1.5*n*8.31*T', 'J', 'U = (3/2)·n·R·T', 'U = 1.5 × {n} × 8.31 × {T} = {ans} J'],
  ]);
  add('echo', [
    ['You hear your echo {t} s after shouting at a cliff. How far away is the cliff? (sound = 343 m/s)', 't:0.2:6:0.1', '343*t/2', 'm', 'Sound goes there AND back.', 'd = 343 × {t}/2 = {ans} m'],
    ['A cliff is {d} m away. How long after clapping do you hear the echo? (343 m/s)', 'd:20:1000:10', '2*d/343', 's', 't = 2d / v', 't = 2 × {d}/343 = {ans} s'],
    ['A wall {d} m away returns an echo after {t} s. What is the speed of sound?', 'd:50:500:10 t:0.3:3:0.05', '2*d/t', 'm/s', 'v = 2d / t', 'v = 2 × {d}/{t} = {ans} m/s'],
    ['A {f} Hz sound travels at 343 m/s. What is its wavelength?', 'f:20:4000:20', '343/f', 'm', 'λ = v / f', 'λ = 343/{f} = {ans} m'],
    ['A ship\'s sonar echo returns after {t} s. How deep is the sea? (sound in water = 1500 m/s)', 't:0.1:8:0.1', '1500*t/2', 'm', 'Down and back up.', 'd = 1500 × {t}/2 = {ans} m'],
  ]);
  add('shm', [
    ['What is the period of a pendulum {L} m long? (g = 9.8)', 'L:0.1:10:0.1', '2*pi*sqrt(L/9.8)', 's', 'T = 2π√(L/g)', 'T = 2π√({L}/9.8) = {ans} s'],
    ['A pendulum has a period of {T} s. How long is it? (g = 9.8)', 'T:0.5:6:0.1', '9.8*(T/(2*pi))^2', 'm', 'L = g·(T/2π)²', 'L = 9.8 × ({T}/2π)² = {ans} m'],
    ['A {m} kg mass bounces on a spring with k = {k} N/m. What is the period?', 'm:0.1:5:0.1 k:10:500:10', '2*pi*sqrt(m/k)', 's', 'T = 2π√(m/k)', 'T = 2π√({m}/{k}) = {ans} s'],
    ['A pendulum is {L} m long. How many swings (full cycles) does it make per second? (g = 9.8)', 'L:0.05:3:0.05', '1/(2*pi*sqrt(L/9.8))', 'Hz', 'f = 1/T', 'f = 1/(2π√({L}/9.8)) = {ans} Hz'],
    ['On the Moon (g = 1.6 m/s²), what is the period of a {L} m pendulum?', 'L:0.1:5:0.1', '2*pi*sqrt(L/1.6)', 's', 'Same formula, smaller g.', 'T = 2π√({L}/1.6) = {ans} s'],
  ]);
  add('doppler', [
    ['An ambulance siren of {f} Hz approaches you at {vs} m/s. What frequency do you hear? (sound = 343 m/s)', 'f:300:1200:20 vs:5:60:1', 'f*343/(343-vs)', 'Hz', 'Source coming closer → higher pitch.', 'f′ = {f} × 343/(343 − {vs}) = {ans} Hz'],
    ['A {f} Hz horn moves AWAY from you at {vs} m/s. What frequency do you hear? (343 m/s)', 'f:300:1200:20 vs:5:60:1', 'f*343/(343+vs)', 'Hz', 'Source moving away → lower pitch.', 'f′ = {f} × 343/(343 + {vs}) = {ans} Hz'],
    ['You cycle at {vo} m/s TOWARDS a {f} Hz bell. What frequency do you hear? (343 m/s)', 'f:300:1200:20 vo:2:30:1', 'f*(343+vo)/343', 'Hz', 'Moving observer: f′ = f(v + v_o)/v', 'f′ = {f} × (343 + {vo})/343 = {ans} Hz'],
    ['A {f} Hz whistle approaching you sounds like {f2} Hz. How fast is it moving? (343 m/s)', 'f:400:800:20 f2:820:1000:10', '343*(1-f/f2)', 'm/s', 'Rearrange f′ = f·v/(v − v_s).', 'v_s = 343 × (1 − {f}/{f2}) = {ans} m/s'],
    ['You drive at {vo} m/s AWAY from a {f} Hz siren. What do you hear? (343 m/s)', 'f:300:1200:20 vo:2:40:1', 'f*(343-vo)/343', 'Hz', 'f′ = f(v − v_o)/v', 'f′ = {f} × (343 − {vo})/343 = {ans} Hz'],
  ]);
  add('tir', [
    ['What is the critical angle for light going from glass (n = {n}) into air?', 'n:1.3:2.5:0.02', 'asin(1/n)', '°', 'sin θc = 1/n', 'θc = sin⁻¹(1/{n}) = {ans}°'],
    ['What is the critical angle from glass (n₁ = {n1}) into water (n₂ = 1.33)?', 'n1:1.4:2.4:0.02', 'asin(1.33/n1)', '°', 'sin θc = n₂/n₁', 'θc = sin⁻¹(1.33/{n1}) = {ans}°'],
    ['A material has a critical angle of {c}° with air. What is its refractive index?', 'c:20:70:1', '1/sin(c)', '', 'n = 1 / sin θc', 'n = 1/sin{c}° = {ans}'],
    ['An optical fibre has core n₁ = {n1} and cladding n₂ = {n2}. What is the largest acceptance angle in air?', 'n1:1.46:1.6:0.01 n2:1.4:1.45:0.01', 'asin(sqrt(n1^2-n2^2))', '°', 'sin α = √(n₁² − n₂²)', 'α = sin⁻¹(√({n1}² − {n2}²)) = {ans}°', '1-(n1^2-n2^2)'],
    ['Light travels at {v}×10⁸ m/s in a crystal. What is the critical angle into air?', 'v:1.2:2.4:0.05', 'asin(v/3)', '°', 'n = c/v, then sin θc = 1/n.', 'θc = sin⁻¹({v}/3) = {ans}°'],
  ]);
  add('prism', [
    ['A ray enters a {A}° prism at {i}° and leaves at {e}°. What is the deviation?', 'A:30:70:5 i:30:70:5 e:30:70:5', 'i+e-A', '°', 'δ = i + e − A', 'δ = {i} + {e} − {A} = {ans}°', 'i+e-A'],
    ['A {A}° prism gives minimum deviation {d}°. What is its refractive index?', 'A:40:70:5 d:20:50:1', 'sin((A+d)/2)/sin(A/2)', '', 'n = sin((A + δ)/2) / sin(A/2)', 'n = sin(({A}+{d})/2)/sin({A}/2) = {ans}'],
    ['A thin prism of angle {A}° has n = {n}. What is its deviation?', 'A:2:10:0.5 n:1.4:1.8:0.02', '(n-1)*A', '°', 'Thin prism: δ = (n − 1)·A', 'δ = ({n} − 1) × {A} = {ans}°'],
    ['A {A}° prism has n = {n}. What is its angle of minimum deviation?', 'A:30:60:5 n:1.4:1.7:0.02', '2*asin(n*sin(A/2))-A', '°', 'δ_min = 2·sin⁻¹(n·sin(A/2)) − A', 'δ = 2×sin⁻¹({n}×sin({A}/2)) − {A} = {ans}°', '1-n*sin(A/2)'],
    ['A thin {A}° prism has n_violet = {nv} and n_red = {nr}. What is the angle between the violet and red rays?', 'A:2:10:0.5 nv:1.52:1.68:0.01 nr:1.5:1.51:0.01', '(nv-nr)*A', '°', 'Dispersion = (n_v − n_r)·A', 'θ = ({nv} − {nr}) × {A} = {ans}°'],
  ]);
  add('interference', [
    ['Light of {l} nm passes slits {d} mm apart onto a screen {D} m away. What is the fringe spacing (mm)?', 'l:400:700:10 d:0.1:1:0.05 D:0.5:3:0.25', 'l*1e-9*D/(d*1e-3)*1000', 'mm', 'β = λD/d', 'β = {l}×10⁻⁹ × {D}/({d}×10⁻³) = {ans} mm'],
    ['With λ = {l} nm, d = {d} mm, D = {D} m, how far from the centre is bright fringe number {m} (mm)?', 'l:400:700:10 d:0.1:1:0.05 D:0.5:3:0.25 m:1:5:1', 'm*l*1e-9*D/(d*1e-3)*1000', 'mm', 'y_m = m·λD/d', 'y = {m} × {l}×10⁻⁹ × {D}/({d}×10⁻³) = {ans} mm'],
    ['Fringes are {b} mm apart with slits {d} mm apart and the screen {D} m away. What is the wavelength (nm)?', 'b:0.5:5:0.1 d:0.1:1:0.05 D:0.5:3:0.25', 'b*1e-3*d*1e-3/D*1e9', 'nm', 'λ = β·d / D', 'λ = {b}×10⁻³ × {d}×10⁻³/{D} = {ans} nm', '1000-b*d/D*1000'],
    ['Slits {d} µm apart, light of {l} nm. At what angle is bright fringe {m}?', 'd:5:50:1 l:400:700:10 m:1:3:1', 'asin(m*l*1e-9/(d*1e-6))', '°', 'd·sinθ = m·λ', 'θ = sin⁻¹({m}×{l}×10⁻⁹/({d}×10⁻⁶)) = {ans}°', '1-m*l/(d*1000)'],
    ['Fringes are {b} mm apart when the slits are {d1} mm apart. The slits are moved to {d2} mm. New spacing?', 'b:0.5:4:0.1 d1:0.2:1:0.1 d2:0.1:1.5:0.1', 'b*d1/d2', 'mm', 'β ∝ 1/d', 'β = {b} × {d1}/{d2} = {ans} mm'],
  ]);
  add('diffraction', [
    ['Light of {l} nm passes a slit {a} µm wide. At what angle is the first dark band?', 'l:400:700:10 a:2:50:1', 'asin(l*1e-9/(a*1e-6))', '°', 'a·sinθ = λ', 'θ = sin⁻¹({l}×10⁻⁹/({a}×10⁻⁶)) = {ans}°', '1-l/(a*1000)'],
    ['Light of {l} nm through a {a} mm slit onto a screen {D} m away. How wide is the central bright band (mm)?', 'l:400:700:10 a:0.05:0.5:0.05 D:0.5:3:0.25', '2*l*1e-9*D/(a*1e-3)*1000', 'mm', 'Width ≈ 2λD / a', 'w = 2×{l}×10⁻⁹×{D}/({a}×10⁻³) = {ans} mm'],
    ['A telescope has an aperture of {D} cm. What is the smallest angle it can resolve at {l} nm (µrad)?', 'D:5:200:5 l:400:700:25', '1.22*l*1e-9/(D/100)*1e6', 'µrad', 'θ = 1.22 λ / D', 'θ = 1.22×{l}×10⁻⁹/({D}/100) = {ans} µrad'],
    ['The first dark band for {l} nm light is at {th}°. How wide is the slit (µm)?', 'l:400:700:10 th:1:30:1', 'l*1e-3/sin(th)', 'µm', 'a = λ / sinθ', 'a = {l}×10⁻⁹/sin{th}° = {ans} µm'],
    ['A grating has {N} lines per mm. Light of {l} nm: at what angle is the first-order bright line?', 'N:100:1200:50 l:400:700:10', 'asin(N*1000*l*1e-9)', '°', 'd·sinθ = λ with d = 1/N', 'θ = sin⁻¹({N}×10³ × {l}×10⁻⁹) = {ans}°', '1-N*l*1e-6'],
  ]);
  add('brewster', [
    ['Light in air reflects off glass with n = {n}. At what angle is the reflection fully polarized?', 'n:1.3:2.5:0.02', 'atan(n)', '°', 'tan θB = n', 'θB = tan⁻¹({n}) = {ans}°'],
    ['Light in water (n = 1.33) reflects off glass with n = {n}. What is Brewster\'s angle?', 'n:1.4:2.4:0.02', 'atan(n/1.33)', '°', 'tan θB = n₂/n₁', 'θB = tan⁻¹({n}/1.33) = {ans}°'],
    ['Polarized light of intensity {I} W/m² passes a filter at {th}° to its direction. What intensity gets through?', 'I:10:500:10 th:0:85:5', 'I*cos(th)^2', 'W/m²', 'Malus: I = I₀·cos²θ', 'I = {I} × cos²{th}° = {ans} W/m²'],
    ['Unpolarized light of {I} W/m² passes two polarizers at {th}° to each other. What comes out?', 'I:10:500:10 th:0:85:5', 'I/2*cos(th)^2', 'W/m²', 'The first filter halves it, then Malus.', 'I = {I}/2 × cos²{th}° = {ans} W/m²'],
    ['At Brewster\'s angle on glass with n = {n}, what is the angle of the refracted ray?', 'n:1.3:2.5:0.02', '90-atan(n)', '°', 'θB + θr = 90°', 'θr = 90 − tan⁻¹({n}) = {ans}°'],
    ['Reflected light is fully polarized at {th}°. What is the refractive index of the surface?', 'th:50:68:0.5', 'tan(th)', '', 'n = tan θB', 'n = tan{th}° = {ans}'],
  ]);
  add('joule', [
    ['A current of {I} A flows through a {R} Ω heater for {t} s. How much heat is made?', 'I:0.5:10:0.5 R:2:60:2 t:10:600:10', 'I^2*R*t', 'J', 'H = I²·R·t', 'H = {I}² × {R} × {t} = {ans} J'],
    ['A {R} Ω heater runs on {V} V. What is its power?', 'R:10:200:10 V:12:240:12', 'V^2/R', 'W', 'P = V² / R', 'P = {V}²/{R} = {ans} W'],
    ['A {P} W heater runs for {h} h. Electricity costs ₹{c} per kWh. What does it cost (₹)?', 'P:200:3000:100 h:0.5:10:0.5 c:3:10:0.5', 'P/1000*h*c', '₹', 'kWh = kW × hours', 'Cost = {P}/1000 × {h} × {c} = ₹{ans}'],
    ['A {P} W kettle works on {V} V. What current does it draw?', 'P:200:3000:100 V:110:240:10', 'P/V', 'A', 'I = P / V', 'I = {P}/{V} = {ans} A'],
    ['A {P} W kettle runs for {t} min. How much energy does it use (kJ)?', 'P:500:3000:100 t:1:15:1', 'P*t*60/1000', 'kJ', 'E = P × t (t in seconds).', 'E = {P} × {t}×60 = {ans} kJ'],
  ]);
  add('fleming', [
    ['A {L} m wire carrying {I} A sits at right angles to a {B} T field. What force acts on it?', 'L:0.05:2:0.05 I:0.5:20:0.5 B:0.05:1.5:0.05', 'B*I*L', 'N', 'F = B·I·L', 'F = {B} × {I} × {L} = {ans} N'],
    ['A {L} m wire with {I} A crosses a {B} T field at {th}°. What force acts on it?', 'L:0.1:2:0.1 I:0.5:20:0.5 B:0.05:1.5:0.05 th:10:90:10', 'B*I*L*sin(th)', 'N', 'F = B·I·L·sinθ', 'F = {B}×{I}×{L}×sin{th}° = {ans} N'],
    ['A {L} m rod moves at {v} m/s across a {B} T field. What EMF is induced?', 'L:0.1:2:0.1 v:1:30:1 B:0.05:1.5:0.05', 'B*L*v', 'V', 'ε = B·L·v', 'ε = {B} × {L} × {v} = {ans} V'],
    ['A {L} m wire carrying {I} A feels {F} N in a field. How strong is the field?', 'L:0.1:2:0.1 I:1:20:1 F:0.05:5:0.05', 'F/(I*L)', 'T', 'B = F / (I·L)', 'B = {F}/({I}×{L}) = {ans} T'],
    ['A {L} m rod in a {B} T field gives {E} V. How fast is it moving?', 'L:0.1:2:0.1 B:0.1:1.5:0.1 E:0.1:10:0.1', 'E/(B*L)', 'm/s', 'v = ε / (B·L)', 'v = {E}/({B}×{L}) = {ans} m/s'],
  ]);
  add('gauss', [
    ['A {q} nC charge sits inside a closed surface. What is the electric flux through it? (ε₀ = 8.85×10⁻¹²)', 'q:1:100:1', 'q*1e-9/8.85e-12', 'N·m²/C', 'Φ = Q / ε₀', 'Φ = {q}×10⁻⁹/8.85×10⁻¹² = {ans} N·m²/C'],
    ['A charged sphere holds {q} nC. What is the field {r} cm from its centre (outside), in kN/C? (k = 9×10⁹)', 'q:1:100:1 r:5:100:5', '9e9*q*1e-9/(r/100)^2/1000', 'kN/C', 'Outside, it acts like a point charge.', 'E = 9×10⁹ × {q}×10⁻⁹/({r}/100)² = {ans} kN/C'],
    ['A large flat sheet has {s} µC/m² of charge. What field does it make, in kN/C? (ε₀ = 8.85×10⁻¹²)', 's:0.1:10:0.1', 's*1e-6/(2*8.85e-12)/1000', 'kN/C', 'E = σ / 2ε₀', 'E = {s}×10⁻⁶/(2×8.85×10⁻¹²) = {ans} kN/C'],
    ['The flux through a closed surface is {F}×10³ N·m²/C. How much charge is inside (nC)?', 'F:1:500:1', 'F*1e3*8.85e-12*1e9', 'nC', 'Q = ε₀ · Φ', 'Q = 8.85×10⁻¹² × {F}×10³ = {ans} nC'],
    ['Charges of {q1} nC and {q2} nC are inside a closed surface; {q3} nC is outside. What is the flux? (ε₀ = 8.85×10⁻¹²)', 'q1:1:50:1 q2:-20:50:1 q3:1:50:1', '(q1+q2)*1e-9/8.85e-12', 'N·m²/C', 'Only charge INSIDE counts.', 'Φ = ({q1} + {q2})×10⁻⁹/8.85×10⁻¹² = {ans} N·m²/C', 'abs(q1+q2)'],
  ]);
  add('wheatstone', [
    ['A balanced bridge has P = {P} Ω, Q = {Q} Ω, R = {R} Ω. What is S?', 'P:2:50:2 Q:2:50:2 R:2:100:2', 'R*Q/P', 'Ω', 'P/Q = R/S', 'S = {R} × {Q}/{P} = {ans} Ω'],
    ['A balanced bridge has P = {P} Ω, Q = {Q} Ω, S = {S} Ω. What is R?', 'P:2:50:2 Q:2:50:2 S:2:100:2', 'P*S/Q', 'Ω', 'R = P·S/Q', 'R = {P} × {S}/{Q} = {ans} Ω'],
    ['A metre bridge balances at {l} cm with a {R} Ω resistor in the RIGHT gap. What is the unknown in the left gap?', 'l:20:80:1 R:2:50:1', 'R*l/(100-l)', 'Ω', 'X/R = l/(100 − l)', 'X = {R} × {l}/(100 − {l}) = {ans} Ω'],
    ['In a balanced bridge P/Q = {a}, and R = {R} Ω. What is S?', 'a:0.1:10:0.1 R:2:200:2', 'R/a', 'Ω', 'S = R ÷ (P/Q)', 'S = {R}/{a} = {ans} Ω'],
    ['A metre bridge balances at {l} cm with a {R} Ω resistor in the LEFT gap. What is the unknown in the right gap?', 'l:20:80:1 R:2:50:1', 'R*(100-l)/l', 'Ω', 'R/X = l/(100 − l)', 'X = {R} × (100 − {l})/{l} = {ans} Ω'],
  ]);
  add('potentiometer', [
    ['A potentiometer wire has a gradient of {k} V/m. A cell balances at {l} cm. What is its EMF?', 'k:0.005:0.05:0.005 l:10:400:10', 'k*l/100', 'V', 'E = k × l (l in m).', 'E = {k} × {l}/100 = {ans} V'],
    ['Cell 1 ({E1} V) balances at {l1} cm and cell 2 at {l2} cm. What is the EMF of cell 2?', 'E1:1:2:0.05 l1:200:600:10 l2:100:800:10', 'E1*l2/l1', 'V', 'E₁/E₂ = l₁/l₂', 'E₂ = {E1} × {l2}/{l1} = {ans} V'],
    ['A cell balances at {l1} cm on open circuit and at {l2} cm with a {R} Ω shunt. Find its internal resistance.', 'l1:300:800:10 l2:150:700:10 R:2:20:1', 'R*(l1/l2-1)', 'Ω', 'r = R(l₁/l₂ − 1)', 'r = {R} × ({l1}/{l2} − 1) = {ans} Ω', 'l1-l2'],
    ['A {L} m potentiometer wire has {V} V across it. What is the potential gradient?', 'L:1:10:1 V:1:6:0.5', 'V/L', 'V/m', 'k = V / L', 'k = {V}/{L} = {ans} V/m'],
    ['A cell balances at {l} cm on a {L} cm wire that has {V} V across it. What is the EMF?', 'l:50:900:10 L:400:1000:100 V:2:6:0.5', 'V*l/L', 'V', 'E = V × l/L', 'E = {V} × {l}/{L} = {ans} V', 'L-l'],
  ]);
  add('biot', [
    ['A {N}-turn circular coil of radius {R} cm carries {I} A. What is B at its centre (mT)? (μ₀ = 4π×10⁻⁷)', 'N:1:500:10 R:2:20:1 I:0.5:10:0.5', '4e-7*pi*N*I/(2*R/100)*1000', 'mT', 'B = μ₀·N·I / 2R', 'B = 4π×10⁻⁷ × {N} × {I}/(2×{R}/100) = {ans} mT'],
    ['A long straight wire carries {I} A. What is B at {r} cm from it (µT)?', 'I:1:50:1 r:1:50:1', '2e-7*I/(r/100)*1e6', 'µT', 'B = μ₀·I / 2πr', 'B = 2×10⁻⁷ × {I}/({r}/100) = {ans} µT'],
    ['What current is needed for {B} mT at the centre of a {N}-turn coil of radius {R} cm?', 'B:0.1:10:0.1 N:10:500:10 R:2:20:1', 'B/1000*2*R/100/(4e-7*pi*N)', 'A', 'I = 2R·B / (μ₀·N)', 'I = {B}×10⁻³ × 2×{R}/100/(4π×10⁻⁷×{N}) = {ans} A'],
    ['A wire carries {I} A. How far from it (cm) is the field {B} µT?', 'I:1:50:1 B:5:200:5', '2e-7*I/(B*1e-6)*100', 'cm', 'r = μ₀I / (2πB)', 'r = 2×10⁻⁷ × {I}/({B}×10⁻⁶) = {ans} cm'],
    ['A semicircular wire loop of radius {R} cm carries {I} A. What is B at its centre (µT)?', 'R:1:20:1 I:1:20:1', '4e-7*pi*I/(4*R/100)*1e6', 'µT', 'Half a loop gives half the field: μ₀I/4R', 'B = 4π×10⁻⁷ × {I}/(4×{R}/100) = {ans} µT'],
  ]);
  add('ampere', [
    ['A solenoid has {N} turns over {L} cm and carries {I} A. What is B inside it (mT)?', 'N:50:2000:50 L:10:100:5 I:0.5:10:0.5', '4e-7*pi*N/(L/100)*I*1000', 'mT', 'B = μ₀·n·I with n = N/L', 'B = 4π×10⁻⁷ × {N}/({L}/100) × {I} = {ans} mT'],
    ['A long wire carries {I} A. What is B at {r} cm away (µT)?', 'I:1:100:1 r:1:50:1', '2e-7*I/(r/100)*1e6', 'µT', 'Ampère loop around the wire: B·2πr = μ₀I', 'B = 2×10⁻⁷ × {I}/({r}/100) = {ans} µT'],
    ['A solenoid with {n} turns per metre must make {B} mT inside. What current is needed?', 'n:500:10000:500 B:0.5:20:0.5', 'B/1000/(4e-7*pi*n)', 'A', 'I = B / (μ₀·n)', 'I = {B}×10⁻³/(4π×10⁻⁷ × {n}) = {ans} A'],
    ['A toroid has {N} turns and carries {I} A. What is B at radius {r} cm inside it (mT)?', 'N:100:2000:100 I:0.5:10:0.5 r:5:30:1', '4e-7*pi*N*I/(2*pi*r/100)*1000', 'mT', 'B = μ₀·N·I / 2πr', 'B = 4π×10⁻⁷ × {N} × {I}/(2π×{r}/100) = {ans} mT'],
    ['A loop encloses wires carrying {I1} A up and {I2} A down. What is ∮B·dl around it (µT·m)?', 'I1:1:30:1 I2:1:30:1', '4e-7*pi*abs(I1-I2)*1e6', 'µT·m', '∮B·dl = μ₀ × net enclosed current', '∮B·dl = 4π×10⁻⁷ × |{I1} − {I2}| = {ans} µT·m', 'abs(I1-I2)'],
  ]);
  add('photoelectric', [
    ['What is the energy of a photon of wavelength {l} nm (in eV)?', 'l:100:800:5', '1240/l', 'eV', 'E (eV) = 1240 / λ (nm)', 'E = 1240/{l} = {ans} eV'],
    ['Light of {l} nm hits a metal with work function {phi} eV. What is the maximum KE of the electrons (eV)?', 'l:150:450:5 phi:1.8:4.5:0.1', '1240/l-phi', 'eV', 'K_max = hf − φ', 'K = 1240/{l} − {phi} = {ans} eV', '1240/l-phi-0.05'],
    ['Light of {l} nm on a metal with φ = {phi} eV. What stopping voltage is needed?', 'l:150:450:5 phi:1.8:4.5:0.1', '1240/l-phi', 'V', 'eV₀ = K_max', 'V₀ = 1240/{l} − {phi} = {ans} V', '1240/l-phi-0.05'],
    ['A metal has a work function of {phi} eV. What is the longest wavelength that can free electrons (nm)?', 'phi:1.5:6:0.1', '1240/phi', 'nm', 'At threshold, hf = φ', 'λ = 1240/{phi} = {ans} nm'],
    ['Light of frequency {f}×10¹⁴ Hz hits a metal with φ = {phi} eV. What is K_max (eV)? (h = 4.14×10⁻¹⁵ eV·s)', 'f:6:15:0.5 phi:1.8:4:0.1', '4.14e-15*f*1e14-phi', 'eV', 'K = h·f − φ', 'K = 4.14×10⁻¹⁵ × {f}×10¹⁴ − {phi} = {ans} eV', '4.14*f/10-phi-0.05'],
  ]);
  add('debroglie', [
    ['An electron is accelerated through {V} V. What is its de Broglie wavelength (nm)?', 'V:10:10000:10', '1.226/sqrt(V)', 'nm', 'λ ≈ 1.226 / √V nm', 'λ = 1.226/√{V} = {ans} nm'],
    ['A {m} g ball moves at {v} m/s. What is its wavelength (in ×10⁻³⁴ m)? (h = 6.63×10⁻³⁴)', 'm:20:500:10 v:1:50:1', '6.63/(m/1000*v)', '×10⁻³⁴ m', 'λ = h / (m·v)', 'λ = 6.63×10⁻³⁴/({m}×10⁻³ × {v}) = {ans} ×10⁻³⁴ m'],
    ['An electron moves at {v}×10⁶ m/s. What is its wavelength (nm)? (m = 9.11×10⁻³¹ kg)', 'v:0.5:20:0.5', '6.63e-34/(9.11e-31*v*1e6)*1e9', 'nm', 'λ = h / (m·v)', 'λ = 6.63×10⁻³⁴/(9.11×10⁻³¹ × {v}×10⁶) = {ans} nm'],
    ['An electron has wavelength {l} nm. What voltage accelerated it?', 'l:0.01:0.5:0.01', '(1.226/l)^2', 'V', 'V = (1.226 / λ)²', 'V = (1.226/{l})² = {ans} V'],
    ['A proton moves at {v} km/s. What is its wavelength (pm)? (m = 1.67×10⁻²⁷ kg)', 'v:1:500:1', '6.63e-34/(1.67e-27*v*1e3)*1e12', 'pm', 'λ = h / (m·v)', 'λ = 6.63×10⁻³⁴/(1.67×10⁻²⁷ × {v}×10³) = {ans} pm'],
  ]);
  add('bohr', [
    ['What is the energy of the hydrogen electron in level n = {n} (eV)?', 'n:1:30:1', '-13.6/n^2', 'eV', 'Eₙ = −13.6 / n² eV', 'E = −13.6/{n}² = {ans} eV'],
    ['An electron drops from n = {n2} to n = {n1}. What photon energy is released (eV)?', 'n1:1:4:1 n2:5:20:1', '13.6*(1/n1^2-1/n2^2)', 'eV', 'ΔE = 13.6(1/n₁² − 1/n₂²)', 'E = 13.6 × (1/{n1}² − 1/{n2}²) = {ans} eV'],
    ['An electron drops from n = {n2} to n = {n1}. What is the photon\'s wavelength (nm)?', 'n1:1:4:1 n2:5:20:1', '1240/(13.6*(1/n1^2-1/n2^2))', 'nm', 'Find ΔE, then λ = 1240/ΔE', 'λ = 1240/(13.6×(1/{n1}² − 1/{n2}²)) = {ans} nm'],
    ['How much energy frees an electron from level n = {n} of hydrogen (eV)?', 'n:1:30:1', '13.6/n^2', 'eV', 'Ionisation energy = |Eₙ|', 'E = 13.6/{n}² = {ans} eV'],
    ['What is the radius of Bohr orbit n = {n} in hydrogen (nm)? (r₁ = 0.053 nm)', 'n:1:40:1', '0.053*n^2', 'nm', 'rₙ = r₁ × n²', 'r = 0.053 × {n}² = {ans} nm'],
  ]);

  /* ---------- generator ---------- */
  const SIZE = 100, cache = {};
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = hash(seed) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const shuffle = (arr, seed) => { const r = rng(seed), a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const parseVars = s => s.trim().split(/\s+/).map(x => { const [n, min, max, step] = x.split(':'); return { n, min: +min, max: +max, step: +step }; });
  const lawOf = gid => { const g = (window.GAMES || []).find(x => x.id === gid); return g ? g.law : gid; };

  function get(gid) {
    if (cache[gid]) return cache[gid];
    const tpl = T[gid]; if (!tpl || !window.CR) return [];
    const r = rng('qbank|' + gid), out = [], seen = new Set();
    const per = Math.ceil(SIZE / tpl.length);
    const tryMake = (t, ti) => {
      const [text, vs, formula, unit, hint, sol, cond] = t; const vars = parseVars(vs), vals = {};
      vars.forEach(v => { const n = Math.max(0, Math.floor((v.max - v.min) / v.step + 1e-9)); vals[v.n] = +(v.min + Math.floor(r() * (n + 1)) * v.step).toFixed(6); });
      let ans; try { ans = CR.evaluate(formula, vals); if (cond && !(CR.evaluate(cond, vals) > 0)) return false; } catch (e) { return false; }
      if (!isFinite(ans) || ans === 0) return false;
      const all = { ...vals, ans }, q = CR.fill(text, vals); if (seen.has(q)) return false; seen.add(q);
      out.push({ id: 'qb-' + gid + '-' + ti + '-' + out.length, type: 'num', game: gid, topic: lawOf(gid), text: q, answer: +(+ans).toPrecision(6), unit, tol: 2,
        hints: [hint], solution: CR.fill(sol, all), points: 10, working: true, tpl: ti });
      return true;
    };
    // fair share per template first, then top up round-robin
    tpl.forEach((t, ti) => { let made = 0, tries = 0; while (made < per && tries++ < 600 && out.length < SIZE) if (tryMake(t, ti)) made++; });
    let ti = 0, guard = 0; while (out.length < SIZE && guard++ < 20000) { tryMake(tpl[ti % tpl.length], ti % tpl.length); ti++; }
    // interleave templates so consecutive questions vary, and number them 1..100
    const byT = tpl.map((_, i) => out.filter(q => q.tpl === i)), mixed = [];
    for (let k = 0; mixed.length < out.length; k++) byT.forEach(list => { if (list[k]) mixed.push(list[k]); });
    mixed.forEach((q, i) => { q.id = 'qb-' + gid + '-' + String(i + 1).padStart(3, '0'); q.no = i + 1; });
    return (cache[gid] = mixed);
  }
  const byId = id => { const m = /^qb-(\w+)-(\d+)$/.exec(id || ''); if (!m) return null; return get(m[1])[+m[2] - 1] || null; };
  // this learner's own order of the bank (seeded → stable across visits, different per learner)
  const order = (gid, seed) => shuffle(get(gid).map((_, i) => i), 'order|' + gid + '|' + seed);
  /* k-th distinct set of n questions. The bank is split into n pools (one per slot) of m questions.
     Slot 0 shows digit d0 of k (base m); slot j shows (d_j + j·d0) mod m. Different k → different set
     for every k below capacity m^n (≥ 100 for any n). Neighbouring k's differ in every slot. */
  function setFor(gid, n, k, salt) {
    const N = get(gid).length; n = Math.max(1, Math.min(n, N)); const m = Math.floor(N / n);
    const perm = shuffle(get(gid).map((_, i) => i), 'set|' + gid + '|' + salt);
    const cap = capacity(gid, n); k = ((k % cap) + cap) % cap;
    const d = []; let x = k; for (let j = 0; j < n; j++) { d.push(x % m); x = Math.floor(x / m); }
    return d.map((dj, j) => perm[j * m + (j === 0 ? dj : (dj + j * d[0]) % m)]);
  }
  const capacity = (gid, n) => { const N = get(gid).length || SIZE, m = Math.floor(N / Math.max(1, n)); return Math.min(1e9, Math.pow(m, Math.max(1, n))); };
  const has = gid => !!T[gid];
  return { get, byId, order, setFor, capacity, has, SIZE, hash, templates: T };
})();

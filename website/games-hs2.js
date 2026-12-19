/* ================= HIGH SCHOOL · Grade 12 maths topics (syllabus topics H10–H16) =================
   Inverse trigonometric functions, determinants and linear equations, continuity and differentiability,
   integrals, area under and between curves, vector algebra, lines and planes in 3D.
   One game per topic, four rounds each, placed in the matching high-school unit. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, rd, note, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch } = K2, { pic, dot, line, axes, w } = H;
  /* ---- motion (drawing only): the shared clock stays 0 under reduced motion, so every picture is complete when still ---- */
  const now = () => ANIM_NOW(), TAU = Math.PI * 2, fr = x => x - Math.floor(x), fade = u => Math.max(0, Math.min(1, u / 0.06, (1 - u) / 0.06));
  const blob = (ctx, x, y, r, col, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };
  // the icon row of a numeric round, in motion: icons ride a travelling sine wave; planes fly, the compass needle sways, the tap drips
  const MODE = { '🧭':'sway', '✈️':'fly', '🛫':'fly', '🚰':'drip' };
  const arow = (ctx, icon, n, y) => { const m = MODE[icon] || 'wave', t = now(), x0 = 480 - n * 26;
    if (m === 'fly') { const dx = (t * 30) % 52; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 6, y - 40, n * 52 + 6, 60); ctx.clip(); for (let j = -1; j < n; j++) U.text(ctx, icon, x0 + j * 52 + dx, y, { size:30 }); ctx.restore(); return; }
    for (let i = 0; i < n; i++) { const cx = x0 + i * 52 + 17, cy = y - 10; let dy = 0, rot = 0;
      if (m === 'wave') dy = -6 * Math.sin(TAU * (t / 3 - i / n));
      if (m === 'sway') rot = 0.25 * Math.sin(TAU * t / 3 + i * 0.4);
      if (m === 'drip') { const q = fr(t / 1.4 + i * 0.29); ctx.save(); ctx.globalAlpha = 0.8 * Math.sin(Math.PI * q); ctx.fillStyle = '#3a6fd8'; ctx.beginPath(); ctx.arc(cx + 6, cy + 18 + q * 30, 3, 0, TAU); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.translate(cx, cy + dy); ctx.rotate(rot); U.text(ctx, icon, 0, 10, { size:30, align:'center' }); ctx.restore(); } };
  // numeric round: same layout and checks as MSK2.num; only the icon row moves
  const num = (t, m, ans, c, why, icon, ln) => rd(t, m, ans, c, why, (ctx, v, r) => { big(ctx, fmt(v), K2.T(r.ctl.v.label), 200); if (icon) arow(ctx, icon, 8, 320); if (ln) { const x = ln(v); note(ctx, x[0], 420, SOFT); } });
  const CH = 'High School Maths · Grade 12';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  // a ramp at angle v (degrees) with the length along the slope fixed
  const ramp = (L, h) => (ctx, v) => { const s = 120, a = v * Math.PI / 180, x0 = 150, y0 = 420, x1 = x0 + L * s * Math.cos(a), y1 = y0 - L * s * Math.sin(a);
    line(ctx, x0, y0, x0 + L * s + 40, y0, SOFT, 2); ctx.fillStyle = '#d9cfff'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x1, y0); ctx.closePath(); ctx.fill();
    line(ctx, x0, y0, x1, y1, ORG, 5); line(ctx, x1, y1, x1, y0, BLU, 3); line(ctx, x0, y0 - h * s, x0 + L * s + 40, y0 - h * s, GRN, 2);
    U.text(ctx, h + ' m', x0 + L * s + 50, y0 - h * s + 6, { size:18, color:GRN }); U.text(ctx, L + ' m', (x0 + x1) / 2 - 40, (y0 + y1) / 2 - 12, { size:18, color:ORG });
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, y0, 50, 0, -a, true); ctx.stroke();
    if (now() > 0) { const u = fr(now() / 3.5), cx = x0 + (x1 - x0) * u, cy = y0 + (y1 - y0) * u, al = fade(u); ctx.save(); ctx.globalAlpha = al; ctx.setLineDash([4, 4]); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, y0); ctx.stroke(); ctx.setLineDash([]);
      ctx.translate(cx, cy); ctx.rotate(-a); ctx.fillStyle = VIO; U.rr(ctx, -12, -18, 24, 16, 4); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-6, -2, 3, 0, TAU); ctx.arc(6, -2, 3, 0, TAU); ctx.fill(); ctx.restore(); } };
  // a function graph with a shaded region; f top, g bottom, from a to b
  const graph = (f, g, a, b, X0, X1, Y0, Y1) => ctx => { const L = 90, R = 640, T = 110, B = 470, X = x => L + (x - X0) / (X1 - X0) * (R - L), Y = y => B - (y - Y0) / (Y1 - Y0) * (B - T);
    ctx.fillStyle = 'rgba(58,111,216,.28)'; ctx.beginPath(); for (let x = a; x <= b + 1e-9; x += (b - a) / 80) ctx.lineTo(X(x), Y(f(x))); for (let x = b; x >= a - 1e-9; x -= (b - a) / 80) ctx.lineTo(X(x), Y(g(x))); ctx.closePath(); ctx.fill();
    line(ctx, L, Y(0), R, Y(0), SOFT, 2); line(ctx, X(Math.max(X0, 0)), T, X(Math.max(X0, 0)), B, SOFT, 2);
    [f, g].forEach((h, i) => { ctx.strokeStyle = i ? ORG : BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let x = X0; x <= X1 + 1e-9; x += (X1 - X0) / 120) { const y = h(x); if (y < Y0 - 1 || y > Y1 + 1) continue; ctx.lineTo(X(x), Y(y)); } ctx.stroke(); });
    [a, b].forEach(x => U.text(ctx, fmt(x), X(x), Y(0) + 22, { align:'center', size:14, color:INK }));
    if (now() > 0) { const u = fr(now() / 5), xe = a + (b - a) * Math.min(1, u / 0.8), al = u < 0.8 ? 1 : 1 - (u - 0.8) / 0.2; ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = 'rgba(58,111,216,.35)'; ctx.beginPath();
      for (let i = 0; i <= 50; i++) { const x = a + (xe - a) * i / 50; ctx.lineTo(X(x), Y(f(x))); } for (let i = 50; i >= 0; i--) { const x = a + (xe - a) * i / 50; ctx.lineTo(X(x), Y(g(x))); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(xe), Y(f(xe))); ctx.lineTo(X(xe), Y(g(xe))); ctx.stroke(); ctx.restore(); blob(ctx, X(xe), Y(f(xe)), 6, VIO, al); } };
  // a road made of two pieces joined at x = 2: y = kx + 1 (left) and y = x² (right)
  const road = (ctx, k) => { const L = 90, R = 640, T = 110, B = 470, X = x => L + x / 4 * (R - L), Y = y => B - y / 16 * (B - T); axes(ctx, L, B, 0, 0); line(ctx, L, B, R, B, SOFT, 2); line(ctx, L, B, L, T, SOFT, 2);
    ctx.strokeStyle = ORG; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X(0), Y(1)); ctx.lineTo(X(2), Y(2 * k + 1)); ctx.stroke();
    ctx.strokeStyle = BLU; ctx.beginPath(); for (let x = 2; x <= 4; x += 0.05) ctx.lineTo(X(x), Y(x * x)); ctx.stroke();
    dot(ctx, X(2), Y(2 * k + 1), ORG, 8); dot(ctx, X(2), Y(4), BLU, 8);
    if (now() > 0) { const u = fr(now() / 5), x = 4 * u, y = x <= 2 ? k * x + 1 : x * x; if (y <= 16.5) blob(ctx, X(x), Y(y) - 9, 8, VIO, fade(u)); } const ok = Math.abs(2 * k + 1 - 4) < 0.01; U.text(ctx, '', X(2) - 40, Y(4) - 20, { size:30, color:ok ? GRN : RED }); U.text(ctx, '2', X(2), B + 22, { align:'center', size:14, color:INK }); };
  // two force/displacement arrows from the origin
  const arrows = (A, Bv) => ctx => { const ox = 200, oy = 400, s = 60; line(ctx, ox - 40, oy, ox + 380, oy, SOFT, 2); line(ctx, ox, oy + 40, ox, oy - 300, SOFT, 2);
    [[A, ORG, 'F'], [Bv, BLU, 'd']].forEach(([v, c, n]) => { const x = ox + v[0] * s, y = oy - v[1] * s; line(ctx, ox, oy, x, y, c, 5); dot(ctx, x, y, c, 8); U.text(ctx, n + ' = (' + v.join(', ') + ')', x + 12, y - 8, { size:18, color:c }); });
    if (now() > 0) { const u = fr(now() / 4), bx = ox + Bv[0] * s * u, by = oy - Bv[1] * s * u, al = fade(u); ctx.save(); ctx.globalAlpha = al * 0.55; line(ctx, bx, by, bx + A[0] * s * 0.35, by - A[1] * s * 0.35, ORG, 3); ctx.globalAlpha = al;
      ctx.fillStyle = '#c9a27a'; ctx.fillRect(bx - 11, by - 11, 22, 22); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(bx - 11, by - 11, 22, 22); ctx.restore(); } };

  /* ================= H10 · Inverse trigonometric functions ================= */
  G('m-trig')('H10', 'hsinvtrig', '🧭', 'Ramp Angle Finder', 'Inverse Trigonometric Functions',
    'Sine is not one-one over all angles, so to reverse it we keep only one <b>principal branch</b>. sin⁻¹ x gives an angle in [−π/2, π/2], cos⁻¹ x in [0, π] and tan⁻¹ x in (−π/2, π/2). Useful identities: <b>sin⁻¹ x + cos⁻¹ x = π/2</b>, and tan⁻¹ x + tan⁻¹ y = tan⁻¹((x + y)/(1 − xy)) when xy < 1.',
    'sin⁻¹: [−π/2, π/2]      cos⁻¹: [0, π]      tan⁻¹: (−π/2, π/2)      sin⁻¹ x + cos⁻¹ x = π/2',
    'An inverse trig function answers "which angle has this ratio?". Pick the angle from the principal branch only.',
    'Measure the rise and the slope length of a ramp, then use sin⁻¹ to find its angle.',
    [ pic('Ramp angle', 'A ramp rises <b>1 m</b> along a slope <b>2 m</b> long. Tilt it until it just reaches the green line: what is its angle, sin⁻¹(½), in degrees?', 30, [0, 90, 5, 'angle (°)'], 'sin θ = 1/2, so θ = sin⁻¹(½) = 30°.', ramp(2, 1)),
      num('Principal value', 'What is the <b>principal value</b> of cos⁻¹(−½), in degrees?', 120, [0, 180, 5, 'angle (°)'], 'cos⁻¹ gives an angle between 0° and 180°. cos 120° = −½, so the answer is 120°.', '🧭', w('cos 120° = −0.5')),
      num('Sum identity', 'What is <b>sin⁻¹(0.3) + cos⁻¹(0.3)</b>, in degrees?', 90, [0, 180, 5, 'angle (°)'], 'For every x between −1 and 1, sin⁻¹ x + cos⁻¹ x = π/2 = 90°.', '🧭', w('sin⁻¹ x + cos⁻¹ x = π/2')),
      ch('Range of tan⁻¹', 'What is the range of the principal value of <b>tan⁻¹ x</b>?', ['[0, π]', '(−π/2, π/2)', '[−π, π]', '(0, π)'], 2, 'tan⁻¹ x takes values strictly between −π/2 and π/2; tan is undefined at ±π/2.') ]);

  /* ================= H11 · Determinants, inverse and linear equations ================= */
  G('m-pre')('H11', 'hsdet', '🧮', 'Equation Cracker', 'Determinants, Inverse of a Matrix & Linear Equations',
    'The <b>determinant</b> of [[a, b], [c, d]] is ad − bc. A square matrix has an <b>inverse</b> only if its determinant is not zero: A⁻¹ = adj A ÷ det A. A system AX = B with det A ≠ 0 has exactly one solution, X = A⁻¹B, which Cramer\'s rule writes as x = Dₓ/D, y = Dᵧ/D. If det A = 0 there is no solution or there are infinitely many.',
    'det [[a, b], [c, d]] = ad − bc      A⁻¹ = adj A ÷ det A      Cramer: x = Dₓ ÷ D      triangular matrix: det = product of the diagonal',
    'Multiply down the main diagonal and subtract the other diagonal. For Cramer\'s rule, replace one column with the right-hand side.',
    'Write two equations about the prices of pens and books and solve them with Cramer\'s rule.',
    [ num('2 × 2 determinant', 'Find the determinant of the matrix <b>[[3, 2], [1, 4]]</b>.', 10, [0, 20, 1, 'determinant'], '3 × 4 − 2 × 1 = 12 − 2 = 10.', '🧮', w('3 × 4 − 2 × 1')),
      num('Cramer\'s rule', 'Solve <b>2x + y = 7</b> and <b>x − y = 2</b> with Cramer\'s rule. What is <b>x</b>?', 3, [0, 10, 1, 'x'], 'D = 2(−1) − 1(1) = −3 and Dₓ = 7(−1) − 1(2) = −9, so x = −9 ÷ −3 = 3. Then y = 1.', '🧮', v => ['2 × ' + v + ' + y = 7   →   y = ' + (7 - 2 * v) + '      ' + v + ' − (' + (7 - 2 * v) + ') = ' + (v - (7 - 2 * v)), v - (7 - 2 * v) === 2]),
      ch('No inverse', 'For which value of k does the matrix <b>[[2, 4], [1, k]]</b> have <b>no inverse</b>?', ['k = 0', 'k = 1', 'k = 2', 'k = 4'], 3, 'det = 2k − 4. The matrix has no inverse when det = 0, so k = 2.'),
      num('3 × 3 determinant', 'Find the determinant of <b>[[1, 2, 3], [0, 4, 5], [0, 0, 6]]</b>.', 24, [0, 50, 1, 'determinant'], 'The matrix is triangular, so its determinant is the product of the diagonal: 1 × 4 × 6 = 24.', '🧮', w('1 × 4 × 6')) ]);

  /* ================= H12 · Continuity and differentiability ================= */
  G('m-calc')('H12', 'hscontinuity', '🛣️', 'Smooth Road Builder', 'Continuity & Differentiability',
    'A function is <b>continuous</b> at x = a if lim f(x) as x → a equals f(a): its graph can be drawn without lifting the pen. It is <b>differentiable</b> at a if the slopes from the left and right agree. Every differentiable function is continuous, but not every continuous one is differentiable: |x| has a corner at 0. The <b>chain rule</b> differentiates a function inside a function: d/dx f(g(x)) = f′(g(x)) · g′(x).',
    'continuous at a: lim f(x) = f(a)      differentiable ⇒ continuous      chain rule: (f ∘ g)′ = f′(g) · g′      implicit: x² + y² = r² ⇒ dy/dx = −x/y',
    'For a road made of two pieces, make the two heights equal where they meet. For a chain rule, differentiate the outside, then multiply by the derivative of the inside.',
    'Draw |x| and x² near 0. Which one has a sharp corner?',
    [ pic('Join the road', 'A road follows <b>y = kx + 1</b> for x ≤ 2 and <b>y = x²</b> for x > 2. Choose k so that the road is <b>continuous</b> at x = 2.', 1.5, [0, 4, 0.25, 'k'], 'The two pieces meet when 2k + 1 = 2² = 4, so k = 1.5.', road),
      ch('A corner', 'At x = 0, the function f(x) = |x| is…', ['Neither continuous nor differentiable', 'Differentiable but not continuous', 'Continuous but not differentiable', 'Continuous and differentiable'], 3, 'The graph has no gap, but the slope jumps from −1 to +1 at 0, so there is a corner and no derivative there.'),
      num('Chain rule', 'y = (2x + 1)³. What is <b>dy/dx</b> at <b>x = 1</b>?', 54, [0, 100, 1, 'dy/dx'], 'dy/dx = 3(2x + 1)² × 2. At x = 1: 3 × 3² × 2 = 54.', '⛓️', w('3 × (2 × 1 + 1)² × 2')),
      num('Implicit slope', 'On the circle <b>x² + y² = 25</b>, what is the slope <b>dy/dx</b> at the point <b>(3, 4)</b>?', -0.75, [-2, 2, 0.25, 'slope'], 'Differentiate both sides: 2x + 2y·dy/dx = 0, so dy/dx = −x/y = −3/4 = −0.75.', '⭕', w('−x ÷ y = −3 ÷ 4')) ]);

  /* ================= H13 · Integrals ================= */
  G('m-calc')('H13', 'hsintegral', '🚰', 'Flow Meter', 'Integrals: Antiderivatives & Definite Integrals',
    '<b>Integration</b> reverses differentiation: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C. A <b>definite integral</b> ∫ₐᵇ f(x) dx = F(b) − F(a) adds up f over [a, b], so a rate integrated over time gives a total. Methods for harder integrals: <b>substitution</b>, <b>integration by parts</b> (∫u dv = uv − ∫v du) and <b>partial fractions</b>.',
    '∫xⁿ dx = xⁿ⁺¹/(n + 1) + C      ∫ₐᵇ f(x) dx = F(b) − F(a)      by parts: ∫u dv = uv − ∫v du',
    'Find an antiderivative F, then work out F(top limit) − F(bottom limit). Look for a function and its derivative side by side: that calls for substitution.',
    'Note your water meter reading at the start and end of a day: the difference is the integral of the flow rate.',
    [ num('Power rule', 'Work out <b>∫₀³ x² dx</b>.', 9, [0, 20, 0.5, 'integral'], 'An antiderivative is x³/3. 3³/3 − 0 = 27/3 = 9.', '📐', w('3³ ÷ 3 − 0³ ÷ 3')),
      num('Fill the tank', 'Water flows into a tank at <b>r(t) = 2t + 3</b> litres per minute. How many litres flow in during the <b>first 4 minutes</b>?', 28, [0, 50, 1, 'litres'], '∫₀⁴ (2t + 3) dt = [t² + 3t]₀⁴ = 16 + 12 = 28 litres.', '🚰', w('4² + 3 × 4')),
      ch('Substitution', 'Which is <b>∫ 2x cos(x²) dx</b>?', ['sin(x²) + C', 'cos(x²) + C', '2 sin(x²) + C', '−sin(x²) + C'], 1, 'Put u = x², so du = 2x dx and the integral becomes ∫cos u du = sin u + C = sin(x²) + C.'),
      num('By parts', 'Work out <b>∫₀¹ x·eˣ dx</b> using integration by parts.', 1, [0, 3, 0.5, 'integral'], '∫x eˣ dx = x eˣ − eˣ. From 0 to 1: (e − e) − (0 − 1) = 1.', '🧩', w('[x eˣ − eˣ] from 0 to 1')) ]);

  /* ================= H14 · Area under and between curves ================= */
  G('m-calc')('H14', 'hsarea', '🏞️', 'Plot Surveyor', 'Area Under & Between Curves',
    'The area between y = f(x) and the x-axis from a to b is ∫ₐᵇ |f(x)| dx. The area <b>between two curves</b> is ∫ (top curve − bottom curve) dx between the points where they meet. A plain integral counts area below the axis as negative, so split the interval where the curve crosses the axis.',
    'area under f = ∫ₐᵇ f(x) dx (f ≥ 0)      between curves = ∫ (top − bottom) dx      below the axis: take |∫|',
    'Sketch first. Find where the curves meet, decide which is on top, then integrate top minus bottom.',
    'Draw y = sin x from 0 to 2π. Shade the part above and the part below the axis: are they the same size?',
    [ pic('Under a curve', 'Find the area under <b>y = x² + 1</b> from <b>x = 0</b> to <b>x = 3</b>.', 12, [0, 30, 0.5, 'area'], '∫₀³ (x² + 1) dx = [x³/3 + x]₀³ = 9 + 3 = 12.', graph(x => x * x + 1, () => 0, 0, 3, -0.5, 3.5, -1, 13)),
      pic('Between two curves', 'Find the area between <b>y = 9</b> and <b>y = x²</b>.', 36, [0, 60, 1, 'area'], 'They meet at x = ±3. ∫₋₃³ (9 − x²) dx = [9x − x³/3]₋₃³ = 18 + 18 = 36.', graph(() => 9, x => x * x, -3, 3, -4, 4, -1, 12)),
      num('Above and below', 'What is the <b>total area</b> between y = sin x and the x-axis from <b>0</b> to <b>2π</b>?', 4, [0, 8, 0.5, 'area'], 'From 0 to π the area is 2, and from π to 2π it is another 2 (below the axis). Total 4.', '〰️', w('|∫₀^π sin x dx| + |∫π^2π sin x dx|')),
      ch('Why zero?', 'Why does <b>∫₀^2π sin x dx</b> come out as <b>0</b>?', ['The part below the axis cancels the part above', 'sin x is always 0', 'The curve encloses no area', 'Integrals of trig functions are always 0'], 1, 'The integral counts area below the axis as negative, so +2 and −2 cancel. The total area is still 4.') ]);

  /* ================= H15 · Vector algebra ================= */
  G('m-geo')('H15', 'hsvector', '🏹', 'Force & Torque Lab', 'Vector Algebra: Dot & Cross Products, Direction Cosines',
    'The <b>dot product</b> a · b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃ is a number; it is zero when the vectors are perpendicular, and work = F · d. The <b>cross product</b> a × b is a vector perpendicular to both, with size |a||b| sin θ, the area of the parallelogram they make; torque = r × F. The <b>direction cosines</b> l, m, n of a vector are its components divided by its length, and l² + m² + n² = 1.',
    'a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ      |a × b| = |a||b| sin θ = parallelogram area      l² + m² + n² = 1',
    'For an angle, divide the dot product by the two lengths and take cos⁻¹. For an area, use the size of the cross product.',
    'Push a box along the floor at an angle. Which part of your force does the work?',
    [ pic('Work done', 'A force <b>F = 3i + 4j</b> newtons moves a box through <b>d = 2i + j</b> metres. How much <b>work</b> is done?', 10, [0, 30, 1, 'work (J)'], 'W = F · d = 3 × 2 + 4 × 1 = 10 J.', arrows([3, 4], [2, 1])),
      num('Angle between', 'What is the angle between <b>a = i + j</b> and <b>b = i</b>, in degrees?', 45, [0, 180, 5, 'angle (°)'], 'cos θ = (a · b)/(|a||b|) = 1/(√2 × 1), so θ = 45°.', '📐', w('cos θ = 1 ÷ √2')),
      num('Parallelogram area', 'What is the area of the parallelogram formed by <b>a = 3i</b> and <b>b = 4j</b>?', 12, [0, 30, 1, 'area'], '|a × b| = |a||b| sin 90° = 3 × 4 × 1 = 12.', '▱', w('3 × 4 × sin 90°')),
      ch('Direction cosines', 'If l, m and n are the direction cosines of a line, what is <b>l² + m² + n²</b>?', ['0', '3', 'It depends on the line', '1'], 4, 'They are the components of a unit vector, so l² + m² + n² = 1 for every line.') ]);

  /* ================= H16 · Lines and planes in 3D ================= */
  G('m-geo')('H16', 'hsplane', '✈️', 'Flight Path Planner', 'Lines & Planes in Three Dimensions',
    'A <b>line</b> through the point a in the direction b is r = a + λb: each value of λ gives one point. A <b>plane</b> with normal vector (A, B, C) is Ax + By + Cz = D. The <b>distance</b> from (x₁, y₁, z₁) to that plane is |Ax₁ + By₁ + Cz₁ − D| ÷ √(A² + B² + C²). Two planes are parallel when their normals are parallel, and the angle between planes is the angle between their normals.',
    'line: r = a + λb      plane: Ax + By + Cz = D, normal (A, B, C)      distance = |Ax₁ + By₁ + Cz₁ − D| ÷ √(A² + B² + C²)',
    'Put the point into the plane\'s left side, subtract D, and divide by the length of the normal.',
    'Hold a pencil against a book cover. When is the pencil parallel to the cover, and when is it perpendicular?',
    [ num('Distance from the origin', 'How far is the origin from the plane <b>2x + y + 2z = 12</b>?', 4, [0, 10, 0.5, 'distance'], '|0 − 12| ÷ √(4 + 1 + 4) = 12 ÷ 3 = 4.', '✈️', w('12 ÷ √(2² + 1² + 2²)')),
      num('A point on the line', 'A flight path is <b>r = (1, 2, 3) + λ(2, 1, 0)</b>. What is the <b>x-coordinate</b> of the plane at λ = 3?', 7, [0, 15, 1, 'x'], 'x = 1 + 3 × 2 = 7. The point is (7, 5, 3).', '🛫', w('1 + 3 × 2')),
      ch('Two planes', 'The planes <b>x + 2y + 3z = 4</b> and <b>2x + 4y + 6z = 5</b> are…', ['Perpendicular', 'The same plane', 'At 45° to each other', 'Parallel'], 4, 'Their normals (1, 2, 3) and (2, 4, 6) point the same way, but 2 × 4 ≠ 5, so they are parallel and different.'),
      num('Point to plane', 'How far is the point <b>(1, 1, 1)</b> from the plane <b>x + 2y + 2z = 14</b>?', 3, [0, 10, 0.5, 'distance'], '|1 + 2 + 2 − 14| ÷ √(1 + 4 + 4) = 9 ÷ 3 = 3.', '📍', w('|1 + 2 + 2 − 14| ÷ 3')) ]);
})();

/* ================= HIGH SCHOOL · Maths: tangents, normals and mean value theorems (syllabus topic H40) =================
   Six rounds: slope of a tangent, slope of the normal, tangent parallel to a line, angle between two curves,
   Rolle's theorem, Lagrange's mean value theorem. Each picture draws the curve on axes; the tangent line follows
   the slider, the normal and the secant chord are drawn where they matter. Canvas words go through T(). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Maths · Applications of Derivatives';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 560, y, 370, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 582, y + 46, { size:22, color: on ? '#fff' : VIO }); fit(ctx, T(o), 620, y + 46, 290, { size:24, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- a coordinate box: screen rectangle [L, R] × [Tp, B] showing x in [x0, x1], y in [y0, y1] ---- */
  const box = (L, Tp, R, B, x0, x1, y0, y1) => ({ L, T:Tp, R, B, x0, x1, y0, y1, X:x => L + (x - x0) / (x1 - x0) * (R - L), Y:y => B - (y - y0) / (y1 - y0) * (B - Tp) });
  const clip = (ctx, b, f) => { ctx.save(); ctx.beginPath(); ctx.rect(b.L, b.T, b.R - b.L, b.B - b.T); ctx.clip(); f(); ctx.restore(); };
  const grid = (ctx, b, dx, dy) => { ctx.fillStyle = '#fbfaff'; ctx.fillRect(b.L, b.T, b.R - b.L, b.B - b.T);
    ctx.strokeStyle = '#e6e1f5'; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = Math.ceil(b.x0 / dx) * dx; x <= b.x1 + 1e-9; x += dx) { ctx.moveTo(b.X(x), b.T); ctx.lineTo(b.X(x), b.B); }
    for (let y = Math.ceil(b.y0 / dy) * dy; y <= b.y1 + 1e-9; y += dy) { ctx.moveTo(b.L, b.Y(y)); ctx.lineTo(b.R, b.Y(y)); } ctx.stroke();
    const ox = b.X(Math.min(Math.max(0, b.x0), b.x1)), oy = b.Y(Math.min(Math.max(0, b.y0), b.y1)); line(ctx, b.L, oy, b.R, oy, SOFT, 2); line(ctx, ox, b.T, ox, b.B, SOFT, 2);
    for (let x = Math.ceil(b.x0 / dx) * dx; x <= b.x1 + 1e-9; x += dx) if (Math.abs(x) > 1e-9) U.text(ctx, fmt(x), b.X(x), oy + 18, { align:'center', size:12, color:SOFT });
    for (let y = Math.ceil(b.y0 / dy) * dy; y <= b.y1 + 1e-9; y += dy) if (Math.abs(y) > 1e-9) U.text(ctx, fmt(y), ox - 8, b.Y(y) + 4, { align:'right', size:12, color:SOFT });
    U.text(ctx, 'x', b.R - 12, oy - 8, { size:15, color:SOFT }); U.text(ctx, 'y', ox + 8, b.T + 16, { size:15, color:SOFT }); };
  // a bead that rides along the curve from left to right at an even pace in x (no tangent drawn, so it hints at nothing)
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const bead = (ctx, b, f, col, ph = 0, xa = b.x0, xb = b.x1) => clip(ctx, b, () => { const x = xa + (xb - xa) * ((now() / 7 + ph) % 1), X = b.X(x), Y = b.Y(f(x));
    dot(ctx, X, Y, '#fff', 8); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X, Y, 7, 0, 7); ctx.stroke(); });
  const curve = (ctx, b, f, col, lw = 4) => clip(ctx, b, () => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); const n = 160;
    for (let i = 0; i <= n; i++) { const x = b.x0 + (b.x1 - b.x0) * i / n; i ? ctx.lineTo(b.X(x), b.Y(f(x))) : ctx.moveTo(b.X(x), b.Y(f(x))); } ctx.stroke(); });
  // straight line through (px, py) with slope m, across the whole box
  const sline = (ctx, b, px, py, m, col, lw = 3, dash) => clip(ctx, b, () => { if (dash) ctx.setLineDash(dash); line(ctx, b.X(b.x0), b.Y(py + m * (b.x0 - px)), b.X(b.x1), b.Y(py + m * (b.x1 - px)), col, lw); ctx.setLineDash([]); });
  // a label in a small white tag, kept inside the box
  const tag = (ctx, s, x, y, col) => { ctx.save(); ctx.font = '800 16px "Nunito", "Noto Sans", sans-serif'; const w = ctx.measureText(s).width + 16; ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, x - w / 2, y - 18, w, 26, 9); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); U.text(ctx, s, x, y + 1, { align:'center', size:16, color:col }); };
  const info = (ctx, rows) => rows.forEach(([s, c], i) => fit(ctx, s, 810, 236 + i * 34, 230, { align:'center', size:19, color:c || INK }));

  /* ---- the curves ---- */
  const f1 = x => x * x - 3 * x, d1 = x => 2 * x - 3;              // rounds 1–4
  const g4 = x => 3 - x * x / 3;                                    // round 4
  const f5 = x => x * x - 4 * x + 3, d5 = x => 2 * x - 4;          // Rolle, [1, 3]
  const f6 = x => x * x * x - 2 * x * x - 10 * x, d6 = x => 3 * x * x - 4 * x - 10;   // Lagrange, [0, 5]
  const B1 = () => box(70, 86, 660, 494, -1.5, 5.5, -4, 12);

  /* ---- round pictures ---- */
  // 1: the tangent at (4, 4) turns with the slider
  const tanPic = (ctx, m) => { const b = B1(); grid(ctx, b, 1, 2); curve(ctx, b, f1, BLU); bead(ctx, b, f1, BLU, 0, -1.5, 5.3); sline(ctx, b, 4, 4, m, ORG, 4); dot(ctx, b.X(4), b.Y(4), RED, 8);
    tag(ctx, '(4, 4)', b.X(4) + 46, b.Y(4) + 26, RED); tag(ctx, 'y = x² − 3x', b.X(0.6), b.Y(9.5), BLU);
    info(ctx, [[T('tangent') + ': y − 4 = m(x − 4)', ORG]]); };
  // 2: tangent and normal at (4, 4), drawn with equal x and y scales so the right angle looks right
  const normPic = ctx => { const b = box(44, 86, 530, 494, -3.5, 8.65, -2.6, 7.6); grid(ctx, b, 1, 1); curve(ctx, b, f1, BLU); bead(ctx, b, f1, BLU, 0, -1.3, 4.35);
    sline(ctx, b, 4, 4, 5, ORG, 4); sline(ctx, b, 4, 4, -0.2, GRN, 4, [10, 7]); const px = b.X(4), py = b.Y(4);
    const n1 = Math.hypot(1, 5), n2 = Math.hypot(1, 0.2), u = [1 / n1, -5 / n1], v = [-1 / n2, -0.2 / n2], s = 16;
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + s * u[0], py + s * u[1]); ctx.lineTo(px + s * (u[0] + v[0]), py + s * (u[1] + v[1])); ctx.lineTo(px + s * v[0], py + s * v[1]); ctx.stroke();
    dot(ctx, px, py, RED, 8); tag(ctx, T('tangent'), b.X(5.6), b.Y(6.6), ORG); tag(ctx, T('normal'), b.X(-1.8), b.Y(4.36) - 22, GRN);
    tag(ctx, '(4, 4)', px + 44, py + 28, RED); tag(ctx, 'y = x² − 3x', b.X(-1.3), b.Y(-1.6), BLU); };
  // 3: tangent at the slider's x, with the line y = x + 5 for comparison
  const parPic = (ctx, x) => { const b = B1(); grid(ctx, b, 1, 2); curve(ctx, b, f1, BLU); bead(ctx, b, f1, BLU, 0, -1.5, 5.3); sline(ctx, b, 0, 5, 1, GRN, 3, [10, 7]); tag(ctx, 'y = x + 5', b.X(4.2), b.Y(10.6), GRN);
    sline(ctx, b, x, f1(x), d1(x), ORG, 4); dot(ctx, b.X(x), b.Y(f1(x)), RED, 8); tag(ctx, 'y = x² − 3x', b.X(0.4), b.Y(-3), BLU);
    info(ctx, [['f′(x) = 2x − 3', ORG], [T('slope of the line') + ' = 1', GRN]]); };
  // 4: two curves crossing at (3, 0), with both tangents and the acute angle between them (equal scales)
  const angPic = ctx => { const b = box(44, 86, 530, 494, -0.3, 5.775, -2.55, 2.55); grid(ctx, b, 1, 1); curve(ctx, b, f1, BLU); curve(ctx, b, g4, VIO); bead(ctx, b, f1, BLU, 0, -0.3, 3.65); bead(ctx, b, g4, VIO, 0.5, 1.35, 5.7);
    sline(ctx, b, 3, 0, 3, BLU, 2, [8, 6]); sline(ctx, b, 3, 0, -2, VIO, 2, [8, 6]); const px = b.X(3), py = b.Y(0);
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, 46, -Math.atan2(2, -1), -Math.atan2(3, 1)); ctx.stroke(); dot(ctx, px, py, RED, 8);
    U.text(ctx, 'θ', px - 3, py - 58, { size:22, color:ORG }); tag(ctx, '(3, 0)', px, py + 32, RED);
    tag(ctx, 'y = x² − 3x', b.X(1.6), b.Y(-1.7), BLU); tag(ctx, 'y = 3 − x²/3', b.X(1.3), b.Y(1.7), VIO); };
  // 5: Rolle – equal heights at 1 and 3, the tangent at c follows the slider
  const rollePic = (ctx, c) => { const b = box(70, 86, 660, 494, -0.5, 4.5, -2, 4); grid(ctx, b, 0.5, 1); curve(ctx, b, f5, BLU); bead(ctx, b, f5, BLU, 0, -0.1, 4.1);
    line(ctx, b.X(1), b.Y(0), b.X(3), b.Y(0), GRN, 5); [1, 3].forEach(x => dot(ctx, b.X(x), b.Y(0), GRN, 8)); tag(ctx, 'f(1) = f(3) = 0', b.X(2), b.Y(0) - 26, GRN);
    sline(ctx, b, c, f5(c), d5(c), ORG, 4); dot(ctx, b.X(c), b.Y(f5(c)), RED, 8); tag(ctx, 'y = x² − 4x + 3', b.X(0.9), b.Y(3.4), BLU);
    info(ctx, [['f′(c) = 2c − 4', ORG]]); };
  // 6: Lagrange – the chord from (0, 0) to (5, 25), the tangent at c follows the slider
  const mvtPic = (ctx, c) => { const b = box(70, 86, 660, 494, -0.5, 5.5, -30, 35); grid(ctx, b, 1, 10); curve(ctx, b, f6, BLU); bead(ctx, b, f6, BLU, 0, -0.5, 5.15);
    line(ctx, b.X(0), b.Y(0), b.X(5), b.Y(25), GRN, 4); [[0, 0], [5, 25]].forEach(([x, y]) => dot(ctx, b.X(x), b.Y(y), GRN, 8)); tag(ctx, T('chord') + ', ' + T('slope') + ' 5', b.X(2.2), b.Y(19), GRN);
    tag(ctx, '(5, 25)', b.X(5) - 46, b.Y(25) - 18, GRN); sline(ctx, b, c, f6(c), d6(c), ORG, 4); dot(ctx, b.X(c), b.Y(f6(c)), RED, 8); tag(ctx, 'y = x³ − 2x² − 10x', b.X(1.6), b.Y(-27), BLU);
    info(ctx, [['f′(c) = 3c² − 4c − 10', ORG]]); };

  /* ================= H40 · Tangents, normals and mean value theorems ================= */
  G('m-calc')('H40', 'hsmvt', '🔍', 'Slope Detective', 'Tangents, Normals & Mean Value Theorems',
    'The derivative f′(a) is the <b>slope of the tangent</b> to y = f(x) at x = a, so the tangent is y − f(a) = f′(a)(x − a). The <b>normal</b> is perpendicular to the tangent, so its slope is <b>−1/f′(a)</b>. Parallel lines have equal slopes, and two curves cross at the angle θ between their tangents: tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|. <b>Rolle\'s theorem</b>: if f is continuous on [a, b], differentiable on (a, b) and f(a) = f(b), then f′(c) = 0 for some c in (a, b). <b>Lagrange\'s mean value theorem</b> drops the equal-heights condition: some c in (a, b) has f′(c) = (f(b) − f(a)) ÷ (b − a), a tangent parallel to the chord.',
    'tangent: y − f(a) = f′(a)(x − a)      normal slope = −1 ÷ f′(a)      tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|      Rolle: f(a) = f(b) ⇒ f′(c) = 0      MVT: f′(c) = (f(b) − f(a)) ÷ (b − a)',
    'Differentiate first, then put in the x-value. For a normal, flip the tangent slope and change its sign. For Rolle and the mean value theorem, find the slope of the chord, set f′(c) equal to it and keep only the c that lies strictly between a and b.',
    'On a car trip, note the distance travelled and the time taken. The mean value theorem says the speedometer showed exactly your average speed at least once. Check it on the next trip.',
    [ pic('Tangent slope', 'Turn the orange line until it is the <b>tangent</b> to <b>y = x² − 3x</b> at the point <b>(4, 4)</b>. What is its <b>slope</b>?', 5, [-6, 8, 0.5, 'tangent slope'],
        'dy/dx = 2x − 3, so at x = 4 the slope is 2 × 4 − 3 = 5. Any other slope makes the line cut the curve at a second point.', tanPic),
      chp('Slope of the normal', 'The tangent to <b>y = x² − 3x</b> at <b>(4, 4)</b> has slope <b>5</b>. What is the slope of the <b>normal</b> at that point?', ['5', '−5', '1/5', '−1/5'], 4,
        'The normal is perpendicular to the tangent, so m × 5 = −1 and m = −1/5. Its equation is y − 4 = −1/5 (x − 4).', normPic),
      pic('Parallel tangent', 'At which <b>x</b> is the tangent to <b>y = x² − 3x</b> parallel to the line <b>y = x + 5</b>?', 2, [-1, 5, 0.5, 'x of the point'],
        'Parallel lines have equal slopes: 2x − 3 = 1, so x = 2. The point is (2, −2) and the tangent there is y = x − 4.', parPic),
      chp('Angle between curves', 'The curves <b>y = x² − 3x</b> and <b>y = 3 − x²/3</b> cross at <b>(3, 0)</b>. At what <b>acute angle</b> θ do they cross?', ['90°', '45°', '135°', '60°'], 2,
        'The slopes at x = 3 are m₁ = 2 × 3 − 3 = 3 and m₂ = −2 × 3 ÷ 3 = −2. tan θ = |(3 − (−2)) ÷ (1 + 3 × (−2))| = |5 ÷ (−5)| = 1, so θ = 45°. Without the absolute value you get the obtuse angle 135°.', angPic),
      pic('Rolle\'s theorem', '<b>f(x) = x² − 4x + 3</b> has f(1) = f(3) = 0. Slide c to the point in (1, 3) where Rolle\'s theorem promises <b>f′(c) = 0</b>.', 2, [1, 3, 0.1, 'value of c'],
        'f is a polynomial, so it is continuous and differentiable, and f(1) = f(3) = 0. f′(c) = 2c − 4 = 0 gives c = 2, the bottom of the curve, where the tangent is flat.', rollePic),
      pic('Mean value theorem', 'For <b>f(x) = x³ − 2x² − 10x</b> on <b>[0, 5]</b>, find the c in (0, 5) where the tangent is <b>parallel to the chord</b>.', 3, [0, 5, 0.25, 'value of c'],
        'Chord slope = (f(5) − f(0)) ÷ (5 − 0) = (25 − 0) ÷ 5 = 5. Set 3c² − 4c − 10 = 5: 3c² − 4c − 15 = 0, so (c − 3)(3c + 5) = 0. c = −5/3 is outside (0, 5), so c = 3.', mvtPic) ]);
})();

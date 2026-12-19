/* ================= HIGH SCHOOL · Maths · Locus, shift of origin and pairs of straight lines (syllabus topic H43) =================
   The locus of a point equidistant from two points (perpendicular bisector), shifting the origin to (h, k),
   the sum of slopes of a pair of lines through the origin, the angle between the pair, the condition for
   the pair to be perpendicular, and factorising a homogeneous second-degree equation into two lines.
   Six rounds (slider answer or four-way choice), placed in the Coordinate Geometry section. Topic notes come from topics-hslines.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 11 · Locus, Shift of Origin & Pairs of Lines';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // text shrunk to fit a width (translated labels can be long)
  const fit = (ctx, s, x, y, maxW, col = INK, size = 18, align = 'left') => { ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); txt(ctx, s, x, y, col, size, align); };
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 548, y + 46, { size:21, color:on ? '#fff' : INK }); }); };
    return r; };
  // a map panel: fields, a unit grid, the x- and y-axes with numbers; returns the coordinate maps
  const map = (ctx, L, Tp, R, B, X0, Y0, s, every = 1) => { const X = x => L + (x - X0) * s, Y = y => B - (y - Y0) * s, X1 = X0 + (R - L) / s, Y1 = Y0 + (B - Tp) / s;
    ctx.fillStyle = '#eef6e6'; ctx.fillRect(L, Tp, R - L, B - Tp); ctx.strokeStyle = '#d6e4cc'; ctx.lineWidth = 1;
    for (let x = Math.ceil(X0); x <= X1; x++) { ctx.beginPath(); ctx.moveTo(X(x), Tp); ctx.lineTo(X(x), B); ctx.stroke(); }
    for (let y = Math.ceil(Y0); y <= Y1; y++) { ctx.beginPath(); ctx.moveTo(L, Y(y)); ctx.lineTo(R, Y(y)); ctx.stroke(); }
    ctx.strokeStyle = '#9fb595'; ctx.lineWidth = 2; ctx.strokeRect(L, Tp, R - L, B - Tp);
    if (X0 < 0 && X1 > 0) line(ctx, X(0), Tp, X(0), B, SOFT, 2); if (Y0 < 0 && Y1 > 0) line(ctx, L, Y(0), R, Y(0), SOFT, 2);
    for (let x = Math.ceil(X0); x < X1; x++) if (x && x % every === 0) txt(ctx, String(x).replace('-', '−'), X(x), Math.min(B - 4, Math.max(Tp + 14, Y(0) + 16)), SOFT, 12, 'center');
    for (let y = Math.ceil(Y0); y < Y1; y++) if (y && y % every === 0) txt(ctx, String(y).replace('-', '−'), Math.max(L + 4, X(0) - 6), Y(y) + 4, SOFT, 12, X(0) - 6 > L + 10 ? 'right' : 'left');
    return { X, Y, L, Tp, R, B }; };
  // a straight road through the point (px, py) with direction (dx, dy), clipped to the map
  const road = (ctx, g, px, py, dx, dy, col = ORG) => { const n = Math.hypot(dx, dy), ex = dx / n * 60, ey = dy / n * 60;
    ctx.save(); ctx.beginPath(); ctx.rect(g.L, g.Tp, g.R - g.L, g.B - g.Tp); ctx.clip();
    const a = [g.X(px - ex), g.Y(py - ey)], b = [g.X(px + ex), g.Y(py + ey)];
    line(ctx, a[0], a[1], b[0], b[1], '#8d929c', 16); ctx.setLineDash([12, 10]); line(ctx, a[0], a[1], b[0], b[1], col, 3); ctx.setLineDash([]); cars(ctx, g.X(px), g.Y(py), b[0] - a[0], b[1] - a[1]); ctx.restore(); };
  // small cars driving along a road through the canvas point (cx, cy) with direction (dx, dy): one lane each way
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0), CARS = ['#ffffff', '#ffd54a', '#7fd0ff', '#ff9a8a'];
  const cars = (ctx, cx, cy, dx, dy) => { const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, ang = Math.atan2(uy, ux), gap = 130, off = (now() * 45) % gap;
    for (let lane = 0; lane < 2; lane++) { const sgn = lane ? -1 : 1, ox = -uy * 4 * sgn, oy = ux * 4 * sgn;
      for (let k = -10; k <= 10; k++) { const d = sgn * (k * gap + off + lane * 61); ctx.save(); ctx.translate(cx + ux * d + ox, cy + uy * d + oy); ctx.rotate(ang);
        ctx.fillStyle = CARS[(k + 20 + lane) % 4]; ctx.fillRect(-7, -3, 14, 6); ctx.restore(); } } };
  // a road through the origin with slope m
  const sroad = (ctx, g, m, col) => road(ctx, g, 0, 0, 1, m, col);
  // the arc for the acute angle between two lines through (ox, oy) on the canvas with slopes m1, m2
  const arcAng = (ctx, ox, oy, m1, m2, R, col) => { let a1 = Math.atan(m1), a2 = Math.atan(m2); if (a1 < a2) [a1, a2] = [a2, a1]; if (a1 - a2 > Math.PI / 2) [a1, a2] = [a2 + Math.PI, a1];
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ox, oy, R, -a1, -a2); ctx.stroke(); return [a1, a2]; };
  const deg = (m1, m2) => { const d = Math.abs(Math.atan(m1) - Math.atan(m2)) * 180 / Math.PI; return Math.min(d, 180 - d); };
  const pin = (ctx, x, y, lab, col) => { dot(ctx, x, y, '#fff', 11); dot(ctx, x, y, col, 8); txt(ctx, lab, x + 13, y - 10, col, 18); };

  // R1: stations A(2, 1) and B(4, 5); the slider moves the road y = v − x/2; P and Q on it show their distances to A and B
  const R1A = [2, 1], R1B = [4, 5];
  const bisect = (ctx, v) => { const g = map(ctx, 50, 80, 660, 505, -1, -0.5, 61);
    ctx.setLineDash([6, 6]); line(ctx, g.X(R1A[0]), g.Y(R1A[1]), g.X(R1B[0]), g.Y(R1B[1]), '#7b6aa8', 2); ctx.setLineDash([]);
    road(ctx, g, 0, v, 2, -1, ORG);
    const P = [0, v], Q = [6, v - 3], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    [[P, 'P'], [Q, 'Q']].forEach(([p, n]) => { [[R1A, BLU], [R1B, RED]].forEach(([s, c]) => line(ctx, g.X(p[0]), g.Y(p[1]), g.X(s[0]), g.Y(s[1]), c, 1.5)); dot(ctx, g.X(p[0]), g.Y(p[1]), INK, 6); txt(ctx, n, g.X(p[0]) + 10, g.Y(p[1]) + 20, INK, 17); });
    pin(ctx, g.X(R1A[0]), g.Y(R1A[1]), 'A (2, 1)', BLU); pin(ctx, g.X(R1B[0]), g.Y(R1B[1]), 'B (4, 5)', RED);
    const ok = Math.abs(v - 4.5) < 0.01, f = x => x.toFixed(2);
    txt(ctx, 'PA = ' + f(d(P, R1A)) + '   PB = ' + f(d(P, R1B)), 690, 236, INK, 18);
    txt(ctx, 'QA = ' + f(d(Q, R1A)) + '   QB = ' + f(d(Q, R1B)), 690, 270, INK, 18);
    txt(ctx, 'y = ' + fmt(v) + ' − x/2', 690, 320, ORG, 20);
    fit(ctx, T('move the road until PA = PB'), 690, 362, 250, SOFT, 17); };

  // R2: old axes and new axes through O′(−2, 3); the slider places a marker at X = v on the new X-axis
  const shift = (ctx, v) => { const g = map(ctx, 50, 80, 660, 505, -6, -2, 40.6, 2), h = -2, k = 3;
    line(ctx, g.L, g.Y(k), g.R, g.Y(k), VIO, 3); line(ctx, g.X(h), g.Tp, g.X(h), g.B, VIO, 3);
    txt(ctx, 'X', g.R - 18, g.Y(k) - 8, VIO, 20); txt(ctx, 'Y', g.X(h) + 8, g.Tp + 20, VIO, 20); txt(ctx, 'x', g.R - 16, g.Y(0) - 6, SOFT, 18); txt(ctx, 'y', g.X(0) + 8, g.Tp + 20, SOFT, 18);
    for (let X = -4; X <= 10; X += 2) if (X) { line(ctx, g.X(h + X), g.Y(k) - 5, g.X(h + X), g.Y(k) + 5, VIO, 2); txt(ctx, String(X).replace('-', '−'), g.X(h + X), g.Y(k) + 20, VIO, 12, 'center'); }
    ctx.setLineDash([4, 6]); line(ctx, g.X(0), g.Y(0), g.X(h), g.Y(k), '#9a8fd0', 2); ctx.setLineDash([]);
    for (let j = 0; j < 3; j++) { const q = (now() * 0.35 + j / 3) % 1; ctx.globalAlpha = Math.min(1, 5 * (1 - q)); dot(ctx, g.X(h * q), g.Y(k * q), VIO, 5); } ctx.globalAlpha = 1;
    dot(ctx, g.X(h), g.Y(k), VIO, 9); fit(ctx, 'O′ (−2, 3) · ' + T('new origin'), g.X(h) - 12, g.Y(k) - 12, 230, VIO, 16, 'right');
    const xm = g.X(h + v), ok = Math.abs(v - 6) < 0.01; ctx.setLineDash([6, 6]); line(ctx, xm, g.Tp, xm, g.B, ORG, 2); ctx.setLineDash([]);
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(xm, g.Y(k) - 2); ctx.lineTo(xm - 9, g.Y(k) - 18); ctx.lineTo(xm + 9, g.Y(k) - 18); ctx.closePath(); ctx.fill();
    pin(ctx, g.X(4), g.Y(5), 'P (4, 5)', RED); fit(ctx, '🚌 ' + T('bus stand'), g.X(4) + 13, g.Y(5) + 26, 150, RED, 15);
    txt(ctx, 'x = X + h', 690, 236, INK, 20); txt(ctx, 'x = ' + fmt(v) + ' + (−2) = ' + fmt(v - 2), 690, 272, INK, 19);
    fit(ctx, T('the bus stand has x = 4'), 690, 312, 250, SOFT, 17); };

  // R3: the two roads of 2x² − 9xy + 4y² = 0 and a slope ruler; the slider sets the sum m₁ + m₂
  const sum = (ctx, v) => { const g = map(ctx, 50, 80, 450, 400, -1, -1, 40);
    sroad(ctx, g, 2, ORG); sroad(ctx, g, 0.25, BLU); txt(ctx, '2x² − 9xy + 4y² = 0', 250, 432, INK, 20, 'center');
    const L = 70, s = 110, y = 478; line(ctx, L, y, L + 5 * s, y, SOFT, 2);
    for (let i = 0; i <= 5; i++) { line(ctx, L + i * s, y - 6, L + i * s, y + 6, SOFT, 2); txt(ctx, String(i), L + i * s, y + 22, SOFT, 13, 'center'); }
    const ok = false; /* no live 'correct' signal: the answer is confirmed only by Check */ ctx.fillStyle = ok ? 'rgba(46,160,90,.35)' : 'rgba(123,92,255,.3)'; ctx.fillRect(L, y - 14, v * s, 14);
    if (ok) { ctx.fillStyle = ORG; ctx.fillRect(L, y - 14, 2 * s, 7); ctx.fillStyle = BLU; ctx.fillRect(L + 2 * s, y - 14, 0.25 * s, 7); }
    dot(ctx, L + v * s, y, VIO, 8);
    txt(ctx, 'm₁ + m₂ = −2h ÷ b', 690, 236, INK, 19); txt(ctx, '2h = −9,  b = 4', 690, 270, SOFT, 18);
    if (ok) { txt(ctx, 'm₁ = 2,  m₂ = 0.25', 690, 312, GRN, 19); fit(ctx, T('the slopes add up!'), 690, 346, 250, GRN, 17); } };

  // R4: the two roads of x² − 4xy + y² = 0 (slopes 2 ± √3) with the angle between them
  const angle = ctx => { const g = map(ctx, 40, 80, 490, 500, -4.2, -4.2, 50);
    const m1 = 2 + Math.sqrt(3), m2 = 2 - Math.sqrt(3); sroad(ctx, g, m1, ORG); sroad(ctx, g, m2, BLU);
    arcAng(ctx, g.X(0), g.Y(0), m1, m2, 70, VIO); txt(ctx, 'θ = ?', g.X(0) + 78, g.Y(0) - 42, VIO, 22);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, 60, 440, 250, 44, 12); ctx.fill(); txt(ctx, 'x² − 4xy + y² = 0', 185, 470, INK, 21, 'center'); };

  // R5: kx² + 5xy − 6y² = 0; the slider sets k and both roads turn; the angle between them is shown live
  const perp = (ctx, v) => { const g = map(ctx, 50, 80, 660, 505, -5, -3.5, 61), d = Math.sqrt(25 + 24 * v), m1 = (5 + d) / 12, m2 = (5 - d) / 12;
    sroad(ctx, g, m1, ORG); sroad(ctx, g, m2, BLU); const th = deg(m1, m2), ok = false; /* no right-angle mark at the answer */
    if (ok) { const a = Math.atan(m1), b = Math.atan(m2), o = [g.X(0), g.Y(0)], u = [Math.cos(a), -Math.sin(a)], w = [Math.cos(b), -Math.sin(b)], r = 30;
      ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o[0] + u[0] * r, o[1] + u[1] * r); ctx.lineTo(o[0] + (u[0] + w[0]) * r, o[1] + (u[1] + w[1]) * r); ctx.lineTo(o[0] + w[0] * r, o[1] + w[1] * r); ctx.stroke(); }
    else arcAng(ctx, g.X(0), g.Y(0), m1, m2, 60, VIO);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, 70, 448, 270, 44, 12); ctx.fill(); txt(ctx, fmt(v) + 'x² + 5xy − 6y² = 0', 205, 478, INK, 21, 'center');
    txt(ctx, 'θ = ' + th.toFixed(1) + '°', 690, 236, VIO, 24); txt(ctx, 'a + b = ' + fmt(v) + ' + (−6) = ' + fmt(v - 6).replace('-', '−'), 690, 274, INK, 18);
    fit(ctx, T('turn the roads to 90°'), 690, 314, 250, SOFT, 17); };

  // R6: a planning board with x² − 5xy + 6y² = 0 and two unknown roads through the junction
  const board = ctx => { const g = map(ctx, 40, 80, 490, 380, -1, -1, 50);
    ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(g.X(0), g.Y(0), 60, -Math.PI / 2, 0); ctx.stroke(); ctx.setLineDash([]);
    { const q = (now() / 6) % 1, sw = (q < 0.5 ? 2 * q : 2 - 2 * q) * Math.PI / 2; line(ctx, g.X(0), g.Y(0), g.X(0) + 72 * Math.cos(sw), g.Y(0) - 72 * Math.sin(sw), 'rgba(217,71,63,.45)', 3); }
    dot(ctx, g.X(0), g.Y(0), RED, 9); txt(ctx, '?', g.X(1.5), g.Y(1.6), RED, 34, 'center'); fit(ctx, '🚧 ' + T('which two roads?'), g.X(2.6), g.Y(3.6), 250, RED, 19);
    ctx.fillStyle = '#fff'; U.rr(ctx, 40, 398, 450, 104, 14); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, 'x² − 5xy + 6y² = 0', 265, 436, INK, 24, 'center'); txt(ctx, '= (x − ?y)(x − ?y)', 265, 478, VIO, 21, 'center'); };

  /* ================= H43 · Locus, shift of origin and pair of straight lines ================= */
  G('m-geo')('H43', 'hslines', '🚦', 'Crossroads Planner', 'Locus, Shift of Origin & Pair of Straight Lines',
    'A <b>locus</b> is the path of a point that obeys a rule. Writing the rule with P(x, y) and simplifying gives its equation: the points <b>equidistant from A and B</b> form the perpendicular bisector of AB. <b>Shifting the origin</b> to (h, k) without turning the axes changes every point to new coordinates X = x − h, Y = y − k, which can make an equation simpler. A homogeneous equation <b>ax² + 2hxy + by² = 0</b> stands for a <b>pair of straight lines through the origin</b>: putting y = mx gives bm² + 2hm + a = 0, so the slopes have <b>m₁ + m₂ = −2h/b</b> and <b>m₁m₂ = a/b</b>. The acute angle θ between them satisfies <b>tan θ = |2√(h² − ab) ÷ (a + b)|</b>; the lines are <b>perpendicular when a + b = 0</b> and coincident when h² = ab.',
    'locus: write the rule for P(x, y), square, simplify      PA = PB ⇒ perpendicular bisector of AB      shift of origin to (h, k): X = x − h, Y = y − k      ax² + 2hxy + by² = 0: m₁ + m₂ = −2h/b, m₁m₂ = a/b      tan θ = |2√(h² − ab)/(a + b)|      perpendicular: a + b = 0',
    'Read a, 2h and b straight from the equation: in x² − 5xy + 6y², a = 1, 2h = −5 and b = 6. For a shift of origin, subtract the new origin from the old coordinates.',
    'Mark two friends\' houses on squared paper and plot five points that are equally far from both. Check that they lie on one straight line at right angles to the line joining the houses.',
    [ pic('Equal-distance road', 'Two fire stations stand at <b>A(2, 1)</b> and <b>B(4, 5)</b>. A new road must have every point <b>equally far</b> from both stations. Slide the road and set its <b>y-intercept</b>.', 4.5, [0, 10, 0.5, 'y-intercept of the road'],
        'PA² = PB² gives (x − 2)² + (y − 1)² = (x − 4)² + (y − 5)², which simplifies to 4x + 8y = 36, that is x + 2y = 9. This is the perpendicular bisector of AB (through the midpoint (3, 3), slope −1/2), and at x = 0 it gives y = 4.5.', bisect),
      pic('Move the origin', 'A town map moves its origin to the clock tower at <b>(−2, 3)</b>, keeping the axes parallel. The bus stand is at <b>(4, 5)</b> in the old coordinates. Set its new coordinate <b>X</b>.', 6, [-4, 10, 1, 'new X-coordinate'],
        'With x = X + h and y = Y + k, X = x − h = 4 − (−2) = 6 and Y = 5 − 3 = 2, so the bus stand becomes (6, 2). Adding h instead of subtracting it would give 2.', shift),
      pic('Sum of slopes', 'A junction plan gives two straight roads through the origin by one equation, <b>2x² − 9xy + 4y² = 0</b>. Without solving for each road, set the <b>sum of their slopes</b> m₁ + m₂.', 2.25, [0, 5, 0.25, 'sum of slopes'],
        'Putting y = mx gives 4m² − 9m + 2 = 0, so m₁ + m₂ = −2h/b = 9/4 = 2.25 (here 2h = −9 and b = 4). The roads are y = 2x and y = x/4, and 2 + 0.25 = 2.25.', sum),
      chp('Angle at the junction', 'Two roads through a junction are given by <b>x² − 4xy + y² = 0</b>. What is the <b>acute angle</b> θ between them?', ['30°', '45°', '60°', '90°'], 3,
        'Here a = 1, b = 1 and h = −2, so h² − ab = 4 − 1 = 3 and tan θ = 2√3 ÷ 2 = √3, giving θ = 60°. The slopes are 2 ± √3, roads at 75° and 15° to the x-axis.', angle),
      pic('Right-angle crossing', 'The roads <b>kx² + 5xy − 6y² = 0</b> must cross at a <b>right angle</b>. Turn the roads and set <b>k</b>.', 6, [0, 12, 1, 'value of k'],
        'The pair is perpendicular when a + b = 0, because the slopes multiply to a/b = −1. Here b = −6, so k − 6 = 0 and k = 6; the roads are then y = 3x/2 and y = −2x/3.', perp),
      chp('Split the equation', 'The equation <b>x² − 5xy + 6y² = 0</b> stands for two roads through the origin. Which two <b>lines</b> are they?', ['y = 2x · y = 3x', 'y = x/2 · y = x/3', 'y = −2x · y = −3x', 'y = x · y = 6x'], 2,
        'x² − 5xy + 6y² = (x − 2y)(x − 3y), so x = 2y or x = 3y, that is y = x/2 and y = x/3. Check: the slopes add to 1/2 + 1/3 = 5/6 = −2h/b and multiply to 1/6 = a/b.', board) ]);
})();

/* ================= HIGH SCHOOL · Maths · Hyperbolic functions (syllabus topic H45) =================
   cosh and sinh from eˣ and e⁻ˣ, the identity cosh²x − sinh²x = 1, tanh x = sinh x ÷ cosh x,
   the double-angle formula sinh 2x = 2 sinh x cosh x, the catenary y = a cosh(x/a) of a hanging cable,
   and the inverse sinh⁻¹x = ln(x + √(x² + 1)).
   Six rounds (slider answer or four-way choice), placed in the Functions section. Topic notes come from topics-hscable.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 11 · Hyperbolic Functions';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  // a smooth back-and-forth sweep from a to b with period P seconds (starts at a)
  const sweep = (a, b, P) => a + (b - a) * (1 - Math.cos(now() * Math.PI * 2 / P)) / 2;
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 380, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 568, y + 46, { size:23, color:on ? '#fff' : INK }); }); };
    return r; };
  const { cosh, sinh, tanh, asinh, log } = Math, LN2 = log(2);
  // a plotting frame: origin (ox, oy), sx / sy pixels per unit, clipped to box [x0, y0, x1, y1]
  const frame = (ox, oy, sx, sy, box) => ({ X:x => ox + x * sx, Y:y => oy - y * sy,
    axes(ctx, xs, ys) { line(ctx, box[0], oy, box[2], oy, SOFT, 2); line(ctx, ox, box[3], ox, box[1], SOFT, 2);
      xs.forEach(k => { line(ctx, ox + k * sx, oy - 4, ox + k * sx, oy + 4, SOFT, 2); txt(ctx, String(k).replace('-', '−'), ox + k * sx, oy + 22, SOFT, 13, 'center'); });
      ys.forEach(k => { line(ctx, ox - 4, oy - k * sy, ox + 4, oy - k * sy, SOFT, 2); txt(ctx, String(k).replace('-', '−'), ox - 10, oy - k * sy + 5, SOFT, 13, 'right'); }); },
    plot(ctx, f, a, b, col, lw = 3, dash) { ctx.save(); ctx.beginPath(); ctx.rect(box[0], box[1], box[2] - box[0], box[3] - box[1]); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath();
      for (let i = 0; i <= 200; i++) { const x = a + (b - a) * i / 200, X = ox + x * sx, Y = oy - f(x) * sy; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore(); } });
  const dash = (ctx, a, b, c, d, col = SOFT) => { ctx.save(); ctx.setLineDash([6, 6]); line(ctx, a, b, c, d, col, 2); ctx.restore(); };
  // a pole: wooden post with a cross-arm, foot at (x, yg), top at height yt
  const pole = (ctx, x, yg, yt) => { ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x - 6, yt, 12, yg - yt); line(ctx, x - 22, yt + 10, x + 22, yt + 10, '#6b4420', 5); dot(ctx, x, yt, '#555', 5); };

  // R1: cosh and sinh with the two halves eˣ/2 and e⁻ˣ/2, read at x = ln 2
  const R1 = ctx => { const F = frame(270, 400, 105, 95, [40, 70, 510, 470]);
    F.axes(ctx, [-2, -1, 1, 2], [2, 3]);
    F.plot(ctx, x => Math.exp(x) / 2, -2.2, 2.2, '#c7b8ff', 2, [6, 6]); F.plot(ctx, x => Math.exp(-x) / 2, -2.2, 2.2, '#c7b8ff', 2, [6, 6]);
    F.plot(ctx, cosh, -2.2, 2.2, BLU, 4); F.plot(ctx, sinh, -2.2, 2.2, ORG, 4);
    txt(ctx, 'cosh x', F.X(-0.95), F.Y(2.7), BLU, 18, 'center'); txt(ctx, 'sinh x', 205, 468, ORG, 18);
    dash(ctx, 60, 500, 100, 500, '#a996ff'); txt(ctx, 'eˣ/2 ,  e⁻ˣ/2', 110, 506, VIO, 16);
    dash(ctx, F.X(LN2), F.Y(0), F.X(LN2), F.Y(1.25), INK); txt(ctx, 'ln 2', F.X(LN2), F.Y(0) + 42, INK, 16, 'center');
    dot(ctx, F.X(LN2), F.Y(1.25), BLU, 8); dot(ctx, F.X(LN2), F.Y(0.75), ORG, 8);
    txt(ctx, '?', F.X(LN2) - 28, F.Y(1.25) - 8, BLU, 22); txt(ctx, '?', F.X(LN2) + 14, F.Y(0.75) + 10, ORG, 22);
    const xt = sweep(-1.8, 1.8, 7); if (now() > 0) { dash(ctx, F.X(xt), F.Y(-0.6), F.X(xt), F.Y(cosh(xt)), '#cfc6ee');
      dot(ctx, F.X(xt), F.Y(Math.exp(xt) / 2), '#a996ff', 5); dot(ctx, F.X(xt), F.Y(Math.exp(-xt) / 2), '#a996ff', 5); dot(ctx, F.X(xt), F.Y(cosh(xt)), BLU, 6); dot(ctx, F.X(xt), F.Y(sinh(xt)), ORG, 6); } };

  // R2: the right branch of X² − Y² = 1 with the line Y = 3/4; the slider moves the point along that line
  const R2 = (ctx, v) => { const F = frame(150, 300, 105, 105, [40, 70, 520, 500]);
    F.axes(ctx, [2, 3], [-1, 1]);
    ctx.save(); ctx.beginPath(); ctx.rect(40, 70, 480, 430); ctx.clip(); ctx.strokeStyle = BLU; ctx.lineWidth = 4; ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const t = -1.6 + 3.2 * i / 200, X = F.X(cosh(t)), Y = F.Y(sinh(t)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore();
    txt(ctx, 'X² − Y² = 1', 390, 460, BLU, 18);
    if (now() > 0) { const t = sweep(-1.5, 1.5, 6); dot(ctx, F.X(cosh(t)), F.Y(sinh(t)), '#8fb0ff', 6); }
    dash(ctx, 40, F.Y(0.75), 520, F.Y(0.75), GRN); txt(ctx, 'Y = sinh x = 3/4', 515, F.Y(0.75) - 10, GRN, 16, 'right');
    dash(ctx, F.X(v), F.Y(0), F.X(v), F.Y(0.75), ORG); const d = v * v - 0.5625;
    dot(ctx, F.X(v), F.Y(0.75), ORG, 10); txt(ctx, 'X = cosh x', F.X(v) + 12, F.Y(0) + 50, ORG, 16);
    txt(ctx, 'cosh²x − sinh²x', 810, 236, INK, 19, 'center');
    txt(ctx, fmt(v) + '² − 0.75² = ' + fmt(d), 810, 270, INK, 20, 'center');
    txt(ctx, T('must equal 1'), 810, 302, SOFT, 17, 'center'); };

  // R3: the cable y = cosh x between poles at x = ± ln 2, and the slope triangle 1 : 3/4 : 5/4 at the right pole
  const R3 = ctx => { const ox = 260, s = 230, yt = 110, X = x => ox + x * s, Y = x => yt + (1.25 - cosh(x)) * s;
    pole(ctx, X(-LN2), 300, yt); pole(ctx, X(LN2), 300, yt); line(ctx, 60, 300, 500, 300, '#7fa06a', 3);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = -LN2 + 2 * LN2 * i / 120; i ? ctx.lineTo(X(x), Y(x)) : ctx.moveTo(X(x), Y(x)); } ctx.stroke();
    txt(ctx, 'y = cosh x', ox - 40, Y(0) + 30, INK, 16, 'center');
    { const xb = 0.85 * LN2 * Math.sin(now() * 1.6); dot(ctx, X(xb), Y(xb) - 7, VIO, 7); }
    // tangent at the right pole, slope sinh(ln 2) = 3/4
    dash(ctx, X(LN2) - 4 * 17, yt + 3 * 17, X(LN2) + 4 * 12, yt - 3 * 12, ORG);
    // enlarged slope triangle
    const k = 46, ax = 150, ay = 470; ctx.fillStyle = 'rgba(255,170,80,.16)'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + 4 * k, ay); ctx.lineTo(ax + 4 * k, ay - 3 * k); ctx.closePath(); ctx.fill();
    line(ctx, ax, ay, ax + 4 * k, ay, INK, 3); line(ctx, ax + 4 * k, ay, ax + 4 * k, ay - 3 * k, ORG, 4); line(ctx, ax, ay, ax + 4 * k, ay - 3 * k, BLU, 4);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(ax + 4 * k - 14, ay - 14, 14, 14);
    txt(ctx, '1', ax + 2 * k, ay + 22, INK, 18, 'center'); txt(ctx, 'sinh x = 3/4', ax + 4 * k + 12, ay - 1.5 * k + 6, ORG, 17);
    txt(ctx, 'cosh x = 5/4', ax + 1.6 * k, ay - 2.1 * k, BLU, 17, 'right'); txt(ctx, T('slope triangle at the pole'), ax + 2 * k, 330, SOFT, 16, 'center'); };

  // R4: the sinh graph with x = ln 2 (known) and 2x = ln 4 (asked)
  const R4 = ctx => { const F = frame(200, 330, 115, 95, [40, 70, 520, 500]);
    F.axes(ctx, [-1, 1, 2], [-1, 1, 2]);
    F.plot(ctx, cosh, -1.4, 2.3, '#c7d7ff', 2); F.plot(ctx, sinh, -1.4, 2.3, ORG, 4); txt(ctx, 'sinh x', 430, 250, ORG, 18);
    [[LN2, 0.75, 'ln 2', '3/4'], [2 * LN2, 1.875, 'ln 4', '?']].forEach(([x, y, a, b], i) => { dash(ctx, F.X(x), F.Y(0), F.X(x), F.Y(y), INK); dash(ctx, F.X(0), F.Y(y), F.X(x), F.Y(y), INK);
      dot(ctx, F.X(x), F.Y(y), i ? RED : ORG, 9); txt(ctx, a, F.X(x), F.Y(0) + 40, INK, 16, 'center'); i ? txt(ctx, b, F.X(x) + 14, F.Y(y) - 10, RED, 20) : txt(ctx, b, F.X(0) - 10, F.Y(y) + 6, ORG, 18, 'right'); });
    txt(ctx, 'cosh(ln 2) = 5/4', 60, 100, BLU, 17);
    if (now() > 0) { const xt = sweep(-1.3, 2.1, 7); dot(ctx, F.X(xt), F.Y(sinh(xt)), '#ffc58a', 6); } };

  // R5: power line y = 20 cosh(x/20) m above the ground; the slider sets the pole height and the poles slide along the curve
  const R5 = (ctx, v) => { const ox = 330, yg = 470, s = 8.5, X = x => ox + x * s, Y = y => yg - y * s, a = 20;
    line(ctx, 30, yg, 660, yg, '#7fa06a', 4); txt(ctx, T('ground'), 40, yg + 26, SOFT, 15);
    dash(ctx, 30, Y(a), 660, Y(a), SOFT); txt(ctx, '20 m', 40, Y(a) - 8, SOFT, 15);
    const F = frame(ox, yg, s, s, [30, 80, 660, yg]); ctx.lineDashOffset = -now() * 10; F.plot(ctx, x => a * cosh(x / a), -36, 36, '#c7b8ff', 2, [4, 6]); ctx.lineDashOffset = 0;
    if (v >= a) { const xp = Math.max(0.6, a * Math.acosh(v / a));
      pole(ctx, X(-xp), yg, Y(v)); pole(ctx, X(xp), yg, Y(v));
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = -xp + 2 * xp * i / 120; i ? ctx.lineTo(X(x), Y(a * cosh(x / a))) : ctx.moveTo(X(x), Y(a * cosh(x / a))); } ctx.stroke();
      for (let k = 0; k < 8; k++) { const u = ((k / 8 + now() * 0.12) % 1), x = -xp + 2 * xp * u; dot(ctx, X(x), Y(a * cosh(x / a)), '#f0b429', 3.5); }
      dot(ctx, X(0), Y(a), BLU, 7); txt(ctx, T('lowest point'), X(0), Y(a) + 26, BLU, 15, 'center');
      txt(ctx, fmt(v) + ' m', X(xp) + 14, Y(v) - 10, ORG, 18); }
    else { pole(ctx, X(-14), yg, Y(v)); pole(ctx, X(14), yg, Y(v)); txt(ctx, T('below the lowest point!'), ox, Y(a) + 40, RED, 18, 'center'); }
    const c = v / a; txt(ctx, 'cosh(x/20) = ' + fmt(v) + ' ÷ 20', 810, 236, INK, 18, 'center');
    txt(ctx, '= ' + fmt(c), 810, 268, INK, 22, 'center'); txt(ctx, T('needed') + ': 1.25', 810, 300, SOFT, 17, 'center'); };

  // R6: sinh and its mirror image sinh⁻¹ in the line y = x; the point at x = 3/4 on sinh⁻¹
  const R6 = ctx => { const F = frame(260, 290, 120, 120, [40, 70, 520, 500]);
    F.axes(ctx, [-1, 1, 2], [-1, 1]);
    F.plot(ctx, x => x, -1.8, 2.1, SOFT, 2, [6, 6]); F.plot(ctx, sinh, -1.6, 1.6, ORG, 3); F.plot(ctx, asinh, -1.8, 2.1, VIO, 4);
    txt(ctx, 'sinh x', F.X(1.25) + 10, F.Y(1.9), ORG, 17); txt(ctx, 'sinh⁻¹x', F.X(1.95), F.Y(asinh(1.95)) + 28, VIO, 17, 'center'); dash(ctx, 430, 494, 465, 494); txt(ctx, 'y = x', 472, 500, SOFT, 15);
    const y = LN2; dash(ctx, F.X(0.75), F.Y(0), F.X(0.75), F.Y(y), INK); dash(ctx, F.X(0), F.Y(y), F.X(0.75), F.Y(y), INK);
    dot(ctx, F.X(0.75), F.Y(y), RED, 9); txt(ctx, '?', F.X(0) - 22, F.Y(y) + 6, RED, 22, 'center'); txt(ctx, '3/4', F.X(0.75), F.Y(0) + 40, INK, 16, 'center');
    dot(ctx, F.X(y), F.Y(0.75), ORG, 7);
    if (now() > 0) { const xt = sweep(-1.3, 1.3, 7), yt = sinh(xt); dash(ctx, F.X(xt), F.Y(yt), F.X(yt), F.Y(xt), '#cfc6ee'); dot(ctx, F.X(xt), F.Y(yt), '#ffc58a', 6); dot(ctx, F.X(yt), F.Y(xt), '#b9a6ff', 6); } };

  /* ================= H45 · Hyperbolic functions ================= */
  G('m-func')('H45', 'hscable', '🌉', 'Hanging Cable', 'Hyperbolic Functions & the Catenary',
    'The <b>hyperbolic functions</b> are built from the exponential: <b>cosh x = (eˣ + e⁻ˣ)/2</b> and <b>sinh x = (eˣ − e⁻ˣ)/2</b>, with <b>tanh x = sinh x ÷ cosh x</b>. cosh is even, never below 1, and has its minimum cosh 0 = 1; sinh is odd and passes through the origin; tanh stays between −1 and 1. They obey identities much like trigonometry: <b>cosh²x − sinh²x = 1</b> (so the point (cosh x, sinh x) lies on the hyperbola X² − Y² = 1, which gives them their name), <b>sinh 2x = 2 sinh x cosh x</b> and <b>cosh 2x = cosh²x + sinh²x</b>. The derivative of cosh x is sinh x. A chain or power line hanging under its own weight forms a <b>catenary y = a cosh(x/a)</b>: its lowest point is at height a and its slope at x is sinh(x/a). The inverses are logarithms, for example <b>sinh⁻¹x = ln(x + √(x² + 1))</b>.',
    'cosh x = (eˣ + e⁻ˣ)/2      sinh x = (eˣ − e⁻ˣ)/2      tanh x = sinh x ÷ cosh x      cosh²x − sinh²x = 1      sinh 2x = 2 sinh x cosh x      cosh 2x = cosh²x + sinh²x      catenary: y = a cosh(x/a)      sinh⁻¹x = ln(x + √(x² + 1))',
    'At x = ln 2 you have eˣ = 2 and e⁻ˣ = 1/2. Note the minus sign: cosh²x − sinh²x = 1, not plus as in trigonometry.',
    'Hang a thin chain between two nails at the same height and photograph it against squared paper. Mark the lowest point, read a few points and check that they fit y = a cosh(x/a) with a equal to the lowest height above your chosen axis.',
    [ chp('Built from eˣ', 'Use <b>cosh x = (eˣ + e⁻ˣ)/2</b> and <b>sinh x = (eˣ − e⁻ˣ)/2</b>. At <b>x = ln 2</b>, eˣ = 2 and e⁻ˣ = 1/2. What are <b>cosh(ln 2)</b> and <b>sinh(ln 2)</b>, in that order?', ['3/4 · 5/4', '5/2 · 3/2', '5/4 · 3/4', '2 · 1/2'], 3,
        'cosh(ln 2) = (2 + 1/2)/2 = 5/4 and sinh(ln 2) = (2 − 1/2)/2 = 3/4. Forgetting to halve gives 5/2 and 3/2.', R1),
      pic('The minus-sign identity', 'For a certain x, <b>sinh x = 3/4</b>. Use the identity <b>cosh²x − sinh²x = 1</b> (and cosh x ≥ 1) to set the value of <b>cosh x</b>.', 1.25, [0, 3, 0.05, 'value of cosh x'],
        'cosh²x = 1 + (3/4)² = 1 + 9/16 = 25/16, so cosh x = 5/4 = 1.25. Using the plus sign of trigonometry would give √(7/16) ≈ 0.66, which is impossible because cosh x ≥ 1.', R2),
      chp('Slope of the cable', 'The cable <b>y = cosh x</b> hangs between poles at x = ± ln 2. At the right pole <b>sinh x = 3/4</b> and <b>cosh x = 5/4</b>. Find <b>tanh x</b> there.', ['5/3', '3/5', '15/16', '4/5'], 2,
        'tanh x = sinh x ÷ cosh x = (3/4) ÷ (5/4) = 3/5. In the slope triangle 1 : 3/4 : 5/4 (a 3-4-5 triangle) it is the sine of the cable angle; 4/5 is 1 ÷ cosh x.', R3),
      chp('Double the input', 'With <b>sinh x = 3/4</b> and <b>cosh x = 5/4</b> at x = ln 2, use <b>sinh 2x = 2 sinh x cosh x</b> to find <b>sinh(2 ln 2)</b>.', ['3/2', '15/16', '17/8', '15/8'], 4,
        'sinh 2x = 2 × 3/4 × 5/4 = 30/16 = 15/8. Check: 2x = ln 4, so (4 − 1/4)/2 = 15/8. 3/2 just doubles sinh x, and 17/8 is cosh 2x = 25/16 + 9/16.', R4),
      pic('Height of the poles', 'A power line hangs as the catenary <b>y = 20 cosh(x/20)</b> metres above flat ground. At the centre x = 0, cosh 0 = 1, so the lowest point is <b>20 m</b> up. At each pole <b>cosh(x/20) = 1.25</b>. Set the <b>height of the pole tops</b>.', 25, [0, 40, 1, 'pole height (m)'],
        'y = 20 × 1.25 = 25 m. The cable sags 25 − 20 = 5 m below the pole tops, and the poles stand at x = ± 20 ln 2 ≈ ± 13.9 m.', R5),
      chp('Undo sinh with a logarithm', 'The inverse is <b>sinh⁻¹x = ln(x + √(x² + 1))</b>. Find <b>sinh⁻¹(3/4)</b>.', ['ln(7/4)', 'ln(1/2)', 'ln 2', 'ln(5/4)'], 3,
        '√((3/4)² + 1) = √(25/16) = 5/4, so sinh⁻¹(3/4) = ln(3/4 + 5/4) = ln 2, matching sinh(ln 2) = 3/4 from round 1. ln(1/2) comes from subtracting instead of adding.', R6) ]);
})();

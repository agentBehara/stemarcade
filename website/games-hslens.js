/* ================= HIGH SCHOOL · Physics · Ray optics: mirrors and lenses (syllabus topic H22) =================
   Lens & Mirror Bench: an optical bench with an object arrow, a mirror or lens, the principal axis, focal points and a screen.
   Six rounds: concave mirror formula (real image on a screen), magnification of a make-up mirror, convex lens and screen,
   power of two lenses in contact, magnifying power of an astronomical telescope, lens-maker's formula (plano-convex lens).
   Reflection, Snell's law, total internal reflection, the prism and the power of the eye are other games, so they are not repeated.
   Distances use the Cartesian sign convention: measured from the pole / optical centre, light travels left to right. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Grade 12';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- the optical bench (canvas 960 × 520; the value badge sits at x 700–920, y 90–186) ---- */
  const AX = 330, GLASS = 'rgba(120,180,235,.45)', RAY = '#e0a800';
  // principal axis
  const axis = (ctx, x1 = 20, x2 = 940) => { ctx.setLineDash([10, 6]); line(ctx, x1, AX, x2, AX, SOFT, 1.5); ctx.setLineDash([]); };
  // bench rail with a centimetre scale measured from the optic at x0 (dir −1: scale grows to the left)
  const rail = (ctx, x0, s, dir, max) => { const y = 478, xe = x0 + dir * max * s; ctx.fillStyle = '#b9bfca'; ctx.fillRect(Math.min(x0, xe) - 10, y - 6, Math.abs(xe - x0) + 20, 12);
    for (let c = 0; c <= max; c += 10) { const x = x0 + dir * c * s; line(ctx, x, y - 6, x, y + 8, '#4b5263', 2); U.text(ctx, String(c), x, y + 26, { align:'center', size:12, color:SOFT }); } };
  const pt = (ctx, x, lab, col = INK) => { dot(ctx, x, AX, col, 5); U.text(ctx, lab, x, AX + 26, { align:'center', size:16, color:col }); };
  const obj = (ctx, x, h, col = ORG, lw = 5) => U.arrow(ctx, x, AX, x, AX - h, col, lw);
  // biconvex lens (ellipse) and biconcave lens
  const convex = (ctx, x, h, w = 12) => { ctx.fillStyle = GLASS; ctx.beginPath(); ctx.ellipse(x, AX, w, h, 0, 0, 7); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.stroke(); };
  const concave = (ctx, x, h) => { ctx.fillStyle = GLASS; ctx.beginPath(); ctx.moveTo(x - 12, AX - h); ctx.lineTo(x + 12, AX - h); ctx.quadraticCurveTo(x + 2, AX, x + 12, AX + h); ctx.lineTo(x - 12, AX + h); ctx.quadraticCurveTo(x - 2, AX, x - 12, AX - h); ctx.closePath(); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.stroke(); };
  // concave mirror facing left (centre of curvature on the left), hatched on the back
  const mirror = (ctx, x, h) => { ctx.strokeStyle = '#4b5263'; ctx.lineWidth = 2; for (let y = AX - h + 8; y < AX + h; y += 14) { const t = (y - AX) / h, xm = x - 12 * t * t; line(ctx, xm + 2, y, xm + 12, y - 8, '#8a93a3', 2); }
    ctx.strokeStyle = BLU; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 12, AX - h); ctx.quadraticCurveTo(x + 12, AX, x - 12, AX + h); ctx.stroke(); };
  // a ray through the points pts; the last segment is cut at x = xe
  const yAt = (a, b, x) => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  // light pulses run along every real ray in the direction the light travels (a virtual, dashed ray passes still = true)
  const now = () => (typeof ANIM_NOW === 'function' ? ANIM_NOW() : 0);
  const ray = (ctx, pts, col = RAY, lw = 2.5, still) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    if (still) return; const gap = 70, off = (now() * 90) % gap; let acc = 0; ctx.fillStyle = '#fff3b0'; ctx.strokeStyle = '#d08a00'; ctx.lineWidth = 1.5;
    for (let i = 1; i < pts.length; i++) { const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], L = Math.hypot(x2 - x1, y2 - y1);
      for (let d = (((off - acc) % gap) + gap) % gap; d < L; d += gap) { ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * d / L, y1 + (y2 - y1) * d / L, 4, 0, 7); ctx.fill(); ctx.stroke(); }
      acc += L; } };
  // screen at xs; the two rays from the tip of the object land at y1 and y2: a blur patch, or a sharp image when on target
  const screen = (ctx, xs, y1, y2, sharp, hImg) => { ctx.fillStyle = '#fff'; ctx.fillRect(xs - 6, AX - 40, 12, 175); ctx.strokeStyle = '#4b5263'; ctx.lineWidth = 2; ctx.strokeRect(xs - 6, AX - 40, 12, 175);
    line(ctx, xs, AX + 135, xs, 472, '#4b5263', 3);
    if (sharp) { U.arrow(ctx, xs, AX, xs, AX - hImg, GRN, 5); return; }
    const a = Math.max(AX - 40, Math.min(y1, y2)), b = Math.min(AX + 135, Math.max(y1, y2)); if (b > a) { ctx.fillStyle = 'rgba(227,119,44,.45)'; ctx.fillRect(xs - 6, a, 12, Math.max(4, b - a)); } };
  const info = (ctx, lines, x = 40) => lines.forEach(([s, c], i) => U.text(ctx, s, x, 112 + i * 30, { size:18, color:c || INK }));

  // R1: concave mirror, f = 20 cm, object at 30 cm, screen at |v|
  const mirrorBench = (ctx, v) => { const P = 860, s = 7, f = 20, u = 30, h = 50, dI = 60, xs = P + v * s;
    axis(ctx); rail(ctx, P, s, -1, 100); mirror(ctx, P, 120); pt(ctx, P - f * s, 'F'); pt(ctx, P - 2 * f * s, 'C'); dot(ctx, P, AX, INK, 5); U.text(ctx, 'P', P - 22, AX + 26, { align:'center', size:16, color:INK });
    // ray 1: parallel to the axis, reflected through F; ray 2: through F, reflected parallel to the axis
    const tip = [P - u * s, AX - h], F = [P - f * s, AX], M1 = [P, AX - h], M2 = [P, yAt(tip, F, P)];
    obj(ctx, tip[0], h);
    ray(ctx, [tip, M1]); ray(ctx, [tip, M2]);
    ray(ctx, [M1, [xs, yAt(M1, F, xs)]]); ray(ctx, [M2, [xs, M2[1]]]);
    screen(ctx, xs, yAt(M1, F, xs), M2[1], Math.abs(-v - dI) < 1e-6, -h * dI / u);
    info(ctx, [['f = −20 cm', BLU], ['u = −30 cm', ORG], ['1/v + 1/u = 1/f', VIO]]); };

  // R2: make-up mirror, object inside F (picture on the left, choices on the right)
  const makeup = ctx => { const P = 430, s = 8, f = 20, u = 10, h = 50;
    axis(ctx, 20, 470); mirror(ctx, P, 110); pt(ctx, P - f * s, 'F'); pt(ctx, P - 2 * f * s, 'C'); dot(ctx, P, AX, INK, 5); U.text(ctx, 'P', P - 22, AX + 26, { align:'center', size:16, color:INK });
    const tip = [P - u * s, AX - h], C = [P - 2 * f * s, AX], F = [P - f * s, AX], M1 = [P, AX - h], M2 = [P, yAt(C, tip, P)];
    obj(ctx, tip[0], h); ray(ctx, [tip, M1]); ray(ctx, [tip, M2]); ray(ctx, [M1, [30, yAt(M1, F, 30)]]); ray(ctx, [M2, [30, yAt(M2, C, 30)]]);
    U.text(ctx, '🙂', tip[0] - 18, AX - h - 14, { size:26 });
    U.text(ctx, 'f = −20 cm     u = −10 cm', 40, 450, { size:18, color:INK }); U.text(ctx, 'm = −v/u', 40, 482, { size:18, color:VIO }); };

  // R3: convex lens, f = 12 cm, object at 20 cm, screen at v
  const lensBench = (ctx, v) => { const L = 300, s = 7, f = 12, u = 20, h = 50, vI = 30, xs = L + v * s;
    axis(ctx); rail(ctx, L, s, 1, 80); convex(ctx, L, 115); pt(ctx, L - f * s, 'F'); pt(ctx, L + f * s, 'F'); pt(ctx, L - 2 * f * s, '2F'); pt(ctx, L + 2 * f * s, '2F'); pt(ctx, L, 'O');
    const tip = [L - u * s, AX - h], O = [L, AX], F2 = [L + f * s, AX], M1 = [L, AX - h];
    obj(ctx, tip[0], h);
    ray(ctx, [tip, M1, [xs, yAt(M1, F2, xs)]]); ray(ctx, [tip, [xs, yAt(tip, O, xs)]]);
    screen(ctx, xs, yAt(M1, F2, xs), yAt(tip, O, xs), Math.abs(v - vI) < 1e-6, -h * vI / u);
    info(ctx, [['f = +12 cm', BLU], ['u = −20 cm', ORG], ['1/v − 1/u = 1/f', VIO]], 400); };

  // R4: two thin lenses in contact; parallel rays meet at f = 100 / P cm
  const pair = (ctx, P) => { const L = 300, s = 4;
    axis(ctx); convex(ctx, L - 8, 95, 10); concave(ctx, L + 12, 95);
    const ys = [-70, -35, 35, 70]; ctx.save(); ctx.beginPath(); ctx.rect(20, 80, 670, 380); ctx.clip();
    if (Math.abs(P) < 1e-9) { ys.forEach(y0 => ray(ctx, [[30, AX + y0], [940, AX + y0]])); ctx.restore(); }
    else { const f = 100 / P, Fx = L + f * s;
      ys.forEach(y0 => { ray(ctx, [[30, AX + y0], [L, AX + y0]]); const end = 940; ray(ctx, [[L, AX + y0], [end, yAt([L, AX + y0], [Fx, AX], end)]]);
        if (P < 0) { ctx.setLineDash([5, 5]); ray(ctx, [[L, AX + y0], [Fx, AX]], RAY, 1.5, true); ctx.setLineDash([]); } });
      ctx.restore(); if (Fx > 30 && Fx < 690) pt(ctx, Fx, 'F', RED);
      U.text(ctx, 'f = 100 ÷ P = ' + fmt(f) + ' cm', 40, 112, { size:18, color:RED }); }
    U.text(ctx, 'f₁ = +25 cm', 210, 455, { align:'center', size:18, color:BLU }); U.text(ctx, 'f₂ = −50 cm', 390, 455, { align:'center', size:18, color:BLU });
    U.text(ctx, 'P = P₁ + P₂', 300, 490, { align:'center', size:18, color:VIO }); };

  // R5: astronomical telescope in normal adjustment (left half)
  const telescope = ctx => { const Ox = 70, s = 3.6, fo = 100, fe = 5, Ex = Ox + (fo + fe) * s, Fx = Ox + fo * s, k = 0.07, Fy = AX + fo * s * k;
    ctx.fillStyle = '#e6e8ee'; ctx.fillRect(Ox, AX - 60, Ex - Ox, 120); ctx.strokeStyle = '#a0a6b3'; ctx.lineWidth = 2; ctx.strokeRect(Ox, AX - 60, Ex - Ox, 120);
    axis(ctx, 20, 480); convex(ctx, Ox, 75, 12); convex(ctx, Ex, 30, 7);
    [-55, 0, 55].forEach(y0 => { const a = [20, AX + y0 - (Ox - 20) * k], b = [Ox, AX + y0]; ray(ctx, [a, b, [Fx, Fy]]); const e = [Ex, yAt(b, [Fx, Fy], Ex)];
      ray(ctx, [[Fx, Fy], e]); const sl = (AX - Fy) / (Ex - Fx); ray(ctx, [e, [478, e[1] + sl * (478 - Ex)]]); });
    dot(ctx, Fx, AX, RED, 5); U.text(ctx, '🌙', 26, 160, { size:34 });
    U.text(ctx, 'f_o = 100 cm', 70, 450, { size:18, color:BLU }); U.text(ctx, 'f_e = 5 cm', 330, 450, { size:18, color:BLU }); U.text(ctx, 'm = f_o ÷ f_e', 70, 485, { size:18, color:VIO }); };

  // R6: plano-convex lens, R = 15 cm, n = 1.5; parallel rays meet at the chosen f
  const planoConvex = (ctx, f) => { const L = 300, s = 6, Rp = 15 * s, Hh = 60, cx = L + 20 - Rp, a = Math.asin(Hh / Rp);
    axis(ctx); rail(ctx, L, s, 1, 100);
    ctx.setLineDash([4, 6]); ctx.strokeStyle = '#9aa3b2'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, AX, Rp, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = GLASS; ctx.beginPath(); ctx.moveTo(L - 10, AX - Hh); ctx.lineTo(cx + Rp * Math.cos(a), AX - Hh); ctx.arc(cx, AX, Rp, -a, a); ctx.lineTo(L - 10, AX + Hh); ctx.closePath(); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.stroke();
    dot(ctx, cx, AX, SOFT, 4); line(ctx, cx, AX, cx + Rp * Math.cos(-0.9), AX + Rp * Math.sin(-0.9), SOFT, 1.5); U.text(ctx, 'R = 15 cm', cx - 40, AX - 70, { size:16, color:SOFT });
    const Fx = L + f * s; ctx.save(); ctx.beginPath(); ctx.rect(20, 80, 920, 380); ctx.clip(); [-50, -25, 25, 50].forEach(y0 => { ray(ctx, [[30, AX + y0], [L + 5, AX + y0]]); ray(ctx, [[L + 5, AX + y0], [940, yAt([L + 5, AX + y0], [Fx, AX], 940)]]); });
    ctx.restore(); pt(ctx, Fx, 'F', RED); U.text(ctx, 'n = 1.5', 40, 112, { size:18, color:BLU }); U.text(ctx, '1/f = (n − 1)(1/R₁ − 1/R₂)', 40, 142, { size:18, color:VIO }); };

  // a four-way choice with a picture on the left and the options on the right
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 514, y + 42, { size: s.length > 30 ? 16 : 22, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ================= H22 · Lens & Mirror Bench ================= */
  G('wave')('H22', 'hslens', '🔍', 'Lens & Mirror Bench', 'Ray Optics: Mirror & Lens Formulas, Power and the Telescope',
    'Measure every distance from the mirror\'s pole or the lens\'s centre, with light travelling left to right: distances along the light are <b>positive</b>, against it <b>negative</b>. A concave mirror has f < 0 and a convex lens f > 0. The <b>mirror formula</b> is 1/v + 1/u = 1/f and the <b>lens formula</b> is 1/v − 1/u = 1/f. The <b>magnification</b> (m = −v/u for a mirror, m = v/u for a lens) tells you the size of the image, and its sign tells you whether it is upright (+) or inverted (−). A real image can be caught on a screen; a virtual one cannot. The <b>power</b> of a lens is P = 1/f in dioptres (f in metres), and lenses in contact simply add: P = P₁ + P₂. A telescope in normal adjustment magnifies m = f_o ÷ f_e, and the <b>lens-maker\'s formula</b> 1/f = (n − 1)(1/R₁ − 1/R₂) links f to the glass and the shape of its faces.',
    'mirror: 1/v + 1/u = 1/f, m = −v/u      lens: 1/v − 1/u = 1/f, m = v/u      P = 100 ÷ f (cm), P = P₁ + P₂      telescope: m = f_o ÷ f_e      1/f = (n − 1)(1/R₁ − 1/R₂)',
    'Measure from the mirror or lens, with light going left to right: the object is on the left, so u is negative. A concave mirror has f negative, a convex lens f positive. With f in cm, the power in dioptres is P = 100 ÷ f.',
    'Stand across a room from a bright window and hold a magnifying glass near a white wall. Move it until a sharp, upside-down picture of the window appears. Is that image real or virtual?',
    [ pic('Concave mirror', 'A concave mirror has focal length <b>f = −20 cm</b>. A candle stands <b>30 cm</b> in front of it, so <b>u = −30 cm</b>. Slide the screen to where the sharp image forms. Use 1/v + 1/u = 1/f.', -60, [-100, -5, 5, 'image distance v (cm)'],
        '1/v = 1/f − 1/u = −1/20 + 1/30 = −1/60, so v = −60 cm. The minus sign means the image is in front of the mirror, so it is real and can be caught on a screen 60 cm away.', mirrorBench),
      chp('Make-up mirror', 'A make-up mirror is concave with <b>f = −20 cm</b>. Your face is <b>10 cm</b> in front of it (<b>u = −10 cm</b>). Find v and m = −v/u. What image do you see?',
        ['real, inverted, 2× bigger', 'virtual, upright, 2× bigger', 'virtual, upright, ½ size', 'real, inverted, ½ size'], 2,
        '1/v = −1/20 + 1/10 = +1/20, so v = +20 cm: the image is behind the mirror, so it is virtual. m = −v/u = −20 ÷ (−10) = +2, so it is upright and 2 times bigger.', makeup),
      pic('Convex lens and screen', 'A convex lens has <b>f = +12 cm</b>. A candle is <b>20 cm</b> to its left (<b>u = −20 cm</b>). Where must the screen go to catch a sharp image? Use 1/v − 1/u = 1/f.', 30, [5, 80, 5, 'screen distance v (cm)'],
        '1/v = 1/f + 1/u = 1/12 − 1/20 = 2/60 = 1/30, so v = +30 cm. m = v/u = 30 ÷ (−20) = −1.5: the image is real, inverted and 1.5 times bigger.', lensBench),
      pic('Lenses in contact', 'A convex lens with <b>f₁ = +25 cm</b> touches a concave lens with <b>f₂ = −50 cm</b>. What is the power of the pair, in dioptres?', 2, [-10, 10, 0.5, 'combined power P (D)'],
        'P₁ = 100 ÷ 25 = +4 D and P₂ = 100 ÷ (−50) = −2 D, so P = P₁ + P₂ = +2 D. The pair is converging, with f = 100 ÷ 2 = 50 cm.', pair),
      chp('Astronomical telescope', 'A telescope has an objective lens of <b>f_o = 100 cm</b> and an eyepiece of <b>f_e = 5 cm</b>. In normal adjustment the final image is at infinity. What is its magnifying power?',
        ['0.05×', '95×', '20×', '105×'], 3,
        'm = f_o ÷ f_e = 100 ÷ 5 = 20. The two lenses are then f_o + f_e = 105 cm apart, which is the length of the tube.', telescope),
      pic('Lens-maker\'s formula', 'A plano-convex lens is made of glass with <b>n = 1.5</b>. Its curved face has radius <b>R = 15 cm</b> and the other face is flat. Slide to its focal length, using 1/f = (n − 1)(1/R₁ − 1/R₂).', 30, [5, 60, 1, 'focal length f (cm)'],
        'The flat face has 1/R₁ = 0 and the curved face has R₂ = −15 cm. 1/f = (1.5 − 1) × (0 + 1/15) = 1/30, so f = 30 cm, twice the radius.', planoConvex) ]);
})();

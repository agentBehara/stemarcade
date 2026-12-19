/* ================= HIGH SCHOOL · Maths · Grade 9 chapter: Parallel Lines & Transversals (syllabus topic H226) =================
   Two parallel roads (marked with arrow ticks) crossed by a slanting road, with a car driving along the crossing road.
   Pictures: the crossing with the given angles marked and the unknown marked "?", a triangle with a line through its top
   parallel to the base, two shelves joined by a bent bar with a bead sliding along it, a triangle with one side
   extended, a carpenter's sliding bevel swinging, and a crossing where all eight angles light up in turn.
   Eight rounds: a linear pair with 38°, alternate angles (3x + 10)° = 70°, co-interior angles 2x and x + 30,
   whether co-interior angles 95° and 85° mean the lines are parallel, the top angle of a triangle from a parallel line,
   the angle at a bend between parallel shelves, naming alternate interior angles, and an exterior angle of a triangle.
   Motion never acts out an answer: the student's angle is drawn only on a separate protractor (and x on a gauge), the
   eight angles light up equally in a fixed cycle, and the bevel swings through a range unrelated to any option. */
(() => {
  const CH = 'High School Maths · Grade 9';
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, col = 'rgba(123,92,255,.07)') => { ctx.fillStyle = col; U.rr(ctx, x, y, w, h, 16); ctx.fill(); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - h * 0.7 * Math.cos(a), y1 - h * 0.7 * Math.sin(a), col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.4), y1 - h * Math.sin(a - 0.4)); ctx.lineTo(x1 - h * Math.cos(a + 0.4), y1 - h * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); };
  /* ---- a vertical gauge on the right (x 834–900, y 208–488) showing only the slider value ---- */
  const gauge = (ctx, v, lo, hi, tick, unit = '') => { const x = 850, y0 = 480, y1 = 216, Y = q => y0 - (y0 - y1) * (cl(q, lo, hi) - lo) / (hi - lo);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 16, y1 - 8, 32, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = lo; q <= hi + 1e-9; q += tick) { line(ctx, x + 16, Y(q), x + 26, Y(q), '#5d6475', 2); txt(ctx, fmt(Math.round(q * 100) / 100) + unit, x + 30, Y(q) + 5, SOFT, 13); }
    const b = Y(Math.max(lo, Math.min(0, hi))); ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x - 10, Math.min(Y(v), b), 20, Math.abs(b - Y(v)));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 18, Y(v)); ctx.lineTo(x - 32, Y(v) - 8); ctx.lineTo(x - 32, Y(v) + 8); ctx.closePath(); ctx.fill(); };
  /* ---- choice rounds: a picture on the left, four boxes on the right; long answers shrink to 17 px, then wrap onto two rows ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };
  const D = Math.PI / 180;
  // an angle arc at (x, y) from canvas angle a0 to a1 (degrees, clockwise on screen), with a label placed on the bisector
  const arcA = (ctx, x, y, r, a0, a1, col, label, lr = r + 24, size = 17) => { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, a0 * D, a1 * D); ctx.stroke();
    ctx.fillStyle = col; ctx.globalAlpha = 0.16; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a0 * D, a1 * D); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    if (label) { const m = (a0 + a1) / 2 * D; txt(ctx, label, x + lr * Math.cos(m), y + lr * Math.sin(m) + 6, col, size, 'center'); } };
  const ticks = (ctx, x, y, n = 1) => { for (let i = 0; i < n; i++) { const xx = x + i * 9; line(ctx, xx - 7, y - 7, xx, y, INK, 2.5); line(ctx, xx - 7, y + 7, xx, y, INK, 2.5); } };
  // a road: a wide grey band with a dashed centre line that drifts along it
  const road = (ctx, x0, y0, x1, y1, w = 22) => { const t = now(); ctx.strokeStyle = '#d9dce6'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.save(); ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 20; line(ctx, x0, y0, x1, y1, '#fff', 2); ctx.restore(); line(ctx, x0, y0, x1, y1, INK, 2.5); };
  const car = (ctx, x0, y0, x1, y1, per = 6, col = ORG) => { const s = fr(now() / per), x = x0 + (x1 - x0) * s, y = y0 + (y1 - y0) * s, a = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; U.rr(ctx, -16, -9, 32, 18, 5); ctx.fill(); ctx.fillStyle = '#dff0ff'; ctx.fillRect(4, -6, 7, 12); ctx.restore(); };
  // two parallel roads (y = 200 and 400) and a crossing road that meets the top one at P with angle th (degrees, measured from the right-hand direction, going down)
  const crossing = (ctx, px, th) => { const top = 200, bot = 400, qx = px + (bot - top) / Math.tan(th * D), ext = 70, ux = Math.cos(th * D), uy = Math.sin(th * D);
    road(ctx, 50, top, 650, top); road(ctx, 50, bot, 650, bot); ticks(ctx, 600, top); ticks(ctx, 600, bot);
    const ax = px - ext * ux, ay = top - ext * uy, bx = qx + ext * ux, by = bot + ext * uy; road(ctx, ax, ay, bx, by, 18); car(ctx, ax, ay, bx, by);
    circ(ctx, px, top, 5, INK); circ(ctx, qx, bot, 5, INK); return { px, py:top, qx, qy:bot }; };
  // a protractor dial showing the student's angle v as a shaded wedge (x, y is the centre of the flat edge)
  const protractor = (ctx, x, y, R, v) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R + 14, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let d = 0; d <= 180; d += 10) { const a = Math.PI + d * D, k = d % 30 ? 6 : 12; line(ctx, x + (R + 14) * Math.cos(a), y + (R + 14) * Math.sin(a), x + (R + 14 - k) * Math.cos(a), y + (R + 14 - k) * Math.sin(a), '#5d6475', d % 30 ? 1 : 2); }
    [0, 90, 180].forEach(d => { const a = d * D; txt(ctx, d + '°', x + (R - 16) * Math.cos(a), y - (R - 16) * Math.sin(a) + (d % 180 ? 5 : -8), SOFT, 12, 'center'); });
    const a = cl(v, 0, 180) * D; ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R, 0, -a, true); ctx.closePath(); ctx.fill();
    line(ctx, x, y, x + R, y, VIO, 3); line(ctx, x, y, x + R * Math.cos(a), y - R * Math.sin(a), VIO, 3); circ(ctx, x, y, 5, VIO); };

  /* ---- round pictures ---- */
  // R1: the crossing road makes 38° with the top road; the angle beside it on the straight line is "?"
  const r1 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); const c = crossing(ctx, 200, 38);
    arcA(ctx, c.px, c.py, 46, 0, 38, ORG, '38°', 78); arcA(ctx, c.px, c.py, 34, 38, 180, VIO, '?', 56, 20); protractor(ctx, 800, 440, 100, v); };
  // R2: alternate interior angles (3x + 10)° at P and 70° at Q
  const r2 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); const c = crossing(ctx, 250, 70);
    arcA(ctx, c.px, c.py, 40, 0, 70, VIO, '(3x + 10)°', 92); arcA(ctx, c.qx, c.qy, 40, 180, 250, ORG, '70°', 70); gauge(ctx, v, 0, 60, 10); };
  // R3: co-interior angles (2x)° at P and (x + 30)° at Q, both on the right of the crossing road
  const r3 = (ctx, v) => { panel(ctx, 30, 120, 640, 376); const c = crossing(ctx, 380, 100);
    arcA(ctx, c.px, c.py, 40, 0, 100, VIO, '(2x)°', 74); arcA(ctx, c.qx, c.qy, 40, 280, 360, ORG, '(x + 30)°', 86); gauge(ctx, v, 0, 90, 10); };
  // R4: a carpenter's sliding bevel, its blade swinging slowly
  const r4 = ctx => { const t = now(), a = (40 + 50 * (0.5 - 0.5 * Math.cos(t * TAU / 7))) * D, x = 150, y = 380; panel(ctx, 30, 120, 470, 376);
    ctx.fillStyle = '#c98b4b'; U.rr(ctx, x - 30, y - 16, 300, 32, 8); ctx.fill(); ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 2; ctx.stroke(); [x + 60, x + 200].forEach(cx => circ(ctx, cx, y, 5, '#8a5a2b'));
    ctx.save(); ctx.translate(x, y); ctx.rotate(-a); ctx.fillStyle = '#c9d1dc'; U.rr(ctx, -10, -9, 260, 18, 4); ctx.fill(); ctx.strokeStyle = '#7a8597'; ctx.stroke(); ctx.restore();
    circ(ctx, x, y, 11, '#7a8597'); circ(ctx, x, y, 4, '#fff');
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(58,47,176,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 70, -a, 0); ctx.stroke(); ctx.restore(); };
  // R5: a triangle with a line through its top vertex parallel to its base; a dot glides along that line
  const r5 = (ctx, v) => { const t = now(), A = [355, 182], B = [130, 450], C = [510, 450]; panel(ctx, 30, 120, 640, 376);
    ctx.fillStyle = 'rgba(127,178,230,.25)'; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.lineTo(...C); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    road(ctx, 70, A[1], 640, A[1], 8); ticks(ctx, 600, A[1]); ticks(ctx, 600, B[1]); line(ctx, 100, B[1], 640, B[1], INK, 2);
    circ(ctx, 70 + fr(t / 7) * 570, A[1], 6, ORG);
    arcA(ctx, A[0], A[1], 46, 130, 180, ORG, '50°', 72); arcA(ctx, A[0], A[1], 46, 0, 60, ORG, '60°', 74); arcA(ctx, A[0], A[1], 32, 60, 130, VIO, '?', 52, 20); protractor(ctx, 800, 440, 100, v); };
  // R6: two parallel shelves joined by a bent bar; a bead slides along the bar from shelf to shelf
  const r6 = (ctx, v) => { const t = now(), T = [170, 190], Bd = [327, 300], S = [160, 440]; panel(ctx, 30, 120, 640, 376);
    [[T[1], '#a0754a'], [S[1], '#a0754a']].forEach(([y, col]) => { ctx.fillStyle = col; ctx.fillRect(60, y, 560, 12); });
    ticks(ctx, 590, T[1] + 6); ticks(ctx, 590, S[1] + 6);
    for (let i = 0; i < 6; i++) { const bx = 420 + i * 30, h = 40 + (i * 13) % 26; ctx.fillStyle = ['#e07a3f', '#3d7fd6', '#4caf6a', '#9b6ad6', '#e0b02c', '#d0566b'][i]; ctx.fillRect(bx, T[1] - h, 24, h); }
    line(ctx, T[0], T[1], Bd[0], Bd[1], '#5d6475', 7); line(ctx, Bd[0], Bd[1], S[0], S[1], '#5d6475', 7);
    const s = 0.5 - 0.5 * Math.cos(t * TAU / 6), P = s < 0.5 ? [T[0] + (Bd[0] - T[0]) * s * 2, T[1] + (Bd[1] - T[1]) * s * 2] : [Bd[0] + (S[0] - Bd[0]) * (s * 2 - 1), Bd[1] + (S[1] - Bd[1]) * (s * 2 - 1)]; circ(ctx, P[0], P[1], 9, ORG, '#fff', 2);
    arcA(ctx, T[0], T[1], 50, 0, 35, ORG, '35°', 80); arcA(ctx, S[0], S[1], 50, -40, 0, ORG, '40°', 80); arcA(ctx, Bd[0], Bd[1], 34, 140, 215, VIO, '?', 56, 20); protractor(ctx, 800, 440, 100, v); };
  // R7: a crossing where the eight angles light up one after another, all alike
  const r7 = ctx => { const t = now(), k = t > 0 ? Math.floor(t / 0.9) % 8 : -1; panel(ctx, 30, 120, 470, 376);
    const top = 220, bot = 390, th = 60, px = 200, qx = px + (bot - top) / Math.tan(th * D);
    road(ctx, 50, top, 480, top); road(ctx, 50, bot, 480, bot); ticks(ctx, 450, top); ticks(ctx, 450, bot);
    const ux = Math.cos(th * D), uy = Math.sin(th * D); road(ctx, px - 80 * ux, top - 80 * uy, qx + 80 * ux, bot + 80 * uy, 16); car(ctx, px - 80 * ux, top - 80 * uy, qx + 80 * ux, bot + 80 * uy, 5);
    const sect = [[0, th], [th, 180], [180, 180 + th], [180 + th, 360]];
    [[px, top], [qx, bot]].forEach(([x, y], j) => sect.forEach(([a0, a1], i) => arcA(ctx, x, y, 28, a0, a1, j * 4 + i === k ? ORG : '#b8bdcb', '')));
    circ(ctx, px, top, 5, INK); circ(ctx, qx, bot, 5, INK); };
  // R8: a triangle with one side extended at the third corner; the exterior angle is "?"
  const r8 = (ctx, v) => { const t = now(), A = [110, 430], P = [319, 221], Cc = [440, 430]; panel(ctx, 30, 120, 640, 376);
    ctx.fillStyle = 'rgba(127,178,230,.25)'; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...P); ctx.lineTo(...Cc); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 16; line(ctx, Cc[0], Cc[1], 640, 430, INK, 3); ctx.restore();
    arcA(ctx, A[0], A[1], 48, -45, 0, ORG, '45°', 76); arcA(ctx, P[0], P[1], 40, 60, 135, ORG, '75°', 64); arcA(ctx, Cc[0], Cc[1], 40, -120, 0, VIO, '?', 64, 20);
    circ(ctx, Cc[0] + 30 + fr(t / 4) * 170, 430, 5, ORG); protractor(ctx, 800, 440, 100, v); };

  /* ================= H226 · Parallel lines and transversals ================= */
  G('m-geo')('H226', 'm9parallel', '🛣️', 'Angle Chaser', 'Parallel Lines, Transversals & Angle Proofs',
    'A <b>transversal</b> is a line that crosses two or more lines. Angles on a straight line (a <b>linear pair</b>) add up to 180°, and <b>vertically opposite</b> angles are equal. When the two lines are <b>parallel</b>, corresponding angles are equal, alternate interior angles are equal, and co-interior angles add up to 180°. An unknown angle often becomes an equation such as 2x + 15 = 75. Drawing an extra line parallel to a side proves that the angles of a triangle add to 180° and that an exterior angle equals the sum of the two opposite interior angles. These facts also work backwards: if any one of them is true, the lines must be parallel.',
    'linear pair: a + b = 180°      corresponding = equal      alternate interior = equal      co-interior: a + b = 180°      exterior angle = sum of the two opposite interior angles',
    'Find the pair the two angles make: equal (corresponding, alternate, vertically opposite) or adding to 180° (linear pair, co-interior). If no pair fits, draw an extra parallel line.',
    'Find a road crossing, a ladder against a fence, or ruled lines in your notebook crossed by a slanted line. Measure the angles with a protractor and check which ones are equal and which add to 180°.',
    [ pic('Straight-line pair', 'A crossing road makes an angle of <b>38°</b> with a straight road. What is the angle next to it, on the same straight road?', 142, [0, 180, 1, 'angle next to it (°)'],
        'Angles on a straight line add up to 180°: 180° − 38° = 142°.', r1),
      pic('Alternate angles', 'Two parallel roads are cut by a crossing road. Two alternate interior angles are <b>(3x + 10)°</b> and <b>70°</b>. Find <b>x</b>.', 20, [0, 60, 1, 'value of x'],
        'Alternate interior angles are equal: 3x + 10 = 70, so 3x = 60 and x = 20.', r2),
      pic('Co-interior angles', 'Two co-interior angles between parallel roads are <b>(2x)°</b> and <b>(x + 30)°</b>. Find <b>x</b>.', 50, [0, 90, 1, 'value of x'],
        'Co-interior angles add up to 180°: 2x + x + 30 = 180, so 3x = 150 and x = 50. The angles are 100° and 80°.', r3),
      chp('Parallel test', 'A line crosses two other lines. The two co-interior angles it makes are <b>95°</b> and <b>85°</b>. What can you say?', ['The two lines are parallel', 'The lines meet on that side', 'The lines meet on the other side', 'We cannot tell without more angles'], 1,
        '95° + 85° = 180°. When co-interior angles add up to exactly 180°, the lines are parallel. If the sum were less than 180°, the lines would meet on that side.', r4),
      pic('Triangle from parallels', 'A line through the top of a triangle is <b>parallel</b> to its base. It makes angles of <b>50°</b> and <b>60°</b> with the two sides. What is the top angle of the triangle?', 70, [0, 180, 1, 'top angle (°)'],
        'The three angles at the top lie on a straight line: 50° + top angle + 60° = 180°, so the top angle is 70°. As alternate angles, 50° and 60° are also the base angles.', r5),
      pic('Bent bar', 'Two parallel shelves are joined by a bent bar. The bar makes <b>35°</b> with the top shelf and <b>40°</b> with the bottom shelf. What is the angle at the bend?', 75, [0, 180, 1, 'angle at the bend (°)'],
        'Draw a line through the bend parallel to the shelves. It splits the bend into two alternate angles: 35° + 40° = 75°.', r6),
      chp('Name the pair', 'Two angles lie <b>between</b> two parallel lines, on <b>opposite sides</b> of the transversal. What are they called?', ['corresponding angles', 'alternate interior angles', 'co-interior angles', 'vertically opposite angles'], 2,
        'Between the lines and on opposite sides of the transversal: alternate interior angles, which are equal. Co-interior angles are between the lines on the same side.', r7),
      pic('Exterior angle', 'Two angles of a triangle are <b>45°</b> and <b>75°</b>. The side at the third corner is extended. What is the <b>exterior</b> angle there?', 120, [0, 180, 1, 'exterior angle (°)'],
        'An exterior angle equals the sum of the two opposite interior angles: 45° + 75° = 120°. (Check: the third angle is 60°, and 180° − 60° = 120°.)', r8) ]);
})();

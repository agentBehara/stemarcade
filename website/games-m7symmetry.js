/* ================= MIDDLE SCHOOL · Maths · Grade 7 chapter: Symmetry (syllabus topic H224) =================
   Mirrors and turns. Pictures: a butterfly flapping about its mirror line, a hexagon floor tile turning slowly under a
   sweeping mirror line, a square grid with a mirror line and a point, a five-blade fan spinning beside a protractor
   that shows the student's angle, one 45° slice of a rangoli, a flag shape that sways, a tiled floor with a light band,
   and a pointer sweeping a 30° angle.
   Eight rounds: which shape has exactly 2 lines of symmetry, lines of symmetry of a regular hexagon, reflecting a point
   in the line x = 4, the angle of turn of a 5-blade fan, the order of a rangoli that repeats every 45°, what order 1
   means, which shape has both kinds of symmetry, and the lines of symmetry of a regular polygon that repeats every 30°.
   Motion never acts out an answer: the hexagon and fan turn at a steady speed and never stop, the student's angle is
   drawn only on a separate protractor, the rangoli shows one slice only, and the order-1 shape only sways. */
(() => {
  const CH = 'Middle School Maths · Grade 7';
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
  const dash = (ctx, x0, y0, x1, y1, col = VIO, lw = 2.5, off = 0) => { ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = off; line(ctx, x0, y0, x1, y1, col, lw); ctx.restore(); };
  const poly = (ctx, cx, cy, R, n, a0, fill, stroke, lw = 3) => { ctx.beginPath(); for (let i = 0; i < n; i++) { const a = a0 + i * TAU / n; i ? ctx.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)) : ctx.moveTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); } ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a protractor dial (centre x, y) showing the student's angle v as a shaded wedge
  const protractor = (ctx, x, y, R, v, max = 180) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R + 14, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let d = 0; d <= 180; d += 10) { const a = Math.PI + d / 180 * Math.PI, k = d % 30 ? 6 : 12; line(ctx, x + (R + 14) * Math.cos(a), y + (R + 14) * Math.sin(a), x + (R + 14 - k) * Math.cos(a), y + (R + 14 - k) * Math.sin(a), '#5d6475', d % 30 ? 1 : 2); }
    [0, 90, 180].forEach(d => { const a = d / 180 * Math.PI; txt(ctx, d + '°', x + (R - 16) * Math.cos(a), y - (R - 16) * Math.sin(a) + (d % 180 ? 5 : -8), SOFT, 12, 'center'); });
    const a = cl(v, 0, max) / 180 * Math.PI; ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R, 0, -a, true); ctx.closePath(); ctx.fill();
    line(ctx, x, y, x + R, y, VIO, 3); line(ctx, x, y, x + R * Math.cos(a), y - R * Math.sin(a), VIO, 3); circ(ctx, x, y, 5, VIO); };

  /* ---- round pictures ---- */
  // R1: a butterfly flapping its wings about the dashed mirror line through its body
  const r1 = ctx => { const t = now(), cx = 265, cy = 300, k = 0.55 + 0.45 * Math.abs(Math.cos(t * 2.2)); panel(ctx, 30, 120, 470, 376, 'rgba(76,175,106,.1)');
    [-1, 1].forEach(s => { ctx.save(); ctx.translate(cx, cy); ctx.scale(s * k, 1);
      ctx.fillStyle = '#f0a33a'; ctx.beginPath(); ctx.ellipse(70, -55, 70, 60, -0.4, 0, TAU); ctx.fill(); ctx.fillStyle = '#e0703a'; ctx.beginPath(); ctx.ellipse(55, 55, 50, 42, 0.5, 0, TAU); ctx.fill();
      circ(ctx, 85, -60, 18, '#fff4d6'); circ(ctx, 85, -60, 8, '#7a3fb0'); circ(ctx, 55, 55, 11, '#fff4d6'); ctx.restore(); });
    ctx.fillStyle = '#4a3b2a'; ctx.beginPath(); ctx.ellipse(cx, cy, 9, 70, 0, 0, TAU); ctx.fill(); circ(ctx, cx, cy - 78, 11, '#4a3b2a');
    line(ctx, cx - 3, cy - 86, cx - 18, cy - 112, '#4a3b2a', 2); line(ctx, cx + 3, cy - 86, cx + 18, cy - 112, '#4a3b2a', 2);
    dash(ctx, cx, 132, cx, 486, VIO, 2.5, -t * 14); };
  // R2: a hexagonal floor tile turning slowly while a mirror line sweeps round at a different steady speed
  const r2 = ctx => { const t = now(), cx = 340, cy = 310, R = 160, a0 = t * 0.18; panel(ctx, 30, 120, 640, 376);
    poly(ctx, cx, cy, R, 6, a0, '#fde9c8', '#c77d2a', 4);
    for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 6 + TAU / 12; ctx.fillStyle = i % 2 ? '#3d7fd6' : '#4caf6a'; ctx.beginPath(); ctx.ellipse(cx + 85 * Math.cos(a), cy + 85 * Math.sin(a), 30, 14, a, 0, TAU); ctx.fill(); }
    poly(ctx, cx, cy, 42, 6, a0, '#e0703a'); circ(ctx, cx, cy, 12, '#fff');
    const m = t * 0.45 + 0.3; dash(ctx, cx - 200 * Math.cos(m), cy - 200 * Math.sin(m), cx + 200 * Math.cos(m), cy + 200 * Math.sin(m), VIO, 3, -t * 14); };
  // R3: a square grid from 0 to 10 across; mirror line x = 4; A at (1, 3); the student's image point at (v, 3)
  const r3 = (ctx, v) => { const t = now(), X = x => 110 + x * 50, Y = y => 450 - y * 50; panel(ctx, 30, 120, 640, 376);
    ctx.strokeStyle = '#d5d9e6'; ctx.lineWidth = 1; for (let x = 0; x <= 10; x++) line(ctx, X(x), Y(0), X(x), Y(6), '#d5d9e6', 1); for (let y = 0; y <= 6; y++) line(ctx, X(0), Y(y), X(10), Y(y), '#d5d9e6', 1);
    line(ctx, X(0), Y(0), X(10.4), Y(0), INK, 2); line(ctx, X(0), Y(0), X(0), Y(6.3), INK, 2);
    for (let x = 0; x <= 10; x++) txt(ctx, String(x), X(x), Y(0) + 22, SOFT, 13, 'center'); for (let y = 1; y <= 6; y++) txt(ctx, String(y), X(0) - 12, Y(y) + 5, SOFT, 13, 'right');
    dash(ctx, X(4), Y(-0.2), X(4), Y(6.3), VIO, 3, -t * 14); txt(ctx, 'x = 4', X(4) + 8, Y(6.3) + 4, VIO, 16);
    circ(ctx, X(1), Y(3), 9 + 1.5 * Math.sin(t * 2.5), ORG); txt(ctx, 'A', X(1) - 4, Y(3) - 16, ORG, 18, 'center');
    const x = X(cl(v, 0, 10)); circ(ctx, x, Y(3), 11, null, BLU, 3); circ(ctx, x, Y(3), 4, BLU); txt(ctx, "A'", x + 4, Y(3) - 18, BLU, 18, 'center'); };
  // R4: a five-blade fan spinning steadily; the student's angle is drawn on the protractor at the right
  const r4 = (ctx, v) => { const t = now(), cx = 330, cy = 315, a0 = t * 0.9; panel(ctx, 30, 120, 640, 376);
    for (let i = 0; i < 5; i++) { const a = a0 + i * TAU / 5; ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillStyle = '#8fb8de'; ctx.beginPath(); ctx.ellipse(95, 0, 82, 26, 0.12, 0, TAU); ctx.fill(); ctx.strokeStyle = '#4f7ea8'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    circ(ctx, cx, cy, 34, '#5d6475'); circ(ctx, cx, cy, 14, '#c3c8d6'); protractor(ctx, 800, 420, 100, v); };
  // R5: one 45° slice of a rangoli, rocking gently; the rest of the circle is a faint dashed outline
  const r5 = ctx => { const t = now(), cx = 340, cy = 330, R = 170, rock = 0.12 * Math.sin(t * 0.9); panel(ctx, 30, 120, 640, 376);
    ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = '#c3b8e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2 - Math.PI / 8 + rock);
    ctx.fillStyle = '#fff1d6'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, 0, Math.PI / 4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c77d2a'; ctx.lineWidth = 3; ctx.stroke();
    const m = Math.PI / 8; ctx.fillStyle = '#e0457b'; ctx.beginPath(); ctx.ellipse(95 * Math.cos(m), 95 * Math.sin(m), 48, 15, m, 0, TAU); ctx.fill();
    ctx.fillStyle = '#f2b632'; ctx.beginPath(); ctx.ellipse(150 * Math.cos(m), 150 * Math.sin(m), 12, 8, m, 0, TAU); ctx.fill();
    [[60, 0.22], [60, Math.PI / 4 - 0.22], [130, 0.12], [130, Math.PI / 4 - 0.12]].forEach(([r, a], i) => circ(ctx, r * Math.cos(a), r * Math.sin(a), 5 + 1.5 * Math.sin(t * 2 + i), '#3d7fd6'));
    ctx.restore(); circ(ctx, cx, cy, 6, INK); };
  // R6: a flag shape that sways a little on its pole
  const r6 = ctx => { const t = now(), sw = 0.08 * Math.sin(t * 1.3); panel(ctx, 30, 120, 470, 376);
    ctx.save(); ctx.translate(265, 450); ctx.rotate(sw); ctx.fillStyle = '#7a5c3a'; ctx.fillRect(-5, -290, 10, 290);
    ctx.fillStyle = '#e04848'; ctx.beginPath(); ctx.moveTo(5, -285); for (let x = 0; x <= 150; x += 10) ctx.lineTo(5 + x, -285 + 6 * Math.sin(x / 30 - t * 3) * x / 150); ctx.lineTo(155, -195 + 6 * Math.sin(5 - t * 3)); ctx.lineTo(70, -215); ctx.lineTo(5, -195); ctx.closePath(); ctx.fill();
    circ(ctx, 0, -292, 9, '#f2b632'); ctx.restore(); ctx.fillStyle = '#9ccf7a'; ctx.fillRect(40, 450, 450, 36); };
  // R7: a floor of patterned tiles with a soft light band sweeping across
  const r7 = ctx => { const t = now(); panel(ctx, 30, 120, 470, 376); ctx.save(); ctx.beginPath(); U.rr(ctx, 40, 130, 450, 356, 12); ctx.clip();
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x = 40 + i * 76, y = 130 + j * 72; ctx.fillStyle = (i + j) % 2 ? '#e8eefb' : '#fdf3e1'; ctx.fillRect(x, y, 76, 72);
      ctx.fillStyle = (i + j) % 2 ? '#9bb5e8' : '#f0b878'; ctx.beginPath(); ctx.moveTo(x + 38, y + 10); ctx.lineTo(x + 66, y + 36); ctx.lineTo(x + 38, y + 62); ctx.lineTo(x + 10, y + 36); ctx.closePath(); ctx.fill(); }
    const bx = 40 + fr(t / 5) * 640 - 100; const g = ctx.createLinearGradient(bx - 60, 0, bx + 60, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 60, 130, 120, 356); ctx.restore(); };
  // R8: a pointer sweeps back and forth across a marked 30° angle
  const r8 = ctx => { const t = now(), cx = 200, cy = 420, R = 260, k = 0.5 - 0.5 * Math.cos(t * TAU / 4); panel(ctx, 30, 120, 640, 376);
    ctx.fillStyle = 'rgba(240,163,58,.22)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, 0, -Math.PI / 6, true); ctx.closePath(); ctx.fill();
    line(ctx, cx, cy, cx + R, cy, INK, 3); line(ctx, cx, cy, cx + R * Math.cos(Math.PI / 6), cy - R * Math.sin(Math.PI / 6), INK, 3);
    ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 70, 0, -Math.PI / 6, true); ctx.stroke(); txt(ctx, '30°', cx + 84, cy - 14, ORG, 20);
    const a = k * Math.PI / 6; line(ctx, cx, cy, cx + (R - 30) * Math.cos(a), cy - (R - 30) * Math.sin(a), VIO, 4); circ(ctx, cx + (R - 30) * Math.cos(a), cy - (R - 30) * Math.sin(a), 8, VIO); circ(ctx, cx, cy, 7, INK); };

  /* ================= H224 · Symmetry ================= */
  G('ms-geo')('H224', 'm7symmetry', '🪁', 'Mirror & Turn Studio', 'Symmetry: Lines of Symmetry, Rotational Symmetry & Reflection',
    'A <b>line of symmetry</b> is a mirror line: fold the shape along it and the two halves match exactly. A shape has <b>rotational symmetry</b> if it looks the same after a turn of less than a full turn about its centre. The <b>order</b> of rotational symmetry is how many times it looks the same in one full turn, and the smallest angle of turn is 360° ÷ order. When a point is reflected, its image is the same distance from the mirror line, on the other side. A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n. Every shape looks the same after a full turn, so a shape with no other matching turn has order 1.',
    'angle of turn = 360° ÷ order      order = 360° ÷ angle of turn      regular n-gon: n lines of symmetry, order n      image distance from mirror = object distance',
    'Imagine folding along a line, or tracing the shape and turning the tracing. Count how many times it fits in one full turn, then divide 360° by that number.',
    'Look for symmetry around you: a ceiling fan, a wheel, a flower, a rangoli or a logo. Count its lines of symmetry and its order of rotational symmetry.',
    [ chp('Two mirror lines', 'Which shape has <b>exactly 2</b> lines of symmetry?', ['a square', 'a rectangle', 'a kite', 'an equilateral triangle'], 2,
        'A rectangle folds onto itself along the line through the middles of its long sides and the line through the middles of its short sides: 2 lines. A square has 4, a kite 1 and an equilateral triangle 3.', r1),
      pic('Hexagon tile', 'A floor tile is a <b>regular hexagon</b>. How many lines of symmetry does it have?', 6, [0, 12, 1, 'lines of symmetry'],
        'A regular hexagon has 6 lines of symmetry: 3 through opposite corners and 3 through the middles of opposite sides.', r2),
      pic('Mirror on a grid', 'The mirror line is <b>x = 4</b>. Point A is at <b>(1, 3)</b>. Where is its image A\'? Set its x-coordinate.', 7, [0, 10, 1, 'x-coordinate of the image'],
        'A is 4 − 1 = 3 squares left of the mirror, so the image is 3 squares to the right: 4 + 3 = 7. A\' is at (7, 3).', r3),
      pic('Fan turn', 'A ceiling fan has <b>5</b> identical blades. What is the smallest angle it must turn to look the same again?', 72, [0, 180, 1, 'angle of turn (°)'],
        'The fan looks the same 5 times in one full turn, so the angle is 360° ÷ 5 = 72°.', r4),
      pic('Rangoli order', 'A rangoli looks exactly the same after every <b>45°</b> turn. What is its order of rotational symmetry?', 8, [1, 12, 1, 'order of rotational symmetry'],
        'Order = 360° ÷ 45° = 8. It looks the same 8 times in one full turn.', r5),
      chp('Order one', 'A shape has rotational symmetry of <b>order 1</b>. What does that mean?', ['A full turn is the only turn that fits', 'It looks the same after a half turn too', 'It has no line of symmetry of any kind', 'It looks the same after any small turn'], 1,
        'Every shape looks the same after a full turn (360°). Order 1 means no smaller turn makes it fit, so it has no real rotational symmetry. It may still have a line of symmetry.', r6),
      chp('Both kinds', 'Which shape has <b>both</b> a line of symmetry and rotational symmetry of order more than 1?', ['a parallelogram', 'a kite', 'a square', 'an isosceles triangle'], 3,
        'A square has 4 lines of symmetry and order 4. A parallelogram has order 2 but no lines of symmetry; a kite and an isosceles triangle have 1 line each but order 1.', r7),
      pic('Polygon puzzle', 'A regular polygon looks the same after every <b>30°</b> turn. How many lines of symmetry does it have?', 12, [0, 20, 1, 'lines of symmetry of the polygon'],
        'Order = 360° ÷ 30° = 12, so it is a regular 12-sided polygon. A regular polygon has as many lines of symmetry as sides: 12.', r8) ]);
})();

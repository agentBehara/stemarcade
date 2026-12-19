/* ================= HIGH SCHOOL · Chemistry: corrosion and its prevention (syllabus topic H127) =================
   Eight rounds on rusting as a redox reaction: the three-nail test (oxygen and water both needed), the reactivity series,
   the mass of rust from 4Fe + 3O₂ → 2Fe₂O₃, the percentage mass gain, sacrificial zinc blocks on a ship's hull,
   the life of a galvanised zinc coat, aluminium's own oxide layer, and why sea water speeds rusting.
   Exam-level chemistry only; all pictures are original drawings. Placed in Chemistry → kinetics and electrochemistry. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Corrosion';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawings (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; choice pictures stay left of x 500) ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const IRON = '#8b919c', RUST = '#b0532a', ZINC = '#b9c3cf', GLASS = '#5b6378', WATER = 'rgba(110,170,230,.42)', SEA = 'rgba(52,120,190,.55)';
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a translated label that shrinks to fit maxW
  const lab = (ctx, key, x, y, maxW, col = SOFT, size = 15, align = 'center') => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const lead = (ctx, x0, y0, x1, y1) => { line(ctx, x0, y0, x1, y1, '#8a8fa8', 1.5); dot(ctx, x0, y0, '#8a8fa8', 3); };
  // seeded positions (fixed, never random inside a draw)
  const seed = (n, a, b) => Array.from({ length:n }, (_, i) => [((i * a) % 97) / 97, ((i * b) % 89) / 89]);
  const S1 = seed(40, 37, 53), S2 = seed(40, 61, 29);
  // an O₂ molecule: two small red atoms
  const o2 = (ctx, x, y, a) => { const dx = 4.5 * Math.cos(a), dy = 4.5 * Math.sin(a); circ(ctx, x - dx, y - dy, 5, '#e0524a', '#9b2d27', 1); circ(ctx, x + dx, y + dy, 5, '#e0524a', '#9b2d27', 1); };
  // an iron nail standing upright: head at y0, point at y1
  const nail = (ctx, x, y0, y1, col = IRON) => { ctx.fillStyle = col; ctx.fillRect(x - 4, y0 + 5, 8, y1 - y0 - 18); ctx.beginPath(); ctx.moveTo(x - 4, y1 - 14); ctx.lineTo(x + 4, y1 - 14); ctx.lineTo(x, y1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6e737d'; U.rr(ctx, x - 11, y0, 22, 7, 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 2, y0 + 8, 2, y1 - y0 - 24); };
  // a test tube: open top at y0, round bottom at y1
  const tube = (ctx, x, y0, y1, w = 62) => { ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x - w / 2, y1 - w / 2); ctx.arc(x, y1 - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, y0); ctx.stroke(); };
  const tubeClip = (ctx, x, y0, y1, w = 62) => { ctx.beginPath(); ctx.moveTo(x - w / 2 + 2, y0); ctx.lineTo(x - w / 2 + 2, y1 - w / 2); ctx.arc(x, y1 - w / 2, w / 2 - 2, Math.PI, 0, true); ctx.lineTo(x + w / 2 - 2, y0); ctx.closePath(); ctx.clip(); };
  const ripple = (ctx, x0, x1, y, amp, ph) => { ctx.beginPath(); ctx.moveTo(x0, y); for (let x = x0; x <= x1; x += 6) ctx.lineTo(x, y + amp * Math.sin(x * 0.12 + ph)); };
  // air molecules wandering inside a box (x0..x1, y0..y1); n of them
  const air = (ctx, x0, x1, y0, y1, n, k0 = 0) => { const t = now(); for (let i = 0; i < n; i++) { const s = S1[(i + k0) % S1.length], w = x1 - x0, h = y1 - y0;
    const x = x0 + 6 + (w - 12) * (0.5 + 0.5 * Math.sin(TAU * s[0] + t * (0.35 + 0.2 * s[1]))), y = y0 + 6 + (h - 12) * (0.5 + 0.5 * Math.sin(TAU * s[1] * 1.7 + t * (0.3 + 0.2 * s[0])));
    if (i % 4 === 0) o2(ctx, x, y, t * 0.8 + i); else circ(ctx, x, y, 3, 'rgba(90,110,160,.5)'); } };

  /* ---- choice boxes on the right: 20 px if it fits, else 17 px, else two lines at 17 px (smaller only if still too long) ---- */
  const fit = (ctx, s, W) => { ctx.save(); ctx.font = FONT(20); const w20 = ctx.measureText(s).width; ctx.font = FONT(17); const w17 = ctx.measureText(s).width;
    if (w20 <= W) { ctx.restore(); return { sz:20, rows:[s] }; } if (w17 <= W) { ctx.restore(); return { sz:17, rows:[s] }; }
    const ws = s.split(' '); let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, rows:[a, b] }; }
    ctx.restore(); if (!best) return { sz:Math.max(11, Math.floor(17 * W / w17)), rows:[s] };
    return { sz:best.m <= W ? 17 : Math.max(11, Math.floor(17 * W / best.m)), rows:best.rows }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); const f = fit(ctx, T(o), 345);
      if (f.rows.length === 1) txt(ctx, f.rows[0], 572, y + 44, col, f.sz); else f.rows.forEach((s, j) => txt(ctx, s, 572, y + 32 + j * (f.sz + 5), col, f.sz)); }); };
    r._fit = fit; return r; };

  /* ---- round pictures ---- */
  // R1: the classic three-tube test, every nail still clean; air wanders where there is air, water ripples where there is water
  const r1 = ctx => { const t = now(), y0 = 150, y1 = 430, X = [110, 250, 390];
    // tube 1: stopper, dry air, cotton wool, drying agent
    ctx.save(); tubeClip(ctx, X[0], y0, y1); ctx.fillStyle = '#f7f7f2'; ctx.fillRect(X[0] - 31, 372, 62, 70);
    for (let i = 0; i < 26; i++) { const s = S2[i]; circ(ctx, X[0] - 24 + 48 * s[0], 382 + 44 * s[1], 4, '#e9e9e2', '#b9b9ad', 1); }
    ctx.fillStyle = '#fbfbfb'; ctx.beginPath(); for (let k = 0; k <= 6; k++) ctx.arc(X[0] - 27 + k * 9, 366, 7, 0, TAU); ctx.fill(); ctx.fillRect(X[0] - 30, 362, 60, 12);
    air(ctx, X[0] - 30, X[0] + 30, 170, 356, 8, 0); ctx.restore();
    nail(ctx, X[0], 225, 362);
    // tube 2: boiled water up to the oil, a layer of oil on top
    ctx.save(); tubeClip(ctx, X[1], y0, y1); ctx.fillStyle = WATER; ctx.fillRect(X[1] - 31, 214, 62, 230);
    ctx.fillStyle = 'rgba(232,190,60,.85)'; ripple(ctx, X[1] - 31, X[1] + 31, 196, 1.5, t * 1.2); ctx.lineTo(X[1] + 31, 214); ctx.lineTo(X[1] - 31, 214); ctx.closePath(); ctx.fill();
    air(ctx, X[1] - 30, X[1] + 30, 168, 192, 3, 9); ctx.restore();
    nail(ctx, X[1], 250, 418);
    // tube 3: open, ordinary water half way, air above
    ctx.save(); tubeClip(ctx, X[2], y0 - 10, y1); ctx.fillStyle = WATER; ripple(ctx, X[2] - 31, X[2] + 31, 300, 2, t * 2); ctx.lineTo(X[2] + 31, 444); ctx.lineTo(X[2] - 31, 444); ctx.closePath(); ctx.fill();
    air(ctx, X[2] - 30, X[2] + 30, 150, 292, 7, 17); ctx.restore();
    air(ctx, X[2] - 46, X[2] + 46, 118, 146, 3, 25);
    nail(ctx, X[2], 210, 420);
    [0, 1, 2].forEach(i => tube(ctx, X[i], y0, y1));
    // stoppers on tubes 1 and 2
    [0, 1].forEach(i => { ctx.fillStyle = '#9a6b44'; ctx.beginPath(); ctx.moveTo(X[i] - 36, 130); ctx.lineTo(X[i] + 36, 130); ctx.lineTo(X[i] + 30, 166); ctx.lineTo(X[i] - 30, 166); ctx.closePath(); ctx.fill(); });
    // rack
    ctx.fillStyle = '#d9c7a8'; ctx.fillRect(40, 436, 420, 14); ctx.strokeStyle = '#a88f68'; ctx.lineWidth = 2; ctx.strokeRect(40, 436, 420, 14);
    X.forEach((x, i) => txt(ctx, String(i + 1), x, 478, VIO, 24, 'center'));
    lab(ctx, 'drying agent', X[0], 502, 132); lab(ctx, 'boiled water', X[1], 502, 132); lab(ctx, 'water', X[2], 502, 132);
    lead(ctx, X[1] + 28, 204, X[1] + 52, 182); lab(ctx, 'oil', X[1] + 56, 186, 60, SOFT, 15, 'left'); };

  // R2: four clean strips in a tray of damp sand, not in reactivity order; mist drifts down over all of them alike
  const STRIPS = [['Cu', '#c46a2c'], ['Fe', IRON], ['Au', '#dcb33a'], ['Zn', ZINC]];
  const r2 = ctx => { const t = now();
    for (let i = 0; i < 22; i++) { const s = S1[i], x = 50 + 410 * s[0] + 8 * Math.sin(t * 0.7 + i), y = 140 + ((s[1] * 260 + t * 22) % 260); circ(ctx, x, y, 2.6, 'rgba(90,150,220,.55)'); }
    ctx.fillStyle = '#c9b48a'; U.rr(ctx, 40, 400, 420, 46, 10); ctx.fill(); ctx.strokeStyle = '#9c8558'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 30; i++) { const s = S2[i]; circ(ctx, 52 + 396 * s[0], 410 + 28 * s[1], 2, '#a8946a'); }
    STRIPS.forEach(([m, c], i) => { const x = 100 + i * 100; ctx.fillStyle = c; U.rr(ctx, x - 24, 190, 48, 222, 6); ctx.fill(); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.stroke();
      const sh = 0.5 + 0.5 * Math.sin(t * 0.6 + i * 1.3); ctx.fillStyle = 'rgba(255,255,255,' + (0.12 + 0.18 * sh).toFixed(2) + ')'; ctx.fillRect(x - 14, 200, 7, 196);
      txt(ctx, m, x, 480, INK, 24, 'center'); }); };

  // R3: 112 g of iron in a dish; O₂ drifts down onto it; the rust pile on the right grows with the slider (area ∝ mass)
  const pile = (ctx, x, y, r, col, dark) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.62, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 18; i++) { const s = S2[i], a = Math.PI + Math.PI * s[0], q = 0.85 * s[1]; circ(ctx, x + r * q * Math.cos(a), y + r * 0.62 * q * Math.sin(a), 2.5, dark); } };
  const dish = (ctx, x, y, w) => { ctx.fillStyle = '#e8ebf2'; ctx.beginPath(); ctx.ellipse(x, y + 4, w, 14, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 2.5; ctx.stroke(); };
  const r3 = (ctx, v) => { const t = now();
    txt(ctx, '4Fe + 3O₂ → 2Fe₂O₃', 40, 160, VIO, 28); txt(ctx, 'Fe = 56    O = 16    (g/mol)', 40, 198, SOFT, 19);
    for (let i = 0; i < 9; i++) { const s = S1[i + 3], p = (t * 0.18 + s[0]) % 1; o2(ctx, 70 + 200 * s[1], 230 + 130 * p, t * 0.9 + i); }
    dish(ctx, 170, 440, 120); pile(ctx, 170, 440, 130 * Math.sqrt(112 / 300), '#7e848f', '#555b66');
    txt(ctx, '112 g', 170, 486, INK, 20, 'center'); lab(ctx, 'iron', 170, 508, 200, SOFT, 16);
    U.arrow(ctx, 330, 400, 420, 400, SOFT, 3);
    const r = 130 * Math.sqrt(Math.max(0, Math.min(300, v)) / 300); dish(ctx, 600, 440, 140); if (r > 1) pile(ctx, 600, 440, r, RUST, '#7a3417');
    txt(ctx, 'Fe₂O₃', 600, 486, RUST, 20, 'center'); lab(ctx, 'rust', 600, 508, 200, SOFT, 16); };

  // R4: a 56 g iron bar, and a bar for the rusted mass: the start mass plus a gain set by the slider
  const r4 = (ctx, v) => { const t = now(), base = 470, k = 3, h0 = 56 * k, gv = Math.max(0, Math.min(100, v)), hg = h0 * gv / 100;
    txt(ctx, '4Fe + 3O₂ → 2Fe₂O₃', 40, 160, VIO, 26); txt(ctx, 'Fe = 56    O = 16    (g/mol)', 40, 196, SOFT, 19);
    line(ctx, 60, base, 560, base, SOFT, 2);
    ctx.fillStyle = '#7e848f'; ctx.fillRect(110, base - h0, 110, h0); ctx.strokeStyle = '#555b66'; ctx.lineWidth = 2; ctx.strokeRect(110, base - h0, 110, h0);
    txt(ctx, '56 g', 165, base - h0 / 2 + 7, '#fff', 20, 'center'); lab(ctx, 'iron', 165, base + 26, 150, SOFT, 16);
    ctx.fillStyle = RUST; ctx.fillRect(330, base - h0, 110, h0); ctx.fillStyle = '#d9824f'; ctx.fillRect(330, base - h0 - hg, 110, hg);
    ctx.strokeStyle = '#7a3417'; ctx.strokeRect(330, base - h0 - hg, 110, h0 + hg); line(ctx, 330, base - h0, 440, base - h0, '#7a3417', 2);
    lab(ctx, 'rust', 385, base + 26, 150, SOFT, 16);
    ctx.setLineDash([6, 5]); line(ctx, 220, base - h0, 330, base - h0, SOFT, 2); ctx.setLineDash([]);
    // percentage scale beside the rust bar: 0 at the start mass, 100 % at double
    line(ctx, 456, base - h0, 456, base - 2 * h0, SOFT, 2); [0, 25, 50, 75, 100].forEach(p => { const y = base - h0 - h0 * p / 100; line(ctx, 450, y, 462, y, SOFT, 2); txt(ctx, p + ' %', 470, y + 5, SOFT, 14); });
    // oxygen joining the top of the bar
    for (let i = 0; i < 6; i++) { const s = S1[i + 11], p = (t * 0.22 + s[0]) % 1; o2(ctx, 345 + 80 * s[1], base - 2 * h0 - 40 + (h0 - hg + 40) * p, t + i); }
    // a nail before and after
    nail(ctx, 700, 300, 450); U.arrow(ctx, 730, 380, 800, 380, SOFT, 3); nail(ctx, 840, 300, 450, RUST);
    for (let i = 0; i < 10; i++) { const s = S2[i + 5]; circ(ctx, 840 + 10 * (s[0] - 0.5), 312 + 126 * s[1], 3, '#7a3417'); } };

  // R5: a steel hull riding the waves with zinc blocks bolted on below the waterline; the propeller turns
  const r5 = ctx => { const t = now(), b = 3 * Math.sin(t * 1.1), wl = 300;
    ctx.save(); ctx.translate(0, b);
    ctx.fillStyle = '#e9edf3'; ctx.fillRect(110, 168, 140, 62); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 2; ctx.strokeRect(110, 168, 140, 62);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = '#8fb4d9'; ctx.fillRect(122 + i * 32, 182, 20, 14); }
    ctx.fillStyle = '#2f3445'; ctx.beginPath(); ctx.moveTo(30, 230); ctx.lineTo(470, 230); ctx.lineTo(450, 300); ctx.lineTo(60, 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9c3a2c'; ctx.beginPath(); ctx.moveTo(60, 300); ctx.lineTo(450, 300); ctx.quadraticCurveTo(430, 390, 380, 392); ctx.lineTo(120, 392); ctx.quadraticCurveTo(70, 380, 60, 300); ctx.closePath(); ctx.fill();
    // rudder and propeller at the stern (left)
    ctx.fillStyle = '#7b2c22'; ctx.fillRect(96, 338, 12, 70); const pa = t * 4; ctx.fillStyle = '#c9a54a';
    [0, 1].forEach(j => { const yy = 372 + 20 * Math.cos(pa + j * Math.PI); ctx.beginPath(); ctx.ellipse(122, (372 + yy) / 2, 5, Math.abs(yy - 372) / 2 + 2, 0, 0, TAU); ctx.fill(); });
    circ(ctx, 122, 372, 5, '#8c7330');
    // zinc blocks (sacrificial anodes)
    [[150, 368], [250, 380], [350, 376], [98, 392]].forEach(([x, y]) => { ctx.fillStyle = ZINC; U.rr(ctx, x - 14, y - 7, 28, 14, 3); ctx.fill(); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 1.5; ctx.stroke(); dot(ctx, x - 7, y, '#6b7280', 2); dot(ctx, x + 7, y, '#6b7280', 2); });
    ctx.restore();
    // sea over the lower hull
    ctx.fillStyle = SEA; ripple(ctx, 20, 490, wl, 4, t * 1.6); ctx.lineTo(490, 512); ctx.lineTo(20, 512); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 10; i++) { const s = S1[i + 20], p = (t * 0.25 + s[0]) % 1; circ(ctx, 40 + 430 * s[1], 500 - 180 * p, 3, 'rgba(255,255,255,' + (0.6 - 0.5 * p).toFixed(2) + ')'); }
    lead(ctx, 250, 386 + b, 300, 446); lab(ctx, 'zinc block', 306, 452, 180, INK, 16, 'left');
    lead(ctx, 420, 260 + b, 438, 150); lab(ctx, 'steel hull', 440, 146, 170, INK, 16, 'right');
    lab(ctx, 'sea water', 120, 490, 200, '#ffffff', 16); };

  // R6: a galvanised pole in the rain, a magnified cross-section of its zinc coat, and a time line set by the slider
  const r6 = (ctx, v) => { const t = now();
    for (let i = 0; i < 26; i++) { const s = S2[i], x = 30 + 560 * s[0], y = 120 + ((s[1] * 340 + t * 120) % 340); line(ctx, x, y, x - 3, y + 12, 'rgba(90,150,220,.55)', 2); }
    ctx.fillStyle = '#7d6b52'; ctx.fillRect(20, 470, 160, 14); ctx.fillStyle = ZINC; ctx.fillRect(84, 170, 26, 300); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2; ctx.strokeRect(84, 170, 26, 300);
    ctx.fillStyle = '#d9dee6'; ctx.fillRect(110, 176, 54, 10); ctx.fillStyle = '#fff6c4'; ctx.beginPath(); ctx.ellipse(160, 192, 14, 6, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 14; i++) { const s = S1[i]; circ(ctx, 90 + 14 * s[0], 190 + 270 * s[1], 2.5, 'rgba(255,255,255,.55)'); }
    // magnifier lines to the cross-section
    ctx.setLineDash([5, 5]); line(ctx, 110, 300, 240, 250, SOFT, 1.5); line(ctx, 110, 330, 240, 440, SOFT, 1.5); ctx.setLineDash([]);
    ctx.fillStyle = '#6f7682'; ctx.fillRect(240, 330, 300, 110); ctx.fillStyle = ZINC; ctx.fillRect(240, 270, 300, 60);
    ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.strokeRect(240, 270, 300, 170); line(ctx, 240, 330, 540, 330, '#4a4f5c', 2);
    for (let i = 0; i < 14; i++) { const s = S2[i + 10]; circ(ctx, 250 + 280 * s[0], 282 + 38 * s[1], 2, '#98a2b0'); }
    lab(ctx, 'zinc', 300, 306, 110, INK, 17); lab(ctx, 'steel', 300, 392, 110, '#fff', 17);
    // drops landing on the zinc
    for (let i = 0; i < 6; i++) { const s = S1[i + 30], p = (t * 0.5 + s[0]) % 1; line(ctx, 260 + 260 * s[1], 220 + 46 * p, 258 + 260 * s[1], 232 + 46 * p, 'rgba(70,130,210,.7)', 2.5); }
    U.arrow(ctx, 556, 300, 556, 271, INK, 2); U.arrow(ctx, 556, 300, 556, 329, INK, 2); line(ctx, 546, 270, 566, 270, INK, 1.5); line(ctx, 546, 330, 566, 330, INK, 1.5); txt(ctx, '85 µm', 566, 306, INK, 18);
    txt(ctx, '− 1.7 µm', 246, 474, RED, 18); lab(ctx, 'each year', 336, 474, 180, RED, 16, 'left');
    // time line 0–100 years with a marker at the slider value
    const x0 = 660, x1 = 915, y = 330, X = n => x0 + (x1 - x0) * n / 100; line(ctx, x0, y, x1, y, SOFT, 3);
    [0, 20, 40, 60, 80, 100].forEach(n => { line(ctx, X(n), y - 7, X(n), y + 7, SOFT, 2); txt(ctx, String(n), X(n), y + 28, SOFT, 14, 'center'); });
    const mv = X(Math.max(0, Math.min(100, v))); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(mv, y - 4); ctx.lineTo(mv - 9, y - 22); ctx.lineTo(mv + 9, y - 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(x0, y - 3, mv - x0, 6); };

  // R7: an aluminium window frame and a ladder out in the rain
  const r7 = ctx => { const t = now();
    ctx.fillStyle = '#e9ddd0'; ctx.fillRect(30, 130, 440, 360);
    ctx.save(); ctx.beginPath(); ctx.rect(30, 130, 440, 360); ctx.clip();
    for (let r = 0; r < 12; r++) for (let c = -1; c < 8; c++) { ctx.strokeStyle = '#d4c2ad'; ctx.lineWidth = 1; ctx.strokeRect(30 + c * 56 + (r % 2) * 28, 130 + r * 30, 56, 30); } ctx.restore();
    ctx.fillStyle = '#cfd5dd'; ctx.fillRect(80, 170, 250, 230); ctx.strokeStyle = '#8f98a6'; ctx.lineWidth = 2; ctx.strokeRect(80, 170, 250, 230);
    [[94, 184], [212, 184]].forEach(([x, y]) => { ctx.fillStyle = '#bcd8ef'; ctx.fillRect(x, y, 104, 202); const sx = x + 20 + 50 * (0.5 + 0.5 * Math.sin(t * 0.4)); ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + 22, y); ctx.lineTo(sx - 8, y + 202); ctx.lineTo(sx - 30, y + 202); ctx.closePath(); ctx.save(); ctx.beginPath(); ctx.rect(x, y, 104, 202); ctx.clip();
      ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + 22, y); ctx.lineTo(sx - 8, y + 202); ctx.lineTo(sx - 30, y + 202); ctx.closePath(); ctx.fill(); ctx.restore(); });
    ctx.fillStyle = '#b6bec9'; ctx.fillRect(70, 400, 270, 12);
    // ladder
    ctx.strokeStyle = '#c3cad4'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(370, 490); ctx.lineTo(400, 150); ctx.moveTo(440, 490); ctx.lineTo(466, 150); ctx.stroke();
    for (let k = 0; k < 7; k++) { const f = (k + 0.5) / 7; line(ctx, 370 + 30 * f, 490 - 340 * f, 440 + 26 * f, 490 - 340 * f, '#aab2be', 5); }
    for (let i = 0; i < 30; i++) { const s = S1[i], x = 40 + 440 * s[0], y = 120 + ((s[1] * 370 + t * 130) % 370); line(ctx, x, y, x - 4, y + 13, 'rgba(70,120,200,.5)', 2); }
    lead(ctx, 205, 176, 205, 140); lab(ctx, 'aluminium frame', 205, 132, 300, INK, 16); };

  // R8: two beakers with iron nails: tap water, and sea water with salt crystals slowly dissolving
  const beaker = (ctx, x, y, w, h) => { ctx.strokeStyle = GLASS; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 6, y); ctx.stroke(); };
  const r8 = ctx => { const t = now();
    [[60, 'tap water'], [290, 'sea water']].forEach(([x, key], j) => { ctx.fillStyle = j ? 'rgba(90,150,210,.45)' : WATER; ripple(ctx, x + 2, x + 158, 270, 2, t * 1.5 + j); ctx.lineTo(x + 158, 448); ctx.lineTo(x + 2, 448); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(x + 80, 330); ctx.rotate(0.28); nail(ctx, 0, -120, 110); ctx.restore(); beaker(ctx, x, 200, 160, 250); lab(ctx, key, x + 80, 486, 190, INK, 17); });
    // salt crystals at the bottom of the sea-water beaker, with dissolved particles wandering away from them
    [[318, 440], [342, 442], [420, 439], [436, 443]].forEach(([x, y], i) => { const s = 9 - 1.5 * (0.5 + 0.5 * Math.sin(t * 0.5 + i)); ctx.fillStyle = '#f4f6fa'; ctx.fillRect(x - s / 2, y - s, s, s); ctx.strokeStyle = '#a8b0be'; ctx.lineWidth = 1; ctx.strokeRect(x - s / 2, y - s, s, s); });
    for (let i = 0; i < 26; i++) { const s = S2[i], x = 300 + 140 * (0.5 + 0.5 * Math.sin(TAU * s[0] + t * (0.3 + 0.3 * s[1]))), y = 285 + 150 * (0.5 + 0.5 * Math.sin(TAU * s[1] + t * (0.25 + 0.2 * s[0])));
      circ(ctx, x, y, 2.8, 'rgba(245,247,252,.9)', 'rgba(140,150,170,.8)', 1); }
    lab(ctx, 'salt', 470, 432, 60, SOFT, 15, 'left'); };

  /* ================= H127 · Corrosion and its prevention ================= */
  G('c-kin')('H127', 'hsrust', '🔩', 'Rust Guard', 'Corrosion: Redox, Reactivity & Protection',
    '<b>Corrosion</b> is a <b>redox reaction</b>: a reactive metal <b>loses electrons</b> (it is oxidised) to oxygen, and water carries the ions between the places where this happens. Iron rusts only when it has <b>both oxygen and water</b>: Fe → Fe²⁺ + 2e⁻, while O₂ + 2H₂O + 4e⁻ → 4OH⁻, and the products end up as rust, hydrated iron(III) oxide (written Fe₂O₃ in calculations, 4Fe + 3O₂ → 2Fe₂O₃). Salt water speeds rusting because its <b>dissolved ions make the water conduct</b>. The higher a metal sits in the <b>reactivity series</b>, the more easily it gives up electrons and corrodes. We protect metals with <b>coatings</b> (paint, oil, plastic, or zinc in galvanising), with <b>sacrificial metals</b> such as zinc blocks that are more reactive than iron and corrode instead of it, and with <b>alloys</b> such as stainless steel. Aluminium protects itself: a <b>thin, tight oxide layer</b> seals its surface.',
    'Fe → Fe²⁺ + 2e⁻      O₂ + 2H₂O + 4e⁻ → 4OH⁻      4Fe + 3O₂ → 2Fe₂O₃      moles = mass ÷ M      % gain = gain ÷ start mass × 100      coat life = thickness ÷ loss per year',
    'Rust needs oxygen and water together. A metal higher in the reactivity series gives up its electrons first. For masses, change grams to moles (Fe = 56, O = 16 g/mol), use the ratio from the equation, then change back to grams.',
    'Walk around your area and look for galvanised (zinc-coated) poles, fences and roof sheets: the dull grey, sometimes spangled surface is zinc. Compare an old painted iron gate with a stainless-steel sink and an aluminium window frame: where do you see rust, and where not?',
    [ chp('Three nails', 'Three clean iron nails are left for a week. Tube <b>1</b>: dry air, with a drying agent at the bottom. Tube <b>2</b>: boiled water (no dissolved air) under a layer of oil. Tube <b>3</b>: ordinary water, open to the air. Which nail rusts?',
        ['Tube 1: dry air, no water', 'Tube 2: water, but no air', 'Tube 3: air and water', 'All three rust at the same speed'], 3,
        'Rusting needs both oxygen and water. In tube 1 the drying agent removes the water; in tube 2 boiling drives out the dissolved air and the oil stops more from getting in. Only the nail in tube 3 has both, so only it rusts.', r1),
      chp('Who corrodes first?', 'Clean strips of <b>zinc</b>, <b>iron</b>, <b>copper</b> and <b>gold</b> stand side by side in damp air. Using the reactivity series, which metal gives up its electrons to oxygen most easily, so it corrodes first?',
        ['Copper (Cu)', 'Zinc (Zn)', 'Gold (Au)', 'Iron (Fe)'], 2,
        'The reactivity series runs Zn > Fe > Cu > Au, so zinc is oxidised most easily: Zn → Zn²⁺ + 2e⁻. Gold is so unreactive that gold objects stay shiny for thousands of years.', r2),
      pic('Mass of rust', '<b>112 g</b> of iron rusts completely: 4Fe + 3O₂ → 2Fe₂O₃. With Fe = 56 and O = 16 g/mol, set the mass of rust (Fe₂O₃) that forms.', 160, [0, 300, 2, 'mass of rust (g)'],
        '112 ÷ 56 = 2 mol of Fe. The equation gives 2 mol Fe₂O₃ for every 4 mol Fe, so 2 mol Fe gives 1 mol Fe₂O₃. M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160 g/mol, so 1 × 160 = 160 g of rust.', r3),
      pic('Heavier when rusty', 'A <b>56 g</b> iron bar rusts completely to Fe₂O₃ (Fe = 56, O = 16 g/mol). By what percentage has its mass grown? Give it to the nearest whole percent.', 43, [0, 100, 1, 'mass gain (%)'],
        '56 ÷ 56 = 1 mol of Fe, which makes 0.5 mol of Fe₂O₃ = 0.5 × 160 = 80 g. The bar gained 80 − 56 = 24 g of oxygen, and 24 ÷ 56 × 100 ≈ 42.9 %, so about 43 %. Rusting adds mass because oxygen joins the iron.', r4),
      chp('Zinc on the hull', 'A steel ship has blocks of <b>zinc</b> bolted to its hull below the waterline. Every few years the zinc blocks are worn away and replaced, while the steel stays sound. Why does this work?',
        ['Zinc is harder, so it shields the steel from waves', 'Zinc takes the salt out of the water', 'Zinc spreads over the hull like paint', 'Zinc is more reactive, so it corrodes first'], 4,
        'Zinc is above iron in the reactivity series, so it loses electrons more easily: Zn → Zn²⁺ + 2e⁻. Those electrons flow into the steel, so the iron is not oxidised. The zinc is sacrificed instead, which is called sacrificial protection.', r5),
      pic('Galvanised pole', 'A galvanised steel pole has a zinc coat <b>85 µm</b> thick. Out in the weather the zinc wears away by about <b>1.7 µm</b> each year. Set how many years the coat lasts before the steel is exposed.', 50, [0, 100, 1, 'coating life (years)'],
        'Life = thickness ÷ loss per year = 85 ÷ 1.7 = 50 years. Even where the coat is scratched, the zinc around the scratch keeps protecting the steel, because zinc is more reactive than iron.', r6),
      chp('Aluminium frames', 'Aluminium is <b>higher</b> than iron in the reactivity series, yet aluminium window frames and ladders stay bright for decades in the rain. Why does aluminium stop corroding?',
        ['A thin, tight oxide layer seals it', 'It is less reactive than iron', 'Its rust flakes off and leaves fresh, clean metal', 'It does not react with oxygen'], 1,
        'Aluminium reacts with oxygen at once, but the Al₂O₃ it forms is a thin, tight layer that sticks to the metal and seals it from more air and water. Rust on iron is flaky and porous, so it falls away and the iron underneath keeps rusting.', r7),
      chp('Sea water', 'A nail in <b>sea water</b> rusts much faster than the same nail in tap water. Why does dissolved salt speed up rusting?',
        ['Salt water holds far more dissolved oxygen', 'Its ions conduct, so redox runs faster', 'Salt reacts directly with the iron to make rust', 'Salt makes the water colder, denser and heavier'], 2,
        'Rusting is a redox process in which electrons move through the iron and ions move through the water. Dissolved Na⁺ and Cl⁻ ions make the water a much better conductor, so the redox reaction runs faster. That is why ships, piers and cars near the sea need extra protection.', r8) ]);
})();

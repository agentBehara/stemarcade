/* ================= HIGH SCHOOL · Physics · Boiling and evaporation (syllabus topic H126) =================
   Why a liquid boils where it does (the pull between its molecules, and the pressure above it), the latent heat
   needed to boil water away (Q = mL, t = Q ÷ P), the pressure cooker and cooking at altitude, and evaporative cooling:
   sweat, clay pots and drying clothes. Eight rounds (three sliders, five four-way choices), in the Fluids & Heat section.
   Melting and its latent heat are in games-hsheat.js; this game is only about liquid → vapour.
   Motion rules: molecules jiggle on fixed seeded positions, bubbles rise and vapour dots leave the surface on fixed
   loops of the shared clock; escaping dots are drawn the same colour and speed as the rest (so no picture acts out the
   clay-pot answer); slider-driven parts only draw the student's own value (water left in the pan, clock hand, heat
   arrows). Nothing stops, lines up or changes colour at the correct value. Every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Fluids & Heat · Boiling & Evaporation';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const WATER = '#8cc4ee', WATER2 = '#5f9fd6', MOL = '#2f6fb3', VAP = 'rgba(70,110,170,', STEEL = '#b4bccb', DARK = '#4d5568', CLAY = '#c0683a', CLAY2 = '#9c4f28';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 720, y = 236, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 32, col, 20));
  // fixed seeded numbers (never Math.random in a draw)
  const SEED = (() => { let s = 20261; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:400 }, () => [r(), r(), r(), r()]); })();

  /* ---- shared pieces ---- */
  // n molecules jiggling inside a box (x, y, w, h); amp sets how far they wander
  const mols = (ctx, x, y, w, h, n, off = 0, col = MOL, R = 4, amp = 3) => { const t = now();
    for (let k = 0; k < n; k++) { const s = SEED[(k + off) % 400], px = x + R + s[0] * (w - 2 * R) + amp * Math.sin(t * (2 + 2 * s[2]) + s[3] * 6), py = y + R + s[1] * (h - 2 * R) + amp * Math.cos(t * (1.7 + 2 * s[3]) + s[2] * 6);
      circ(ctx, cl(px, x + R, x + w - R), cl(py, y + R, y + h - R), R, col); } };
  // vapour dots leaving a surface at y = ys between x and x + w, rising by `rise` px on a slow loop (same look for all)
  const vapour = (ctx, x, w, ys, n, rise, off = 0, rate = 0.22, R = 3.5) => { const t = now();
    for (let k = 0; k < n; k++) { const s = SEED[(k + off + 200) % 400], u = fr(t * rate * (0.8 + 0.4 * s[2]) + s[1]);
      const px = x + s[0] * w + 10 * Math.sin(u * 5 + s[3] * 6), py = ys - 4 - u * rise, a = Math.min(1, u * 6) * (1 - u);
      circ(ctx, px, py, R, VAP + (0.85 * a).toFixed(2) + ')'); } };
  // boiling bubbles rising from the bottom (yb) to the surface (ys)
  const bubbles = (ctx, x, w, yb, ys, n, off = 0, rate = 0.45) => { const t = now(); if (yb - ys < 12) return;
    for (let k = 0; k < n; k++) { const s = SEED[(k + off + 100) % 400], u = fr(t * rate * (0.8 + 0.5 * s[2]) + s[1]), r = 2 + 5 * u;
      circ(ctx, x + 8 + s[0] * (w - 16) + 3 * Math.sin(u * 7 + k), yb - 6 - u * (yb - ys - 10), r, 'rgba(255,255,255,.55)', 'rgba(255,255,255,.95)', 1.5); } };
  // curling steam wisps rising from (x, y)
  const steam = (ctx, x, y, h, n = 3, w = 26) => { const t = now();
    for (let k = 0; k < n; k++) { const u = fr(t * 0.3 + k / n), yy = y - u * h, xs = x + (k - (n - 1) / 2) * w;
      ctx.strokeStyle = 'rgba(150,165,190,' + (0.7 * Math.min(1, u * 4) * (1 - u)).toFixed(2) + ')'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
      for (let j = 0; j <= 12; j++) { const py = yy - j * 3; const px = xs + 6 * Math.sin(j * 0.6 + t * 1.8 + k); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.lineCap = 'butt'; } };
  // a row of gas flames under a pan, centred on cx
  const flames = (ctx, cx, y, n = 5, gap = 30) => { const t = now();
    for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * gap, h = 20 + 4 * Math.sin(t * 4 + i * 1.3);
      [['#3a7bd5', 9, h], ['#9fd3ff', 4, h * 0.55]].forEach(([c, wd, hh]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - wd, y); ctx.quadraticCurveTo(x - wd, y - hh * 0.6, x + 1.5 * Math.sin(t * 3 + i), y - hh); ctx.quadraticCurveTo(x + wd, y - hh * 0.6, x + wd, y); ctx.closePath(); ctx.fill(); }); } };
  const stove = (ctx, x0, x1, y) => { ctx.fillStyle = '#3f4456'; U.rr(ctx, x0, y, x1 - x0, 18, 6); ctx.fill(); ctx.fillStyle = '#2b2f3c'; ctx.fillRect(x0 + 20, y + 18, 12, 30); ctx.fillRect(x1 - 32, y + 18, 12, 30); };
  // a thermometer (scale lo–hi) showing t °C
  const therm = (ctx, x, top, bot, t, lo, hi) => { const f = cl((t - lo) / (hi - lo), 0, 1), y = bot - 12 - f * (bot - 12 - top - 8);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 7, top, 14, bot - top, 7); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = RED; ctx.fillRect(x - 3, y, 6, bot - y); circ(ctx, x, bot + 4, 11, RED, DARK, 2); };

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
  // R1: three thermometer columns from −200 °C to 120 °C, one per liquid, with a slowly turning model of each molecule above
  const model = (ctx, x, y, centre, cr, nH, a0) => { const a = a0 + now() * 0.5;
    for (let i = 0; i < nH; i++) { const b = a + (nH === 2 ? (i ? 1.82 : 0) : i * TAU / nH); const hx = x + 22 * Math.cos(b), hy = y + 22 * Math.sin(b) * 0.55; line(ctx, x, y, hx, hy, '#8a8fa8', 4); circ(ctx, hx, hy, 8, '#f4f6fb', '#8a8fa8', 2); }
    circ(ctx, x, y, cr, centre, '#3a3f50', 2); };
  const r1 = ctx => { const Y = T0 => 452 - (T0 + 200) * 0.9, ax = 78;
    line(ctx, ax, Y(-200), ax, Y(120), SOFT, 2); [-200, -100, 0, 100].forEach(c => { line(ctx, ax - 6, Y(c), ax, Y(c), SOFT, 2); txt(ctx, String(c).replace('-', '−'), ax - 10, Y(c) + 5, SOFT, 14, 'right'); });
    txt(ctx, '°C', ax, Y(120) - 8, SOFT, 15, 'center');
    ctx.setLineDash([5, 5]); line(ctx, ax, Y(0), 480, Y(0), '#c3c8d6', 1.5); ctx.setLineDash([]);
    [[160, -161, 'CH₄', '16', '#3a3f50', 4, 0.3], [280, -33, 'NH₃', '17', '#4f6fd0', 3, 1.1], [400, 100, 'H₂O', '18', '#d9473f', 2, 2.0]].forEach(([x, bp, f, M, c, nH, a0], i) => {
      ctx.fillStyle = '#fff'; U.rr(ctx, x - 13, Y(120) + 30, 26, Y(-200) - Y(120) - 30, 13); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = 'rgba(232,110,60,.85)'; ctx.fillRect(x - 6, Y(bp), 12, Y(-200) - Y(bp) - 2);
      line(ctx, x - 22, Y(bp), x + 22, Y(bp), ORG, 3); txt(ctx, (bp < 0 ? '−' : '') + Math.abs(bp) + ' °C', x + 26, Y(bp) + 5, ORG, 15);
      // a few molecules of the liquid jiggling in the bulb
      circ(ctx, x, Y(-200) + 12, 20, '#e7f2fc', DARK, 2); mols(ctx, x - 13, Y(-200), 26, 22, 4, i * 9, c, 3, 2);
      model(ctx, x, 134, c, nH === 4 ? 12 : 13, nH, a0);
      txt(ctx, f, x, 497, INK, 20, 'center'); txt(ctx, 'M = ' + M, x, 515, SOFT, 13, 'center'); }); };

  // R2: a pan of boiling water; the water level shows what is left after the energy set on the slider (1.5 kg at the start)
  const r2 = (ctx, v) => { const x0 = 150, x1 = 400, top = 250, bot = 420, m = Math.max(0, 1.5 - Math.max(0, v) / 2260), ys = bot - (m / 1.5) * 140;
    stove(ctx, 110, 440, 440); flames(ctx, 275, 440, 6, 34);
    ctx.fillStyle = WATER; ctx.fillRect(x0 + 5, ys, x1 - x0 - 10, bot - ys);
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = x0 + 5; x <= x1 - 5; x += 6) { const y = ys + 2 * Math.sin(x * 0.09 + now() * 3); x === x0 + 5 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    bubbles(ctx, x0 + 10, x1 - x0 - 60, bot, ys, 12, 0); vapour(ctx, x0 + 10, x1 - x0 - 20, ys, 14, 120, 0); steam(ctx, 275, ys - 20, 90, 3, 60);
    // pan walls and handle
    ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, bot + 3); ctx.lineTo(x1, bot + 3); ctx.lineTo(x1, top); ctx.stroke();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 40, top + 8, 112, 16, 8); ctx.fill();
    // thermometer clipped to the pan, bulb in the water
    therm(ctx, 372, 168, 396, 100, 0, 120); txt(ctx, '100 °C', 386, 162, RED, 16);
    data(ctx, ['m = 0.5 kg', 'L = 2260 kJ/kg', 'Q = mL']); };

  // R3: a 2 kW kettle with steam from the spout; the clock hand shows the time set on the slider (face 0–20 min)
  const r3 = (ctx, v) => { const t = now();
    ctx.fillStyle = '#3f4456'; U.rr(ctx, 100, 440, 240, 16, 6); ctx.fill();
    // body
    ctx.fillStyle = '#dfe4ee'; ctx.beginPath(); ctx.moveTo(118, 438); ctx.lineTo(322, 438); ctx.lineTo(292, 236); ctx.lineTo(148, 236); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 3; ctx.stroke();
    // spout and handle
    ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 3; ctx.fillStyle = '#dfe4ee'; ctx.beginPath(); ctx.moveTo(300, 290); ctx.lineTo(372, 232); ctx.lineTo(380, 244); ctx.lineTo(306, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#2f3445'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(146, 262); ctx.quadraticCurveTo(70, 270, 92, 360); ctx.lineTo(128, 400); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#2f3445'; ctx.beginPath(); ctx.ellipse(220, 236, 74, 9, 0, 0, TAU); ctx.fill(); U.rr(ctx, 205, 218, 30, 12, 5); ctx.fill();
    // water window with boiling bubbles
    const wx = 196, ww = 48, wt = 300, wb = 424; ctx.fillStyle = WATER; ctx.fillRect(wx, wt, ww, wb - wt); bubbles(ctx, wx, ww, wb, wt, 6, 30, 0.6); ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 2; ctx.strokeRect(wx, wt - 20, ww, wb - wt + 20);
    txt(ctx, '2 kW', 220, 275, DARK, 18, 'center'); steam(ctx, 384, 222, 90, 3, 22);
    // the clock
    const x = 545, y = 335, R = 100, a0 = -Math.PI / 2, a1 = a0 + cl(v, 0, 1200) / 1200 * TAU;
    circ(ctx, x, y, R, '#fff', DARK, 3);
    if (v > 0) { ctx.fillStyle = 'rgba(123,92,255,.2)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill(); }
    for (let k = 0; k < 20; k++) { const a = a0 + k / 20 * TAU, d = k % 5 ? 8 : 15; line(ctx, x + (R - d) * Math.cos(a), y + (R - d) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 5, 10, 15].forEach(k => { const a = a0 + k / 20 * TAU; txt(ctx, String(k), x + (R - 30) * Math.cos(a), y + (R - 30) * Math.sin(a) + 6, SOFT, 16, 'center'); });
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 5); circ(ctx, x, y, 6, VIO); txt(ctx, 'min', x, y + R + 26, SOFT, 16, 'center');
    // a seconds dot running round the rim, as on a real clock
    const sa = a0 + fr(t / 6) * TAU; circ(ctx, x + (R - 4) * Math.cos(sa), y + (R - 4) * Math.sin(sa), 3, '#b9aee0');
    data(ctx, ['m = 0.5 kg', 'L = 2260 kJ/kg', 'P = 2 kW']); };

  // R4: a pressure cooker cut open: food in the water, vapour crowded above it, weight rocking on the vent, gauge near 2 atm
  const r4 = ctx => { const t = now(), x0 = 110, x1 = 370, top = 262, bot = 430;
    stove(ctx, 80, 400, 448); flames(ctx, 240, 448, 6, 34);
    ctx.fillStyle = '#eef1f6'; ctx.fillRect(x0, top, x1 - x0, bot - top);
    const ys = 370; ctx.fillStyle = WATER; ctx.fillRect(x0 + 4, ys, x1 - x0 - 8, bot - ys);
    [[150, 405], [205, 398], [262, 408], [318, 400]].forEach(([fx, fy], i) => { ctx.fillStyle = '#e8c35a'; ctx.beginPath(); ctx.ellipse(fx, fy + 1.5 * Math.sin(t * 1.6 + i), 20, 13, 0.2 * i, 0, TAU); ctx.fill(); ctx.strokeStyle = '#b8923a'; ctx.lineWidth = 2; ctx.stroke(); });
    bubbles(ctx, x0 + 8, x1 - x0 - 16, bot, ys, 9, 60, 0.5);
    mols(ctx, x0 + 6, top + 8, x1 - x0 - 12, ys - top - 12, 34, 50, MOL, 3.5, 9);
    // body, lid and handle
    ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 6; ctx.strokeRect(x0, top, x1 - x0, bot - top);
    ctx.fillStyle = '#9aa3b6'; U.rr(ctx, x0 - 8, top - 14, x1 - x0 + 16, 16, 7); ctx.fill(); ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 16, top - 12, 96, 16, 8); ctx.fill(); U.rr(ctx, x1, top + 20, 44, 14, 7); ctx.fill();
    // vent and rocking weight
    ctx.fillStyle = '#6d7488'; ctx.fillRect(234, top - 30, 12, 18);
    ctx.save(); ctx.translate(240, top - 30); ctx.rotate(0.12 * Math.sin(t * 2.2)); ctx.fillStyle = '#3f4456'; U.rr(ctx, -15, -26, 30, 26, 8); ctx.fill(); ctx.fillStyle = '#6d7488'; ctx.fillRect(-4, -36, 8, 12); ctx.restore();
    steam(ctx, 262, top - 60, 50, 2, 18);
    // gauge on a stem
    const gx = 432, gy = 196, R = 52; line(ctx, 330, top - 14, 330, gy + 34, '#6d7488', 6); line(ctx, 330, gy + 34, gx - R + 4, gy + 34, '#6d7488', 6);
    circ(ctx, gx, gy, R, '#fff', DARK, 4); const ang = p => Math.PI * (0.75 + 1.5 * p / 3);
    for (let p = 0; p <= 3; p += 0.5) { const a = ang(p), d = p % 1 ? 7 : 13; line(ctx, gx + (R - d) * Math.cos(a), gy + (R - d) * Math.sin(a), gx + (R - 2) * Math.cos(a), gy + (R - 2) * Math.sin(a), DARK, 2); if (!(p % 1)) txt(ctx, String(p), gx + (R - 24) * Math.cos(a), gy + (R - 24) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const na = ang(2 + 0.04 * Math.sin(t * 1.3)); line(ctx, gx, gy, gx + (R - 12) * Math.cos(na), gy + (R - 12) * Math.sin(na), RED, 3); circ(ctx, gx, gy, 5, DARK); txt(ctx, 'atm', gx, gy + 30, SOFT, 13, 'center');
    txt(ctx, 'p ≈ 2 atm', 150, 494, VIO, 20); };

  // R5: a mountain with air that thins out with height; hikers' pot boiling at the top
  const ridge = x => x < 290 ? 500 - (x - 20) / 270 * 290 : x < 320 ? 210 : 210 + (x - 320) / 180 * 200;
  const AIR = SEED.map(s => [s[0], Math.pow(s[1], 0.55), s[2]]);   // more air near the bottom
  const r5 = ctx => { const t = now();
    const sky = ctx.createLinearGradient(0, 115, 0, 500); sky.addColorStop(0, '#e9f1fb'); sky.addColorStop(1, '#cfe2f5'); ctx.fillStyle = sky; ctx.fillRect(20, 115, 480, 390);
    // air molecules drifting sideways, denser near the bottom; none drawn inside the rock
    for (let k = 0; k < 150; k++) { const [a, b, c] = AIR[k], x = 20 + fr(a + t * 0.02 * (0.5 + c)) * 480, y = 120 + b * 380; if (y < ridge(x) - 4) circ(ctx, x, y, 3, 'rgba(90,110,150,.55)'); }
    ctx.fillStyle = '#8c7b6a'; ctx.beginPath(); ctx.moveTo(20, 505); for (let x = 20; x <= 500; x += 10) ctx.lineTo(x, ridge(x)); ctx.lineTo(500, 505); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f6f8fc'; ctx.beginPath(); ctx.moveTo(250, ridge(250)); ctx.lineTo(290, 210); ctx.lineTo(320, 210); ctx.lineTo(360, ridge(360)); ctx.lineTo(330, 252); ctx.lineTo(300, 236); ctx.lineTo(272, 256); ctx.closePath(); ctx.fill();
    // heights and pressures
    ctx.setLineDash([6, 5]); line(ctx, 30, 210, 270, 210, '#6d7488', 1.5); ctx.setLineDash([]);
    U.text(ctx, '3000 m', 34, 202, { size:16, color:INK, bg:'rgba(255,255,255,.8)' }); U.text(ctx, 'p ≈ 0.7 atm', 34, 230, { size:16, color:VIO, bg:'rgba(255,255,255,.8)' });
    txt(ctx, '0 m', 380, 470, '#fff', 16); txt(ctx, 'p = 1 atm', 380, 492, '#fff', 16);
    // the camp stove and pot on the summit
    const px = 305, pb = 202; flames(ctx, px, pb + 6, 3, 12); ctx.fillStyle = WATER; ctx.fillRect(px - 26, pb - 30, 52, 30);
    bubbles(ctx, px - 26, 52, pb, pb - 30, 5, 80, 0.6); ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px - 28, pb - 42); ctx.lineTo(px - 28, pb + 1); ctx.lineTo(px + 28, pb + 1); ctx.lineTo(px + 28, pb - 42); ctx.stroke();
    for (let k = 0; k < 7; k++) { const s = SEED[k + 30]; ctx.fillStyle = '#fffdf3'; ctx.beginPath(); ctx.ellipse(px - 20 + s[0] * 40, pb - 6 - s[1] * 12 + 1.5 * Math.sin(t * 2 + k), 4, 2, s[2] * 3, 0, TAU); ctx.fill(); }
    steam(ctx, px, pb - 46, 40, 2, 16); };

  // R6: a runner and a close-up of the skin; the number of heat arrows grows with the heat set on the slider
  const runner = (ctx, x, y) => { const t = now(), ph = t * 4, sw = 0.6 * Math.sin(ph), C = '#3d5a8a';
    const limb = (x0, y0, a1, a2, l1, l2, w) => { const kx = x0 + l1 * Math.sin(a1), ky = y0 + l1 * Math.cos(a1); line(ctx, x0, y0, kx, ky, C, w); line(ctx, kx, ky, kx + l2 * Math.sin(a2), ky + l2 * Math.cos(a2), C, w); };
    const hip = [x, y + 70 + 3 * Math.abs(Math.sin(ph))], sh = [x + 14, y + 6 + 3 * Math.abs(Math.sin(ph))];
    ctx.lineCap = 'round'; limb(hip[0], hip[1], sw, sw - 0.6, 52, 50, 12); limb(hip[0], hip[1], -sw, -sw - 0.6, 52, 50, 12);
    line(ctx, hip[0], hip[1], sh[0], sh[1], C, 16); limb(sh[0], sh[1] + 6, -sw * 0.9, -sw * 0.9 + 1.6, 34, 30, 10); limb(sh[0], sh[1] + 6, sw * 0.9, sw * 0.9 + 1.6, 34, 30, 10); ctx.lineCap = 'butt';
    circ(ctx, sh[0] + 8, sh[1] - 26, 18, '#e9b48a', '#a9744a', 2);
    for (let k = 0; k < 4; k++) { const u = fr(t * 0.5 + k / 4); ctx.fillStyle = 'rgba(95,160,226,' + (0.9 * (1 - u)).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(sh[0] - 14 - k * 4, sh[1] - 20 + u * 60 + k * 10, 3, 4.5, 0, 0, TAU); ctx.fill(); }
    vapour(ctx, x - 30, 80, sh[1] - 10, 8, 70, 150, 0.25, 3); };
  const r6 = (ctx, v) => { const t = now(); runner(ctx, 150, 220);
    const X0 = 300, X1 = 680, T0 = 214, ys = 392, sk = 418, B = 488;
    ctx.fillStyle = '#f7fafe'; U.rr(ctx, X0, T0, X1 - X0, B - T0, 16); ctx.fill();
    ctx.save(); U.rr(ctx, X0, T0, X1 - X0, B - T0, 16); ctx.clip();
    ctx.fillStyle = '#f2c3a8'; ctx.fillRect(X0, sk, X1 - X0, B - sk); for (let i = 0; i < 9; i++) { ctx.strokeStyle = '#d99d80'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(X0 + 24 + i * 44, sk + 30, 18, 10, 0, 0, TAU); ctx.stroke(); }
    ctx.fillStyle = WATER; ctx.fillRect(X0, ys, X1 - X0, sk - ys); mols(ctx, X0 + 4, ys, X1 - X0 - 8, sk - ys, 26, 120, MOL, 3.5, 2);
    vapour(ctx, X0 + 10, X1 - X0 - 20, ys, 16, 150, 170, 0.2);
    // heat arrows from the skin up into the sweat: one arrow for every 100 kJ set (rounded), climbing slowly
    const n = Math.round(cl(v, 0, 1000) / 100);
    for (let i = 0; i < n; i++) { const x = X0 + 20 + (i + 0.5) * (X1 - X0 - 40) / Math.max(n, 1), u = fr(t * 0.4 + i * 0.37); ctx.globalAlpha = 0.5 + 0.5 * Math.sin(Math.PI * u); arrow(ctx, x, sk + 22 - u * 20, x, sk - 34 - u * 20, ORG, 4); ctx.globalAlpha = 1; }
    ctx.restore(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, X0, T0, X1 - X0, B - T0, 16); ctx.stroke();
    ctx.setLineDash([5, 5]); line(ctx, 178, 268, X0, T0 + 10, '#b9aee0', 2); line(ctx, 178, 268, X0, B - 10, '#b9aee0', 2); ctx.setLineDash([]); circ(ctx, 178, 268, 10, null, '#b9aee0', 2);
    data(ctx, ['m = 0.2 kg', 'L ≈ 2400 kJ/kg', 'Q = mL']); };

  // R7: an unglazed clay pot sweating water on a hot day, with a magnified view of its wet surface
  const WET = SEED.slice(300, 318);
  const r7 = ctx => { const t = now(), cx = 210, cy = 350;
    U.text(ctx, '☀️', 60, 168, { size:44 });
    ctx.fillStyle = '#d8c39a'; ctx.beginPath(); ctx.ellipse(cx, 482, 120, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#b89a6a'; ctx.beginPath(); ctx.ellipse(cx, 470, 70, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = CLAY; ctx.beginPath(); ctx.ellipse(cx, cy, 118, 112, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = CLAY; U.rr(ctx, cx - 42, 214, 84, 40, 8); ctx.fill(); ctx.fillStyle = CLAY2; U.rr(ctx, cx - 54, 204, 108, 18, 9); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 118, 112, 0, 0, TAU); ctx.clip();
    WET.forEach(s => { ctx.fillStyle = 'rgba(110,50,20,.14)'; ctx.beginPath(); ctx.ellipse(cx - 100 + s[0] * 200, cy - 90 + s[1] * 190, 14 + s[2] * 20, 9 + s[3] * 12, s[2] * 3, 0, TAU); ctx.fill(); });
    ctx.restore();
    // small drops creeping down the outside
    for (let k = 0; k < 8; k++) { const s = SEED[k + 330], a = -2.4 + s[0] * 1.9, u = fr(t * 0.08 + s[1]), x = cx + 116 * Math.cos(a) * (0.95 - 0.1 * u), y = cy + 110 * Math.sin(a) + u * 60;
      ctx.fillStyle = 'rgba(215,236,255,.85)'; ctx.beginPath(); ctx.ellipse(x, y, 3.5, 5, 0, 0, TAU); ctx.fill(); }
    vapour(ctx, cx - 100, 200, cy - 40, 12, 120, 230, 0.18);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, 96, 3.6, 4.4); ctx.stroke();
    // magnifier: the wet surface and the air above it, every molecule drawn alike
    const mx = 410, my = 230, R = 72; line(ctx, cx + 100, cy - 60, mx - R * 0.7, my + R * 0.7, '#9aa0b5', 2);
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R, 0, TAU); ctx.clip(); ctx.fillStyle = '#f7fafe'; ctx.fillRect(mx - R, my - R, 2 * R, 2 * R);
    ctx.fillStyle = CLAY; ctx.fillRect(mx - R, my + 34, 2 * R, R); ctx.fillStyle = WATER; ctx.fillRect(mx - R, my + 4, 2 * R, 30);
    mols(ctx, mx - R, my + 4, 2 * R, 30, 14, 260, MOL, 4, 2.5); vapour(ctx, mx - R + 10, 2 * R - 20, my + 4, 6, 70, 260, 0.2, 4);
    ctx.restore(); circ(ctx, mx, my, R, null, '#6d7488', 5); line(ctx, mx + R * 0.72, my + R * 0.72, mx + R * 0.72 + 20, my + R * 0.72 + 20, '#6d7488', 9); };

  // R8: a towel and a shirt on a washing line, swaying gently and dripping; neutral sky
  const r8 = ctx => { const t = now();
    ctx.fillStyle = '#eaf2fb'; ctx.fillRect(20, 115, 480, 360); ctx.fillStyle = '#9cc58a'; ctx.fillRect(20, 465, 480, 40);
    [[0.1, 150, 60], [0.55, 190, 46]].forEach(([o, y, r]) => { const x = 40 + fr(o + t * 0.01) * 460; ctx.fillStyle = 'rgba(255,255,255,.9)'; [[0, 0, r], [r * 0.8, 6, r * 0.7], [-r * 0.8, 8, r * 0.6]].forEach(([dx, dy, rr]) => { ctx.beginPath(); ctx.ellipse(x + dx, y + dy, rr, rr * 0.45, 0, 0, TAU); ctx.fill(); }); });
    ctx.fillStyle = '#7d5a3a'; ctx.fillRect(52, 200, 10, 268); ctx.fillRect(458, 200, 10, 268);
    const rope = x => 212 + 40 * Math.sin(Math.PI * (x - 57) / 406); ctx.strokeStyle = '#6d7488'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 57; x <= 463; x += 8) x === 57 ? ctx.moveTo(x, rope(x)) : ctx.lineTo(x, rope(x)); ctx.stroke();
    // towel
    const sw = 6 * Math.sin(t * 1.1), sw2 = 6 * Math.sin(t * 1.1 + 0.8);
    ctx.fillStyle = '#5fa8e0'; ctx.beginPath(); ctx.moveTo(120, rope(120)); ctx.lineTo(250, rope(250)); ctx.lineTo(250 + sw, 400); ctx.lineTo(120 + sw, 392); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3f86c4'; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) line(ctx, 120 + sw * 0.8, 360 + k * 10, 250 + sw * 0.8, 368 + k * 10, '#3f86c4', 3);
    // shirt
    const sx = 360, sy = rope(360); ctx.fillStyle = '#f2a65a'; ctx.beginPath(); ctx.moveTo(sx - 50, sy); ctx.lineTo(sx + 50, sy); ctx.lineTo(sx + 78, sy + 40); ctx.lineTo(sx + 56, sy + 52); ctx.lineTo(sx + 44 + sw2, sy + 140); ctx.lineTo(sx - 44 + sw2, sy + 140); ctx.lineTo(sx - 56, sy + 52); ctx.lineTo(sx - 78, sy + 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#eaf2fb'; ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI); ctx.fill();
    [[130, 'a'], [240, 'b'], [325, 'c'], [395, 'd']].forEach(([x]) => { ctx.fillStyle = '#c98a4b'; ctx.fillRect(x - 3, rope(x) - 10, 6, 18); });
    // drips falling to the grass and vapour leaving the cloth
    for (let k = 0; k < 6; k++) { const s = SEED[k + 360], u = fr(t * 0.45 + s[1]), x = k < 3 ? 130 + s[0] * 110 + sw : 320 + s[0] * 80 + sw2, y0 = k < 3 ? 398 : sy + 142;
      ctx.fillStyle = 'rgba(80,140,210,' + (0.9 * (1 - u * 0.6)).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(x, y0 + u * (466 - y0), 3, 4.5, 0, 0, TAU); ctx.fill(); }
    vapour(ctx, 125, 120, 300, 8, 110, 300, 0.2); vapour(ctx, 315, 90, 330, 6, 110, 320, 0.2); };

  /* ================= H126 · Boiling and evaporation ================= */
  G('fluid')('H126', 'hsboil', '💧', 'Boil & Evaporate', 'Boiling Point, Latent Heat & Evaporative Cooling',
    'A liquid <b>boils</b> when molecules all through it get enough energy to break away from their neighbours, which happens when its vapour pressure reaches the <b>pressure outside</b>. So its boiling point depends on how strongly its molecules <b>attract</b> each other (in water, <b>hydrogen bonds</b>) and on the outside pressure. Turning liquid into vapour needs <b>latent heat</b>, Q = mL, while the temperature stays the same. <b>Evaporation</b> happens at the surface at any temperature, and the escaping molecules carry latent heat away, so the liquid left behind <b>cools</b>. That is why water boils near 120 °C in a pressure cooker at about 2 atm but only near 90 °C on a mountain at 0.7 atm, and why methane, with weak forces between its molecules, boils at −161 °C. In evaporation the fastest molecules escape, which is how sweat, clay pots and desert coolers cool things, and why warm, dry, windy days dry clothes fastest.',
    'Q = mL      t = Q ÷ P      L(water, 100 °C) = 2260 kJ/kg      boiling: vapour pressure = outside pressure',
    'Q = mL with m in kg and L in kJ/kg gives kJ; 1 kJ = 1000 J and 1 W = 1 J every second. For the choice rounds, think about what a molecule must do to break free, and what the air above the liquid pushes back with.',
    'Wet the back of one hand and leave the other dry, then blow gently on both. Which feels colder, and where does the heat go? Then hang two wet handkerchiefs, one in a breeze and one in a still corner, and see which dries first.',
    [ chp('High boiler', '<b>Methane</b> (CH₄) boils at <b>−161 °C</b>, <b>ammonia</b> (NH₃) at <b>−33 °C</b> and <b>water</b> (H₂O) at <b>100 °C</b>, yet their molecules have almost the same mass (16, 17 and 18). Why does water boil so much higher?',
        ['Hydrogen bonds hold its molecules together', 'Its molecules are a lot heavier than the others', 'Its O–H bonds are the hardest to break', 'Its molecules are the biggest'], 1,
        'Boiling pulls whole molecules away from each other; the bonds inside each molecule stay whole. Water molecules hold on to each other with strong hydrogen bonds, ammonia with weaker ones and methane with only weak forces, so the order is 100 °C, then −33 °C, then −161 °C. The masses 16, 17 and 18 are almost equal, so mass is not the reason.', r1),
      pic('Boil it away', 'A pan of water is already boiling at <b>100 °C</b>. How much energy must the stove supply to boil away <b>0.5 kg</b> of it? The latent heat of vaporisation of water is <b>L = 2260 kJ/kg</b>.', 1130, [0, 2000, 10, 'energy (kJ)'],
        'Q = mL = 0.5 × 2260 = 1130 kJ. The water stays at 100 °C the whole time: this energy pulls the molecules apart instead of making them move faster.', r2),
      pic('Kettle time', 'A <b>2 kW</b> kettle boils away <b>0.5 kg</b> of water at 100 °C, and L = <b>2260 kJ/kg</b>. If all its power goes into the water, how long does that take, in seconds?', 565, [0, 1200, 5, 'time (s)'],
        'Q = mL = 0.5 × 2260 = 1130 kJ = 1 130 000 J. t = Q ÷ P = 1 130 000 ÷ 2000 = 565 s, a little over 9 minutes. That is why a kettle switches itself off at the boil.', r3),
      chp('Pressure cooker', 'A pressure cooker traps its steam until the pressure inside is about <b>2 atm</b>, twice normal air pressure. Why does the food cook much faster?',
        ['Water boils near 80 °C, so it boils sooner', 'Still 100 °C, but the lid keeps the heat in', 'Water boils near 120 °C, so it is hotter', 'The high pressure pushes water into the food'], 3,
        'Water boils when its vapour pressure matches the pressure above it. At 2 atm that needs more energy, so the water boils near 120 °C instead of 100 °C, and food cooks much faster at the higher temperature. An open pan at 1 atm never gets above 100 °C, however high the flame.', r4),
      chp('Rice on a mountain', 'Hikers cook rice at <b>3000 m</b>, where the air pressure is only about <b>0.7 atm</b>. The water bubbles hard, yet the rice takes much longer to cook. Why?',
        ['It boils near 110 °C, and the rice dries out', 'It boils at only about 90 °C, so it is cooler', 'It still boils at 100 °C, but cold air slows it', 'Low pressure stops water soaking into rice'], 2,
        'With less pressure above it, water boils at a lower temperature: near 90 °C at 0.7 atm. Bubbling water cannot get hotter than its boiling point, and rice cooks more slowly at 90 °C than at 100 °C. Climbers use pressure cookers for this reason.', r5),
      pic('Sweat cooling', 'On a long run your body loses <b>0.2 kg</b> of sweat, and all of it evaporates from your skin. At skin temperature, sweat needs about <b>L = 2400 kJ/kg</b> to evaporate. How much heat does it carry away from your body?', 480, [0, 1000, 10, 'heat removed (kJ)'],
        'Q = mL = 0.2 × 2400 = 480 kJ, all taken from your skin. L is a little larger at skin temperature than at 100 °C. Sweat that drips off without evaporating hardly cools you at all.', r6),
      chp('Cool clay pot', 'Water in an unglazed <b>clay pot</b> stays cooler than the air on a hot day, and a <b>wet cloth</b> on your skin feels cold. In both, water evaporates from the surface. Why does that cool the water that is left?',
        ['Water is always colder than the air', 'The clay lets the cold from the ground seep in', 'Evaporating water gives out cold energy', 'Fastest molecules leave; the rest are slower'], 4,
        'Only molecules with much more energy than average can break free from the surface. When they leave, the average kinetic energy of the molecules left behind falls, so the water gets cooler. There is no such thing as cold energy: heat flows from the warm air into the cooler pot.', r7),
      chp('Drying day', 'You hang the same wet towel outside on four different days. On which kind of day does it dry fastest?',
        ['Cold, dry and still', 'Warm, humid and still', 'Warm, dry and windy', 'Cool, humid and windy'], 3,
        'Warmth gives more molecules enough energy to escape. Dry air has room for more water vapour, so fewer molecules come back. Wind carries the damp air away from the towel and brings fresh dry air. All three speed up evaporation.', r8) ]);
})();

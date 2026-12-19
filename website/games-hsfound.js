/* ================= HIGH SCHOOL · Real world · Civil & Water: foundations (syllabus topic H119) =================
   Layered soil in cross-section under a building column: a spread footing on its plain-concrete (PCC) bed, and piles
   that pass through soft clay to a firm layer.
   Eight rounds: bearing pressure q = P ÷ A, sizing a footing from the soil's safe bearing pressure, what the PCC bed is
   for, the PCC bed volume, pile end bearing Q = q × A, skin friction f × perimeter × length plus end bearing, why piles
   must reach the firm layer, and the number of piles from the safe load = ultimate load ÷ factor of safety.
   Motion rules: the load flowing down the column, the stress spreading out under a footing or pile tip, groundwater
   drifting through the clay and the concrete mixer follow fixed demo loops; slider-driven parts only draw the student's
   own value (pressure arrows, footing size, concrete cube, tip and total arrows, number of piles). Nothing settles,
   tilts, lines up or changes colour at the correct value. Placed in Real World → Roads, Tunnels & Buildings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Foundations';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const CONC = '#b9bcc6', CONC2 = '#9da1ad', PCC = '#8e939f', STEELC = '#b4532a', LOADC = '#d9822b', REAC = '#3d74b8', FRIC = '#6a4fc4';
  const FILL = '#c9a77c', CLAY = '#9fb0b8', FIRM = '#d8c08a', SOIL = '#c7ab82', WET = '#8d7a5e';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const rect = (ctx, x, y, w, h, fill, stroke, lw = 2) => { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // seeded texture points, cached once
  const SEED = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:260 }, () => [r(), r(), r()]); })();
  const speckle = (ctx, x0, y0, w, h, col, n, off = 0, R = 1.6) => { for (let i = 0; i < n; i++) { const p = SEED[(i + off) % SEED.length]; dot(ctx, x0 + p[0] * w, y0 + p[1] * h, col, R * (0.6 + p[2] * 0.8)); } };
  // a part label with a thin leader line; side 'r' puts the text right of (lx, ly), 'l' left of it; long labels wrap inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 96) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#6f748a', 1.5); dot(ctx, px, py, '#6f748a', 3);
    const s = T(key); ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const wide = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore(); const sz = wide > maxW ? Math.max(10, Math.floor(14 * maxW / wide)) : 14;
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#3f4456', sz, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 706, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));
  // load flowing down a column: dashes moving downward at a fixed, calm speed
  const loadFlow = (ctx, x, y0, y1) => { ctx.strokeStyle = 'rgba(217,130,43,.75)'; ctx.lineWidth = 3; ctx.setLineDash([7, 9]); ctx.lineDashOffset = -now() * 22;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const column = (ctx, x, y0, y1, w = 40) => { rect(ctx, x - w / 2, y0, w, y1 - y0, CONC, CONC2); loadFlow(ctx, x, y0 + 6, y1 - 4); arrow(ctx, x, y0 - 34, x, y0 - 2, LOADC, 5); };
  // stress spreading out under a loaded base (x0…x1 at depth y): arrows that travel down and fan out at about 2 : 1, fading with depth
  const spread = (ctx, x0, x1, y, yMax, n = 5) => { const xc = (x0 + x1) / 2, t = now(), D = yMax - y;
    ctx.setLineDash([5, 6]); line(ctx, x0, y, x0 - D / 2, yMax, 'rgba(70,80,110,.35)', 1.5); line(ctx, x1, y, x1 + D / 2, yMax, 'rgba(70,80,110,.35)', 1.5); ctx.setLineDash([]);
    for (let k = 0; k < n; k++) { const s = n > 1 ? k / (n - 1) * 2 - 1 : 0, xs = xc + s * (x1 - x0) / 2;
      for (let j = 0; j < 2; j++) { const p = fr(t / 3.2 + j * 0.5 + k * 0.13), dy = p * D * 0.92, dx = s * dy / 2 + (xs - xc) * 0, al = (1 - p) * 0.8;
        const ax = xs + dx, ay = y + 4 + dy, ux = s / 2, L = Math.hypot(ux, 1), lx = ux / L * 14, ly = 14 / L;
        ctx.save(); ctx.globalAlpha = al; arrow(ctx, ax - lx, ay - ly, ax, ay, '#5a6380', 2); ctx.restore(); } } };
  // groundwater drifting slowly through a layer
  const seep = (ctx, x0, x1, y0, y1, n = 14, off = 30) => { const t = now(); for (let i = 0; i < n; i++) { const p = SEED[(i + off) % SEED.length];
      const x = x0 + fr(p[0] + t * 0.035 * (0.6 + p[2])) * (x1 - x0), y = y0 + p[1] * (y1 - y0) + 2 * Math.sin(t * 0.9 + i); dot(ctx, x, y, 'rgba(60,120,200,.55)', 2.4); } };

  /* ---- spread-footing scene: ground at y 250, footing base at y 380 on a thin PCC bed ---- */
  const GY = 250, FB = 380;
  const footScene = (ctx, wPx) => { const xc = 330, x0 = xc - wPx / 2, x1 = xc + wPx / 2;
    rect(ctx, 30, GY, 640, 505 - GY, SOIL); speckle(ctx, 30, GY, 640, 505 - GY, 'rgba(110,80,45,.35)', 120, 0);
    // backfilled pit above the footing
    const px0 = Math.min(x0, xc - 40) - 30, px1 = Math.max(x1, xc + 40) + 30; ctx.fillStyle = '#d6bd97'; ctx.beginPath(); ctx.moveTo(px0 - 20, GY); ctx.lineTo(px1 + 20, GY); ctx.lineTo(px1, FB + 8); ctx.lineTo(px0, FB + 8); ctx.closePath(); ctx.fill();
    ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(110,80,45,.6)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
    line(ctx, 30, GY, 670, GY, '#6b5a3e', 3); for (let x = 40; x < 670; x += 26) line(ctx, x, GY, x - 8, GY + 8, '#8a7550', 1.5);
    seep(ctx, 40, 660, 450, 500, 12, 40);
    if (wPx > 2) { rect(ctx, x0 - 6, FB, wPx + 12, 8, PCC, '#6e7380', 1.5); rect(ctx, x0, FB - 30, wPx, 30, CONC, CONC2); for (let k = 1; k < 8; k++) dot(ctx, x0 + k * wPx / 8, FB - 7, STEELC, 2.4); }
    column(ctx, xc, 150, wPx > 2 ? FB - 30 : FB);
    if (wPx > 2) spread(ctx, x0, x1, FB + 8, 500);
    return { x0, x1 }; };
  // soil pushing up on the footing base: n arrows of length L (px)
  const reaction = (ctx, x0, x1, L, n = 6) => { if (L < 3) return; for (let k = 0; k < n; k++) { const x = x0 + (k + 0.5) * (x1 - x0) / n; arrow(ctx, x, FB + 9 + L, x, FB + 9, REAC, 3); } };
  // plan view of the footing square with the column in the middle
  const plan = (ctx, side, x = 810, y = 395) => { if (side > 2) { rect(ctx, x - side / 2, y - side / 2, side, side, CONC, CONC2); } rect(ctx, x - 9, y - 9, 18, 18, CONC2, '#6e7380', 1.5);
    txt(ctx, T('plan view'), x, 505, SOFT, 14, 'center'); };

  /* ---- pile scene: ground at y 215, fill, soft clay, then the firm layer from y 395 ---- */
  const PG = 215, FL = 395;
  const layers = (ctx, x0 = 30, x1 = 670) => { const w = x1 - x0;
    rect(ctx, x0, PG, w, 25, FILL); speckle(ctx, x0, PG, w, 25, 'rgba(110,80,45,.35)', 30, 0);
    rect(ctx, x0, PG + 25, w, FL - PG - 25, CLAY); speckle(ctx, x0, PG + 25, w, FL - PG - 25, 'rgba(70,90,100,.25)', 70, 50, 1.3);
    rect(ctx, x0, FL, w, 505 - FL, FIRM); for (let i = 0; i < 40; i++) { const p = SEED[(i + 120) % SEED.length]; ctx.fillStyle = 'rgba(140,110,60,.45)'; ctx.beginPath(); ctx.ellipse(x0 + p[0] * w, FL + 6 + p[1] * (505 - FL - 12), 4 + p[2] * 5, 3 + p[2] * 3, p[2] * 3, 0, TAU); ctx.fill(); }
    line(ctx, x0, FL, x1, FL, '#8a7244', 2); line(ctx, x0, PG, x1, PG, '#6b5a3e', 3);
    // water table: a dashed line with the usual triangle, groundwater drifting in the clay below it
    const wt = PG + 48; ctx.setLineDash([10, 6]); line(ctx, x0, wt, x1, wt, 'rgba(50,110,200,.7)', 2); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(50,110,200,.8)'; ctx.beginPath(); ctx.moveTo(x0 + 22, wt - 2); ctx.lineTo(x0 + 34, wt - 2); ctx.lineTo(x0 + 28, wt - 11); ctx.closePath(); ctx.fill();
    seep(ctx, x0 + 6, x1 - 6, wt + 8, FL - 8, 16, 60); };
  // a pile from its cap down to depth yTip, w px wide
  const pile = (ctx, x, yTop, yTip, w = 26) => { rect(ctx, x - w / 2, yTop, w, yTip - yTop, CONC, CONC2); ctx.fillStyle = CONC; ctx.beginPath(); ctx.moveTo(x - w / 2, yTip); ctx.lineTo(x + w / 2, yTip); ctx.lineTo(x, yTip + 8); ctx.closePath(); ctx.fill(); };
  const capCol = (ctx, x, cw, yCap) => { rect(ctx, x - cw / 2, yCap, cw, 22, CONC2, '#6e7380'); column(ctx, x, 150, yCap, 36); };
  // skin friction: short upward arrows crawling slowly up both sides of the shaft (a fixed demo of the shear along it)
  const friction = (ctx, x, y0, y1, w = 26) => { const t = now(), n = 6, H2 = (y1 - y0) / n;
    for (let k = 0; k < n; k++) { const y = y0 + (k + 1 - fr(t / 2.4)) * H2; if (y < y0 + 8 || y > y1) continue; [-1, 1].forEach(sd => arrow(ctx, x + sd * (w / 2 + 6), y + 9, x + sd * (w / 2 + 6), y - 9, FRIC, 2.5)); } };

  /* ---- choice boxes on the right: 20 px if it fits, else 17 px, else two lines at 17 px (smaller only if still too long) ---- */
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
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
    return r; };
  // slider round with a badge that shows up to 3 decimals (for 0.625 m³)
  const badge3 = (ctx, v, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, 700, 90, 220, 96, 18); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, (Math.round(v * 1000) / 1000).toLocaleString('en-US'), 810, 148, { align:'center', size:36, color:VIO }); U.text(ctx, window.TL ? TL(label) : label, 810, 174, { align:'center', size:14, color:SOFT }); };
  const pic3 = (t, m, ans, c, why, draw) => rd(t, m, ans, c, why, (ctx, v, r) => { draw(ctx, v); badge3(ctx, v, r.ctl.v.label); });

  /* ---- round pictures ---- */
  // R1: 600 kN on a 2 m × 2 m footing; the soil's push on the base grows with the pressure set
  const r1 = (ctx, v) => { const f = footScene(ctx, 120); reaction(ctx, f.x0, f.x1, cl(v, 0, 400) / 400 * 95);
    tag(ctx, 'column', 350, 200, 420, 190, 'r'); tag(ctx, 'footing', f.x1 - 6, FB - 18, 450, 330, 'r'); tag(ctx, 'soil', 45, 330, 70, 300, 'r');
    data(ctx, ['P = 600 kN', 'B × L = 2 m × 2 m']); plan(ctx, 2 * 50); };
  // R2: 800 kN on soil with a safe bearing of 200 kPa; the footing is drawn to the area set
  const r2 = (ctx, v) => { const a = Math.max(0, v), side = Math.sqrt(a), f = footScene(ctx, side * 58); if (a > 0.05) reaction(ctx, f.x0, f.x1, cl(800 / a, 0, 500) / 500 * 105, 5);
    tag(ctx, 'column', 350, 200, 420, 190, 'r'); tag(ctx, 'soil', 45, 330, 70, 300, 'r');
    data(ctx, ['P = 800 kN', T('safe bearing') + ' = 200 kPa']); plan(ctx, side * 44); };
  // R3: close-up of a footing on its PCC bed, steel near the bottom, damp soil below
  const r3 = ctx => { const gy = 160;
    rect(ctx, 20, gy, 480, 505 - gy, SOIL); speckle(ctx, 20, gy, 480, 505 - gy, 'rgba(110,80,45,.35)', 90, 10);
    rect(ctx, 20, 432, 480, 73, WET); speckle(ctx, 20, 432, 480, 73, 'rgba(60,45,30,.35)', 40, 140); seep(ctx, 26, 494, 444, 498, 14, 90);
    ctx.fillStyle = '#d6bd97'; ctx.beginPath(); ctx.moveTo(60, gy); ctx.lineTo(460, gy); ctx.lineTo(440, 404); ctx.lineTo(80, 404); ctx.closePath(); ctx.fill();
    line(ctx, 20, gy, 500, gy, '#6b5a3e', 3);
    rect(ctx, 90, 404, 340, 28, PCC, '#6e7380', 1.5); speckle(ctx, 92, 406, 336, 24, 'rgba(60,60,70,.35)', 30, 200, 1.2);
    rect(ctx, 115, 330, 290, 74, CONC, CONC2);
    // steel mesh near the bottom of the footing, on small cover blocks
    line(ctx, 128, 390, 392, 390, STEELC, 3); for (let k = 0; k < 11; k++) dot(ctx, 130 + k * 26, 385, STEELC, 3.5);
    [150, 260, 370].forEach(x => rect(ctx, x - 6, 393, 12, 11, '#7d828e'));
    rect(ctx, 230, 175, 60, 155, CONC, CONC2); [242, 278].forEach(x => line(ctx, x, 180, x, 388, STEELC, 3)); loadFlow(ctx, 260, 180, 326); arrow(ctx, 260, 120, 260, 172, LOADC, 5);
    tag(ctx, 'footing', 395, 345, 420, 300, 'r', 74); tag(ctx, 'steel bars', 130, 385, 105, 300, 'l', 74); tag(ctx, 'PCC bed', 100, 418, 85, 370, 'l', 62); tag(ctx, 'soil', 470, 470, 440, 455, 'l', 70); };
  // R4: a 2.5 m × 2.5 m × 0.1 m bed in oblique view; the cube beside it holds the volume set; the mixer turns
  const PJ = (x, z, y) => [70 + x * 80 + z * 36, 455 - z * 26 - y * 80];
  const quad = (ctx, pts, fill, stroke) => { ctx.beginPath(); pts.forEach((p, i) => { const q = PJ(...p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); } };
  const prism = (ctx, x0, x1, z0, z1, h, top, front, side) => { quad(ctx, [[x0, z0, 0], [x1, z0, 0], [x1, z0, h], [x0, z0, h]], front, '#5d6475'); quad(ctx, [[x1, z0, 0], [x1, z1, 0], [x1, z1, h], [x1, z0, h]], side, '#5d6475'); quad(ctx, [[x0, z0, h], [x1, z0, h], [x1, z1, h], [x0, z1, h]], top, '#5d6475'); };
  const r4 = (ctx, v) => { const t = now();
    quad(ctx, [[-0.5, -0.4, 0], [6.4, -0.4, 0], [6.4, 3.0, 0], [-0.5, 3.0, 0]], SOIL); speckle(ctx, 40, 360, 560, 110, 'rgba(110,80,45,.3)', 50, 20);
    prism(ctx, 0, 2.5, 0, 2.5, 0.1, '#a6aab4', PCC, '#7f8491');
    const s = Math.cbrt(Math.max(0, v)); if (s > 0.02) prism(ctx, 4.0, 4.0 + s, 0.3, 0.3 + s, s, '#c4c7cf', '#a9adb7', '#9095a1');
    // dimensions
    const a = PJ(0, 0, 0), b = PJ(2.5, 0, 0), c = PJ(2.5, 2.5, 0); line(ctx, a[0], a[1] + 16, b[0], b[1] + 16, SOFT, 1.5); txt(ctx, '2.5 m', (a[0] + b[0]) / 2, a[1] + 36, INK, 16, 'center');
    line(ctx, b[0] + 12, b[1] + 6, c[0] + 12, c[1] + 6, SOFT, 1.5); txt(ctx, '2.5 m', (b[0] + c[0]) / 2 + 22, (b[1] + c[1]) / 2 + 12, INK, 16, 'left');
    const d = PJ(0, 0, 0.05); line(ctx, d[0] - 4, d[1], d[0] - 30, d[1] - 30, SOFT, 1.5); txt(ctx, '0.1 m', d[0] - 32, d[1] - 36, INK, 16, 'center');
    // mixer drum turning, concrete running down the chute onto the bed
    const mx = 150, my = 196; rect(ctx, 60, 226, 190, 14, '#5d6475'); circ(ctx, 90, 246, 13, '#3f4456'); circ(ctx, 220, 246, 13, '#3f4456');
    ctx.save(); ctx.translate(mx, my); ctx.rotate(-0.25); ctx.fillStyle = '#e2a33c'; ctx.beginPath(); ctx.ellipse(0, 0, 66, 32, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8a5d18'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 66, 32, 0, 0, TAU); ctx.clip(); for (let k = 0; k < 5; k++) { const x = -90 + fr(k / 5 + t * 0.12) * 180; line(ctx, x, -36, x + 26, 36, '#b77a1e', 5); } ctx.restore();
    const c0 = [mx + 66, my - 8], c1 = PJ(1.4, 1.6, 0.12); c1[1] -= 14; line(ctx, c0[0], c0[1], c1[0], c1[1], '#7d828e', 7);
    for (let k = 0; k < 6; k++) { const p = fr(t * 0.6 + k / 6); dot(ctx, c0[0] + (c1[0] - c0[0]) * p, c0[1] + (c1[1] - c0[1]) * p - 4, '#8e939f', 4); }
    tag(ctx, 'PCC bed', PJ(2.1, 0.5, 0.1)[0], PJ(2.1, 0.5, 0.1)[1], 300, 500, 'r', 90);
    data(ctx, ['L = 2.5 m', 'B = 2.5 m', 't = 0.1 m']); };
  // R5: a pile through soft clay with its tip in the firm layer; the arrow under the tip is the end bearing set
  const r5 = (ctx, v) => { layers(ctx); const x = 330, tip = 420; pile(ctx, x, 205, tip); capCol(ctx, x, 80, 190); spread(ctx, x - 13, x + 13, tip + 8, 500, 3);
    const L = cl(v, 0, 1500) / 1500 * 76; if (L > 3) [-7, 7].forEach(dx => arrow(ctx, x + dx, tip + 10 + L, x + dx, tip + 10, REAC, 3.5));
    tag(ctx, 'pile', x + 14, 300, 420, 290, 'r'); tag(ctx, 'soft clay', 180, 350, 160, 330, 'l', 110); tag(ctx, 'firm layer', 500, 450, 520, 440, 'r');
    data(ctx, ['q = 3000 kPa', 'A = 0.2 m²']); };
  // R6: skin friction crawling up the shaft, a fixed end-bearing arrow, and a total arrow beside the pile drawn to the value set
  const r6 = (ctx, v) => { layers(ctx); const x = 300, tip = 420; pile(ctx, x, 205, tip); capCol(ctx, x, 80, 190); friction(ctx, x, 240, tip);
    [-7, 7].forEach(dx => arrow(ctx, x + dx, tip + 10 + 30, x + dx, tip + 10, REAC, 3.5));
    const L = cl(v, 0, 2000) / 2000 * 250; if (L > 3) arrow(ctx, 470, 460, 470, 460 - L, VIO, 6); line(ctx, 456, 460, 484, 460, VIO, 2);
    tag(ctx, 'skin friction', x - 19, 300, 250, 300, 'l', 120); tag(ctx, 'end bearing', x - 10, tip + 30, 270, tip + 50, 'l', 150); tag(ctx, 'total', 476, 455, 500, 480, 'r', 90);
    data(ctx, ['f = 30 kPa', 'p = 1.5 m', 'L = 12 m', T('end bearing') + ' = 600 kN']); };
  // R7: a short pile that stops in soft clay and a long one that reaches the firm layer, same load on each
  const r7 = ctx => { layers(ctx, 20, 500); [[150, 320], [370, 420]].forEach(([x, tip]) => { pile(ctx, x, 205, tip, 24); capCol(ctx, x, 70, 190); });
    tag(ctx, 'soft clay', 260, 300, 230, 300, 'l', 80); tag(ctx, 'firm layer', 30, 440, 50, 470, 'r', 120); };
  // R8: a pile cap under a 2000 kN column, with as many piles as set; each pile's share of the load is drawn on it
  const r8 = (ctx, v) => { layers(ctx); const n = Math.round(cl(v, 0, 12)), x = 330, cw = 330, tip = 420;
    for (let i = 0; i < n; i++) { const px = x - cw / 2 + (i + 0.5) * cw / n; pile(ctx, px, 212, tip, 16); }
    capCol(ctx, x, cw, 190);
    if (n > 0) { const L = cl(2000 / n, 0, 1000) / 1000 * 60; for (let i = 0; i < n; i++) { const px = x - cw / 2 + (i + 0.5) * cw / n; arrow(ctx, px, 246, px, 246 + L, LOADC, 2.5); } }
    tag(ctx, 'pile cap', x + cw / 2 - 10, 200, 520, 180, 'r'); tag(ctx, 'firm layer', 500, 455, 520, 475, 'r');
    data(ctx, ['P = 2000 kN', 'Qu = 1250 kN', 'FS = 2.5']); };

  /* ================= H119 · Foundations ================= */
  G('w-civil')('H119', 'hsfound', '🏗️', 'Foundation Designer', 'Footings and Piles: q = P ÷ A, Q = q × A + f × p × L',
    'A foundation passes a building\'s load safely into the ground. A <b>spread footing</b> is a wide concrete pad under a column: the soil feels a <b>bearing pressure q = P ÷ A</b> (1 kN/m² = 1 kPa), which must not exceed the soil\'s <b>safe bearing pressure</b>, so the footing needs an area of at least P ÷ q(safe). Under the footing a thin <b>PCC bed</b> (plain cement concrete) gives a clean, level base and keeps the steel off the wet soil. Where the top soil is too soft, <b>piles</b> carry the load down to a <b>firm layer</b>: a pile carries load by <b>end bearing</b> at its tip (q × tip area) and by <b>skin friction</b> along its shaft (f × perimeter × length). Designers divide the ultimate load by a <b>factor of safety</b> to get each pile\'s safe load, then use enough piles to carry the column.',
    'q = P ÷ A      A ≥ P ÷ q(safe)      V = L × B × t      Q(end) = q × A(tip)      Q(skin) = f × perimeter × length      Q(safe) = Q(ult) ÷ FS      piles = P ÷ Q(safe)',
    '1 kPa = 1 kN/m², so kN ÷ m² gives kPa and kPa × m² gives kN. A square footing of area A has sides √A. Always round the number of piles up.',
    'Stand on soft sand in flat shoes, then on tiptoe: the same weight on a smaller area sinks in deeper. Push a pencil and a flat ruler into a tub of damp sand and feel which needs more force.',
    [ pic('Bearing pressure', 'A column brings a load of <b>600 kN</b> down onto a square footing <b>2 m × 2 m</b>. Set the pressure the footing puts on the soil, in kPa (1 kPa = 1 kN/m²).', 150, [0, 400, 10, 'pressure (kPa)'],
        'Area = 2 × 2 = 4 m², so q = P ÷ A = 600 ÷ 4 = 150 kN/m² = 150 kPa. Using the side 2 m instead of the area 4 m² would give 300 kPa, twice too much.', r1),
      pic('Size the footing', 'A column carries <b>800 kN</b>. The soil\'s safe bearing pressure is <b>200 kPa</b>. Set the smallest footing area that keeps the pressure within the safe value, in m².', 4, [0, 10, 0.5, 'area (m²)'],
        'A = P ÷ q = 800 ÷ 200 = 4 m². A square footing of 4 m² has sides √4 = 2 m, so it is 2 m × 2 m.', r2),
      chp('The PCC bed', 'Before the footing is cast, a thin bed of <b>plain cement concrete</b> (PCC), with no steel in it, is laid at the bottom of the pit. What is it for?', ['It doubles the strength of the soil below', 'Clean, level base; keeps steel off wet soil', 'It takes the place of steel in the footing', 'It waterproofs the footing for its whole life'], 2,
        'The PCC bed gives a clean, flat surface to set out and cast on, stops the wet concrete losing water and fines into the soil, and keeps the steel bars off the damp ground so they keep their concrete cover. It does not make the soil stronger or replace the steel.', r3),
      pic3('PCC bed volume', 'The PCC bed under a footing is <b>2.5 m × 2.5 m</b> and <b>0.1 m</b> thick. How much concrete is needed, in m³?', 0.625, [0, 2, 0.025, 'volume (m³)'],
        'V = L × B × t = 2.5 × 2.5 × 0.1 = 6.25 × 0.1 = 0.625 m³. A thickness of 100 mm is 0.1 m; using 100 by mistake gives 625 m³.', r4),
      pic('End bearing', 'A pile\'s tip rests in a firm layer that can carry <b>3000 kPa</b>. The tip area is <b>0.2 m²</b>. Set the load the tip can carry, in kN.', 600, [0, 1500, 10, 'end bearing (kN)'],
        'Q = q × A = 3000 × 0.2 = 600 kN, because kPa × m² = kN/m² × m² = kN.', r5),
      pic('Skin friction', 'Another pile gets <b>600 kN</b> from end bearing at its tip. Its shaft has a perimeter of <b>1.5 m</b>, and <b>12 m</b> of it is in clay that grips it with a skin friction of <b>30 kPa</b>. Set the pile\'s total ultimate capacity, in kN.', 1140, [0, 2000, 10, 'total capacity (kN)'],
        'Shaft area = 1.5 × 12 = 18 m², so skin friction = 30 × 18 = 540 kN. Total = 540 + 600 = 1140 kN.', r6),
      chp('Down to firm ground', 'The top 10 m of a site is <b>soft clay</b> with a <b>firm layer</b> below it. Why must the piles go right down into the firm layer?', ['The firm layer keeps the piles from rusting', 'In soft clay alone they would settle or tilt', 'Longer piles are heavier, so they hold more', 'Firm soil lets the pile cap be made thinner'], 2,
        'Soft clay cannot carry the building\'s load at the tip or grip the shaft strongly enough, so short piles would keep sinking, unevenly, and the building would crack or tilt. The load must reach soil or rock that can carry it.', r7),
      pic('How many piles?', 'A column carries <b>2000 kN</b>. Load tests show each pile fails at an ultimate load of <b>1250 kN</b>, and the designer uses a factor of safety of <b>2.5</b>. How many piles go under the column\'s pile cap?', 4, [0, 12, 1, 'piles'],
        'Safe load per pile = 1250 ÷ 2.5 = 500 kN. Number of piles = 2000 ÷ 500 = 4. If it does not divide exactly, round up.', r8) ]);
})();

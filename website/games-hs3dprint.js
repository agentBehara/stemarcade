/* ================= HIGH SCHOOL · Real world · The 3D printer (syllabus topic H135) =================
   A generic, unbranded desktop 3D printer: frame, two Z lead screws, a bed that steps down one layer at a time,
   a print head on its rail with a cooling fan, a heater block and nozzle, and a filament spool feeding a tube.
   Eight rounds (five sliders, three four-way choices): number of layers = height ÷ layer height, finer layers and
   print time, mass = density × volume, filament length = volume ÷ cross-section area, cost = mass × price per gram,
   print time = volume ÷ flow rate, why overhangs need supports, and why a part is weakest across its layers.
   Placed in Real World → Technology.
   Motion rules: the printer runs on a fixed loop of the shared clock (nozzle tracing a layer, bed stepping down, the
   part growing, spool and fan turning), the same in every round and for every slider value. Slider-driven parts only
   draw the student's own value (layer lines in the zoom block, scale needle, filament length, coin stack, clock hand).
   In the choice rounds both nozzles move at the same speed and both test bars are pulled the same way, so no motion
   acts out an answer. Nothing stops, lines up or changes colour at the correct value. Complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Making Things · The 3D Printer';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const FRAME = '#4d5568', DARK = '#3f4456', STEEL = '#b4bccb', BED = '#cfd4de', PLA = '#4f9ad8', PLA2 = '#3f86c4', HOT = 'rgba(240,138,60,.9)', SUPC = '#c3c8d4', GOLD = '#e2b33c';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 462, y = 236, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 32, col, 20));
  // a part label with a thin leader line; long labels (in any language) wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 110) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };

  /* ---- the printer, drawn in local units (about 440 × 340) then scaled by s and placed at (X, Y) ----
     It prints a small vase-shaped part on a fixed loop: one layer every LT seconds, the nozzle tracing the slice
     (left to right, then right to left), the bed dropping one layer each time. Returns canvas positions for labels. */
  const LT = 1.2, N = 16, LH = 7, TIP = 112, PX = 180;
  const wid = i => 124 - 46 * Math.sin(Math.PI * i / (N - 1));
  const printer = (ctx, X, Y, s = 1) => { const t = now(), step = Math.floor(t / LT), f = fr(t / LT), kk = 4 + (step + 5) % (N - 4);
    const bedY = TIP + (kk + 1) * LH, w = wid(kk), dir = kk % 2 ? -1 : 1, x0 = PX - w / 2, hx = dir > 0 ? x0 + w * f : x0 + w * (1 - f);
    ctx.save(); ctx.translate(X, Y); ctx.scale(s, s);
    // base, uprights and top bar
    ctx.fillStyle = DARK; U.rr(ctx, 0, 312, 362, 26, 6); ctx.fill();
    ctx.fillStyle = FRAME; ctx.fillRect(10, 18, 16, 296); ctx.fillRect(336, 18, 16, 296); U.rr(ctx, 4, 6, 354, 16, 5); ctx.fill();
    // two Z lead screws; the thread pattern shifts as the bed moves, so they seem to turn
    [62, 300].forEach(x => { ctx.fillStyle = STEEL; ctx.fillRect(x - 4, 22, 8, 290); for (let y = 26 + (bedY * 0.9) % 8; y < 308; y += 8) line(ctx, x - 4, y + 3, x + 4, y - 1, '#8a92a6', 1.5); });
    // bed on its two brackets
    ctx.fillStyle = '#7d8496'; ctx.fillRect(52, bedY + 2, 22, 14); ctx.fillRect(288, bedY + 2, 22, 14);
    ctx.fillStyle = BED; U.rr(ctx, 70, bedY, 222, 12, 3); ctx.fill(); ctx.strokeStyle = '#8a92a6'; ctx.lineWidth = 2; ctx.stroke();
    // finished layers of the part
    for (let i = 0; i < kk; i++) { const wi = wid(i); ctx.fillStyle = i % 2 ? PLA : PLA2; ctx.fillRect(PX - wi / 2, bedY - (i + 1) * LH, wi, LH); }
    // the layer being traced now; the freshest plastic behind the nozzle is still hot
    const y = bedY - (kk + 1) * LH, hl = Math.min(34, w * f); ctx.fillStyle = kk % 2 ? PLA : PLA2;
    if (dir > 0) ctx.fillRect(x0, y, hx - x0, LH); else ctx.fillRect(hx, y, x0 + w - hx, LH);
    ctx.fillStyle = HOT; if (dir > 0) ctx.fillRect(hx - hl, y, hl, LH); else ctx.fillRect(hx, y, hl, LH);
    // spool on its arm, slowly turning, and the feed tube to the head with filament moving inside
    const sx = 398, sy = 176, sa = -t * 0.7; line(ctx, 352, sy, sx, sy, FRAME, 6);
    circ(ctx, sx, sy, 36, '#e9ecf3', DARK, 3); circ(ctx, sx, sy, 28, PLA, null); circ(ctx, sx, sy, 11, '#e9ecf3', DARK, 2);
    for (let k = 0; k < 3; k++) { const a = sa + k * TAU / 3; line(ctx, sx + 11 * Math.cos(a), sy + 11 * Math.sin(a), sx + 27 * Math.cos(a), sy + 27 * Math.sin(a), PLA2, 3); }
    ctx.strokeStyle = 'rgba(200,205,215,.9)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(sx, sy - 36); ctx.quadraticCurveTo(sx - 6, 8, hx + 8, 46); ctx.stroke();
    ctx.strokeStyle = PLA2; ctx.lineWidth = 3; ctx.setLineDash([7, 6]); ctx.lineDashOffset = t * 14; ctx.beginPath(); ctx.moveTo(sx, sy - 36); ctx.quadraticCurveTo(sx - 6, 8, hx + 8, 46); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // X rail and the print head: carriage with fan, heater block, brass nozzle
    ctx.fillStyle = STEEL; ctx.fillRect(26, 58, 310, 9);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, hx - 25, 44, 50, 38, 6); ctx.fill();
    circ(ctx, hx, 63, 12, '#2f3445'); for (let k = 0; k < 3; k++) { const a = t * 3 + k * TAU / 3; line(ctx, hx, 63, hx + 10 * Math.cos(a), 63 + 10 * Math.sin(a), '#9aa1b2', 3); }
    ctx.fillStyle = '#d98a3a'; ctx.fillRect(hx - 11, 82, 22, 16); ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.moveTo(hx - 7, 98); ctx.lineTo(hx + 7, 98); ctx.lineTo(hx + 2, TIP); ctx.lineTo(hx - 2, TIP); ctx.closePath(); ctx.fill();
    ctx.restore();
    const P = (lx, ly) => [X + lx * s, Y + ly * s];
    return { tip:P(hx, TIP - 4), bed:P(PX + 100, bedY + 6), spool:P(sx, sy + 20), part:P(PX, bedY - kk * LH * 0.5) }; };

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
  const PXX = 34, PYY = 142, PS = 0.86;   // where the printer sits in the slider rounds
  // R1: the printer at work, and a zoomed 30 mm block cut into as many layers as the slider says
  const r1 = (ctx, v) => { const p = printer(ctx, PXX, PYY, PS);
    tag(ctx, 'filament', p.spool[0], p.spool[1], 462, 330, 'r', 120); tag(ctx, 'hot nozzle', p.tip[0], p.tip[1], 462, 130, 'r', 120); tag(ctx, 'print bed', p.bed[0], p.bed[1], 462, 420, 'r', 120);
    data(ctx, ['h = 30 mm', T('layer height') + ': 0.2 mm']);
    const bx = 812, by0 = 214, by1 = 484, bw = 64, n = Math.max(0, Math.floor(v + 1e-6));
    ctx.fillStyle = PLA; ctx.fillRect(bx, by0, bw, by1 - by0); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(bx, by0, bw, by1 - by0);
    for (let i = 1; i < n; i++) { const y = by1 - i * (by1 - by0) / n; line(ctx, bx, y, bx + bw, y, 'rgba(30,60,110,.55)', 1); }
    line(ctx, bx - 14, by0, bx - 14, by1, SOFT, 2); [0, 10, 20, 30].forEach(mm => { const y = by1 - mm * 9; line(ctx, bx - 20, y, bx - 14, y, SOFT, 2); txt(ctx, String(mm), bx - 24, y + 5, SOFT, 14, 'right'); });
    txt(ctx, 'mm', bx - 24, by0 - 8, SOFT, 14, 'right'); };
  // R3: a kitchen scale; its needle shows the mass set on the slider (0–40 g) with a gentle wobble
  const r3 = (ctx, v) => { printer(ctx, PXX, PYY, PS); data(ctx, ['V = 12 cm³', 'ρ = 1.25 g/cm³']);
    // body with the dial, the pan on top and the printed stand on the pan
    ctx.fillStyle = '#e9ecf3'; U.rr(ctx, 732, 318, 156, 166, 16); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke(); line(ctx, 810, 318, 810, 300, DARK, 6);
    ctx.fillStyle = STEEL; U.rr(ctx, 742, 290, 136, 12, 4); ctx.fill();
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? PLA : PLA2; ctx.fillRect(772 + i * 3, 284 - (i + 1) * 6, 60 - i * 6, 6); } ctx.fillStyle = PLA2; ctx.fillRect(818, 236, 10, 48);
    const cx = 810, cy = 402, R = 64, a0 = Math.PI * 0.75, span = Math.PI * 1.5, a = a0 + span * cl(v / 40, 0, 1) + 0.025 * Math.sin(now() * 2.2);
    circ(ctx, cx, cy, R, '#fff', DARK, 3);
    for (let g = 0; g <= 40; g += 5) { const b = a0 + span * g / 40, r0 = g % 10 ? R - 8 : R - 14; line(ctx, cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), cx + (R - 3) * Math.cos(b), cy + (R - 3) * Math.sin(b), DARK, 2);
      if (g % 10 === 0) txt(ctx, String(g), cx + (R - 27) * Math.cos(b), cy + (R - 27) * Math.sin(b) + 5, SOFT, 13, 'center'); }
    txt(ctx, 'g', cx, cy + 48, SOFT, 15, 'center'); line(ctx, cx, cy, cx + (R - 10) * Math.cos(a), cy + (R - 10) * Math.sin(a), RED, 3); circ(ctx, cx, cy, 5, RED); };
  // R4: a measuring tape along the bottom: the filament pulled off the spool reaches the length set on the slider
  const r4 = (ctx, v) => { const p = printer(ctx, PXX, PYY, PS); data(ctx, ['V = 12 cm³', 'A ≈ 0.024 cm²']);
    const x0 = 46, y = 484, px = 60, L = cl(v, 0, 10) * px; ctx.fillStyle = '#fff6d8'; U.rr(ctx, x0 - 8, y - 4, 10 * px + 16, 28, 5); ctx.fill(); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.stroke();
    for (let m = 0; m <= 10; m++) { line(ctx, x0 + m * px, y - 4, x0 + m * px, y + 6, DARK, 2); txt(ctx, String(m), x0 + m * px, y + 20, SOFT, 13, 'center'); }
    txt(ctx, 'm', x0 + 10 * px + 18, y + 20, SOFT, 14, 'left');
    if (L > 1) { line(ctx, x0, y - 10, x0 + L, y - 10, PLA2, 5); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.setLineDash([4, 10]); ctx.lineDashOffset = now() * 12; ctx.beginPath(); ctx.moveTo(x0, y - 10); ctx.lineTo(x0 + L, y - 10); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; circ(ctx, x0 + L, y - 10, 4, PLA2); }
    // the filament's round cross-section, magnified
    const cx = 810, cy = 300; circ(ctx, cx, cy, 62, PLA, DARK, 3); for (let k = 0; k < 5; k++) circ(ctx, cx - 30 + k * 15, cy - 20 + 12 * Math.sin(now() * 1.2 + k), 3, 'rgba(255,255,255,.45)');
    arrow(ctx, cx - 10, cy + 84, cx - 60, cy + 84, DARK, 2); arrow(ctx, cx + 10, cy + 84, cx + 60, cy + 84, DARK, 2); line(ctx, cx - 62, cy + 70, cx - 62, cy + 96, SOFT, 1.5); line(ctx, cx + 62, cy + 70, cx + 62, cy + 96, SOFT, 1.5);
    txt(ctx, '1.75 mm', cx, cy + 118, SOFT, 16, 'center'); return p; };
  // R5: a stack of plain coins, one coin for every 0.02 currency units set on the slider
  const r5 = (ctx, v) => { printer(ctx, PXX, PYY, PS); data(ctx, ['m = 15 g', '0.02 / g']);
    const n = Math.max(0, Math.floor(v / 0.02 + 1e-6)), cx = 800, yb = 478, bob = 0;
    ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.beginPath(); ctx.ellipse(cx, yb + 6, 40, 9, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < n; i++) { const y = yb - i * 5 + bob; ctx.fillStyle = '#c9971f'; ctx.beginPath(); ctx.ellipse(cx, y + 2, 32, 8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.ellipse(cx, y, 32, 8, 0, 0, TAU); ctx.fill(); }
    // a lone coin beside it shows what one coin is worth; it turns slowly on the spot
    const sq = Math.abs(Math.cos(now() * 1.3)), lx = 884, ly = 440; ctx.fillStyle = '#c9971f'; ctx.beginPath(); ctx.ellipse(lx, ly, Math.max(2, 16 * sq), 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.ellipse(lx, ly, Math.max(1.5, 13 * sq), 13, 0, 0, TAU); ctx.fill(); txt(ctx, '= 0.02', lx, ly + 36, SOFT, 15, 'center'); };
  // R6: melted plastic leaving the nozzle at a steady rate, and a clock face shading the minutes set on the slider
  const r6 = (ctx, v) => { printer(ctx, PXX, PYY, PS); data(ctx, ['8 mm³/s', 'V = 12 000 mm³']);
    const x = 810, y = 330, R = 82, a0 = -Math.PI / 2, a1 = a0 + cl(v, 0, 60) / 60 * TAU; circ(ctx, x, y, R, '#fff', DARK, 3);
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 60; k += 5) { const a = a0 + k / 60 * TAU; line(ctx, x + (R - (k % 15 ? 8 : 14)) * Math.cos(a), y + (R - (k % 15 ? 8 : 14)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 15, 30, 45].forEach(k => { const a = a0 + k / 60 * TAU; txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'min', x, y + R + 24, SOFT, 15, 'center');
    // close-up of the nozzle: a bead of plastic flowing out at a fixed pace (from the given 8 mm³/s, not from the slider)
    const nx = 560, ny = 410, t = now(); ctx.fillStyle = '#d98a3a'; ctx.fillRect(nx - 34, ny - 70, 68, 40); ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.moveTo(nx - 20, ny - 30); ctx.lineTo(nx + 20, ny - 30); ctx.lineTo(nx + 6, ny); ctx.lineTo(nx - 6, ny); ctx.closePath(); ctx.fill();
    ctx.fillStyle = PLA2; U.rr(ctx, nx - 110, ny + 4, 116, 18, 9); ctx.fill(); ctx.fillStyle = HOT; U.rr(ctx, nx - 28, ny + 4, 34, 18, 9); ctx.fill(); ctx.fillRect(nx - 5, ny - 2, 10, 10);
    for (let k = 0; k < 4; k++) { const u = fr(t * 0.5 + k / 4); circ(ctx, nx + 4 - u * 110, ny + 13, 3, 'rgba(255,255,255,' + (0.7 * (1 - u)).toFixed(2) + ')'); }
    line(ctx, nx - 140, ny + 23, nx + 60, ny + 23, '#8a92a6', 3); };

  // R2: the same stand printed twice, with 0.2 mm and 0.1 mm layers (magnified); both nozzles move at the same speed
  const r2 = ctx => { const t = now();
    [[135, 10, '0.2 mm'], [375, 5, '0.1 mm']].forEach(([cx, lh, lab], j) => { const top = 220, bot = 400, w = 130;
      ctx.fillStyle = BED; U.rr(ctx, cx - 95, bot, 190, 12, 3); ctx.fill(); ctx.strokeStyle = '#8a92a6'; ctx.lineWidth = 2; ctx.stroke();
      for (let y = bot, i = 0; y > top + 0.5; y -= lh, i++) { ctx.fillStyle = i % 2 ? PLA : PLA2; ctx.fillRect(cx - w / 2, y - lh, w, lh); }
      for (let y = bot - lh; y > top + 0.5; y -= lh) line(ctx, cx - w / 2, y, cx + w / 2, y, 'rgba(20,50,100,.45)', 1);
      const f = 0.5 - 0.5 * Math.cos(TAU * t / 3), hx = cx - w / 2 + w * f;
      ctx.fillStyle = STEEL; ctx.fillRect(cx - 100, 150, 200, 8); ctx.fillStyle = '#5d6475'; U.rr(ctx, hx - 20, 140, 40, 30, 6); ctx.fill();
      ctx.fillStyle = '#d98a3a'; ctx.fillRect(hx - 9, 170, 18, 14); ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.moveTo(hx - 6, 184); ctx.lineTo(hx + 6, 184); ctx.lineTo(hx + 2, 196); ctx.lineTo(hx - 2, 196); ctx.closePath(); ctx.fill();
      ctx.setLineDash([4, 5]); line(ctx, hx, 198, hx, top, '#b07a3a', 1.5); ctx.setLineDash([]);
      txt(ctx, lab, cx, 448, VIO, 20, 'center'); }); };
  // R7: a shelf bracket with wide arms over empty space; light supports fill the gap under the arms
  const r7 = ctx => { const t = now(), cx = 250, bot = 420, top = 212, armY = 246, colW = 56, armW = 300;
    ctx.fillStyle = BED; U.rr(ctx, cx - 190, bot, 380, 14, 3); ctx.fill(); ctx.strokeStyle = '#8a92a6'; ctx.lineWidth = 2; ctx.stroke();
    // supports: thin zig-zag walls under each arm
    [[cx - armW / 2 + 8, cx - colW / 2 - 6], [cx + colW / 2 + 6, cx + armW / 2 - 8]].forEach(([a, b]) => { ctx.fillStyle = 'rgba(195,200,212,.35)'; ctx.fillRect(a, armY, b - a, bot - armY);
      ctx.strokeStyle = SUPC; ctx.lineWidth = 2; ctx.beginPath(); for (let x = a, i = 0; x <= b; x += 12, i++) { ctx.moveTo(x, bot); ctx.lineTo(x, armY); } ctx.stroke();
      ctx.beginPath(); for (let y = bot, i = 0; y > armY; y -= 16, i++) { ctx.moveTo(a, y); for (let x = a; x <= b; x += 12) ctx.lineTo(x, y - (((x - a) / 12) % 2 ? 8 : 0)); } ctx.stroke(); });
    // the column and the arms, layer by layer
    for (let y = bot, i = 0; y > armY; y -= 8, i++) { ctx.fillStyle = i % 2 ? PLA : PLA2; ctx.fillRect(cx - colW / 2, y - 8, colW, 8); }
    for (let y = armY, i = 0; y > top; y -= 8, i++) { ctx.fillStyle = i % 2 ? PLA : PLA2; ctx.fillRect(cx - armW / 2, y - 8, armW, 8); }
    // the nozzle tracing the top layer back and forth
    const f = 0.5 - 0.5 * Math.cos(TAU * t / 4), hx = cx - armW / 2 + armW * f;
    ctx.fillStyle = STEEL; ctx.fillRect(cx - 200, 130, 400, 8); ctx.fillStyle = '#5d6475'; U.rr(ctx, hx - 22, 120, 44, 32, 6); ctx.fill();
    ctx.fillStyle = '#d98a3a'; ctx.fillRect(hx - 10, 152, 20, 14); ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.moveTo(hx - 7, 166); ctx.lineTo(hx + 7, 166); ctx.lineTo(hx + 2, 180); ctx.lineTo(hx - 2, 180); ctx.closePath(); ctx.fill();
    ctx.setLineDash([4, 5]); line(ctx, hx, 182, hx, top - 2, '#b07a3a', 1.5); ctx.setLineDash([]);
    tag(ctx, 'supports', cx + armW / 2 - 40, 360, 470, 470, 'r', 60); };
  // R8: the same test bar printed standing up (layers across it) and lying flat (layers along it), pulled the same way
  const r8 = ctx => { const t = now(), pull = 8 * Math.sin(t * 1.6);
    [[150, 'across'], [370, 'along']].forEach(([cx, kind]) => { const w = 46, y0 = 182, y1 = 382;
      ctx.fillStyle = PLA; ctx.fillRect(cx - w / 2, y0, w, y1 - y0);
      if (kind === 'across') for (let y = y0 + 8, i = 0; y < y1; y += 8, i++) line(ctx, cx - w / 2, y, cx + w / 2, y, 'rgba(20,50,100,.5)', 1.5);
      else for (let x = cx - w / 2 + 8; x < cx + w / 2; x += 8) line(ctx, x, y0, x, y1, 'rgba(20,50,100,.5)', 1.5);
      ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(cx - w / 2, y0, w, y1 - y0);
      ctx.fillStyle = '#5d6475'; U.rr(ctx, cx - 40, y0 - 26, 80, 34, 6); ctx.fill(); U.rr(ctx, cx - 40, y1 - 8, 80, 34, 6); ctx.fill();
      arrow(ctx, cx, y0 - 30, cx, y0 - 66 - pull, RED, 4); arrow(ctx, cx, y1 + 30, cx, y1 + 66 + pull, RED, 4);
      // how it sat on the print bed (small sketch, right of the bar)
      const bx = cx + 84, by = 300; ctx.fillStyle = BED; ctx.fillRect(bx - 30, by, 60, 6);
      if (kind === 'across') { ctx.fillStyle = PLA; ctx.fillRect(bx - 6, by - 44, 12, 44); for (let y = by - 6; y > by - 44; y -= 6) line(ctx, bx - 6, y, bx + 6, y, 'rgba(20,50,100,.5)', 1); }
      else { ctx.fillStyle = PLA; ctx.fillRect(bx - 24, by - 12, 48, 12); line(ctx, bx - 24, by - 6, bx + 24, by - 6, 'rgba(20,50,100,.5)', 1); }
      ctx.strokeStyle = '#8a92a6'; ctx.lineWidth = 1.5; ctx.strokeRect(bx - 36, by - 54, 72, 66); }); };

  /* ================= H135 · The 3D printer ================= */
  G('w-tech')('H135', 'hs3dprint', '🖨️', '3D Printer', 'Layer by Layer: N = h ÷ layer height, m = ρV, L = V ÷ A',
    'A 3D printer builds an object <b>layer by layer</b>: a hot nozzle melts a thread of plastic (the filament), traces one flat slice of the object, then the bed steps down and the next slice is laid on top. The print time, the plastic used and the strength of the part all follow from its <b>volume</b>, the <b>layer height</b>, the <b>infill</b> (how solid the inside is) and its <b>orientation</b> on the bed. The number of layers is <b>height ÷ layer height</b>. The mass of plastic is <b>density × volume</b>, and the length of filament is <b>volume ÷ cross-section area</b>. The cost of the plastic is mass × price per gram, and the print time is roughly the volume ÷ the flow rate of the nozzle. Every layer must rest on the one below, so a part that juts out over empty space (an overhang) needs <b>supports</b> that are snapped off afterwards. A layer bonds to the one below less strongly than a continuous line holds together, so a part is <b>weakest across its layers</b>, and designers turn it on the bed so the main pull runs along them.',
    'N = h ÷ layer height      m = ρV      L = V ÷ A      cost = m × price per gram      t = V ÷ flow rate',
    'Keep the units matched: mm with mm, cm³ with cm² (that gives cm, and 100 cm = 1 m), mm³ with mm³/s (that gives seconds, ÷ 60 for minutes). For the choice rounds, picture the nozzle laying one hot line of plastic on top of the layer below.',
    'Look closely at a 3D-printed toy or part with a magnifier: count the layer lines in 1 cm of height and work out the layer height. Weigh the part on a kitchen scale and use 1.25 g/cm³ to estimate how much plastic it holds.',
    [ pic('Count the layers', 'A school maker lab prints a phone stand <b>30 mm</b> tall with a layer height of <b>0.2 mm</b>. How many layers does the printer lay down?', 150, [0, 300, 5, 'number of layers'],
        'Number of layers = height ÷ layer height = 30 ÷ 0.2 = 150 layers. After each one the bed steps down by 0.2 mm and the nozzle traces the next slice.', r1),
      chp('Finer layers', 'The same <b>30 mm</b> stand is printed again with <b>0.1 mm</b> layers instead of <b>0.2 mm</b>, with the same nozzle speed and the same path in every layer. About how long does the print take now?',
        ['About half as long', 'About the same time', 'About twice as long', 'About four times as long'], 3,
        '30 ÷ 0.1 = 300 layers instead of 30 ÷ 0.2 = 150, twice as many. Each layer takes about the same time to trace, so the print takes about twice as long, in exchange for a smoother surface.', r2),
      pic('Plastic mass', 'The stand needs <b>12 cm³</b> of PLA plastic, and PLA has a density of <b>1.25 g/cm³</b>. Set the mass of plastic it uses, in grams.', 15, [0, 40, 0.5, 'PLA mass (g)'],
        'Mass = density × volume = 1.25 × 12 = 15 g, about the mass of three sheets of printer paper.', r3),
      pic('Metres of filament', 'The <b>12 cm³</b> of plastic comes from filament <b>1.75 mm</b> thick, whose cross-section area is about <b>0.024 cm²</b>. How many metres of filament come off the spool?', 5, [0, 10, 0.1, 'filament length (m)'],
        'Length = volume ÷ area = 12 ÷ 0.024 = 500 cm = 5 m. The area comes from π × 0.0875² ≈ 0.024 cm², since the radius is 0.875 mm = 0.0875 cm.', r4),
      pic('Print cost', 'Filament costs <b>0.02</b> currency units per gram, and the stand uses <b>15 g</b>. Set the cost of the plastic, in currency units.', 0.3, [0, 1, 0.01, 'cost (currency units)'],
        'Cost = mass × price per gram = 15 × 0.02 = 0.30 currency units. Electricity and wear on the printer add a little more.', r5),
      pic('Print time', 'The nozzle pushes out melted plastic at <b>8 mm³</b> every second, and the stand needs <b>12 000 mm³</b> (12 cm³) of plastic. How long does the print take, in minutes?', 25, [0, 60, 1, 'print time (min)'],
        'Time = volume ÷ flow rate = 12 000 ÷ 8 = 1500 s, and 1500 ÷ 60 = 25 minutes, not counting the moves where the nozzle travels without printing.', r6),
      chp('Printing over air', 'A shelf bracket has wide arms that stick far out sideways over empty space (an <b>overhang</b>). The software adds thin <b>supports</b> under the arms, which are snapped off after printing. Why are they needed?',
        ['They make the finished part stronger', 'Each layer must sit on something', 'They stop the nozzle from overheating', 'They let the printer move faster'], 2,
        'Melted plastic cannot be laid on thin air: each new line must rest on the layer below. Under a wide overhang there is nothing, so the line would droop. Supports give it something to sit on. Gentle slopes up to about 45° print without them, because each layer still overlaps the one below.', r7),
      chp('Weak direction', 'The same test bar is printed twice: once <b>standing up</b> and once <b>lying flat</b>. Pulled hard along its length, the standing bar snaps cleanly <b>between two layers</b>, while the flat bar only stretches. Why is a printed part weakest across its layers?',
        ['Gravity pulls the upper layers down', 'The top layers hold less plastic', 'The nozzle melts lower layers again', 'Layers bond weakly to each other'], 4,
        'Inside a layer the plastic is one continuous line. Between layers it only fuses where the hot new line touches the cooler layer below, so that bond is weaker. Pulled across its layers the part splits along one of them, so designers turn the part so the main pull runs along the layers.', r8) ]);
})();

/* ================= HIGH SCHOOL · Real world · Bearings (syllabus topic H88) =================
   Bearings cut open and turning: a ball bearing whose balls roll between the races (the cage turns at 0.4 of the
   shaft speed, each ball spins the other way), a plain sleeve bearing with its oil film flowing round the gap,
   and the jobs bearings do: a car wheel hub, a turning bar stool, a cramped gearbox and a flywheel in a vacuum.
   Eight rounds: four "pick the bearing" choices, friction saved by rolling (F = μN), ball-bearing life
   L10 = (C/P)³ in revolutions and in hours, and the power a sleeve bearing turns into heat (P = F v).
   Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Machine Parts · Bearings';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', LIGHT = '#dfe3ec', BRASS = '#c9a24a', BRONZE = '#b9814a', OIL = 'rgba(214,160,40,.55)';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // an annulus r0…r1 (centres may differ slightly, for the loaded sleeve bearing)
  const ring = (ctx, x, y, r0, r1, fill, stroke, y0 = y) => { ctx.beginPath(); ctx.arc(x, y, r1, 0, TAU); ctx.moveTo(x + r0, y0); ctx.arc(x, y0, r0, 0, TAU, true); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { circ(ctx, x, y, r1, null, stroke, 2); circ(ctx, x, y0, r0, null, stroke, 2); } };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a translated label, shrunk to fit maxW
  const lab = (ctx, key, x, y, col = '#4a4f63', size = 15, align = 'center', maxW = 200) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  // the unknown bearing in a choice round: a plain grey box with a question mark
  const ask = (ctx, x, y, w = 40, h = 34) => { ctx.fillStyle = '#eef0f6'; U.rr(ctx, x - w / 2, y - h / 2, w, h, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); txt(ctx, '?', x, y + 9, DARK, 24, 'center'); };

  /* ---- a deep-groove ball bearing, seen along the shaft ----
     outer race fixed; the shaft and inner race turn at w (rad/s on screen). Rolling without slipping with
     ball radius rb = 0.2 × pitch radius gives a cage speed w(Rp − rb)/(2Rp) = 0.4 w, and each ball spins the other way. */
  const ballBearing = (ctx, cx, cy, R, w = 0.9) => { const t = now(), Rp = 0.65 * R, rb = 0.13 * R, ai = w * t, ac = w * (Rp - rb) / (2 * Rp) * t, ab = -(w * (Rp - rb) / (2 * Rp)) * (Rp / rb) * t, n = 9;
    ring(ctx, cx, cy, 0.80 * R, R, '#c9cfdc', DARK);                    // outer race
    for (let k = 0; k < 24; k++) { const a = k * TAU / 24; line(ctx, cx + 0.84 * R * Math.cos(a), cy + 0.84 * R * Math.sin(a), cx + 0.95 * R * Math.cos(a), cy + 0.95 * R * Math.sin(a), '#b3b9c8', 1.5); }
    circ(ctx, cx, cy, 0.80 * R, '#f1f3f8');                              // the gap between the races
    ctx.strokeStyle = BRASS; ctx.lineWidth = Math.max(3, 0.05 * R); ctx.beginPath(); ctx.arc(cx, cy, Rp, 0, TAU); ctx.stroke();   // cage
    for (let k = 0; k < n; k++) { const a = ac + k * TAU / n, bx = cx + Rp * Math.cos(a), by = cy + Rp * Math.sin(a);
      ctx.save(); ctx.translate(bx, by); ctx.rotate(a); ctx.fillStyle = BRASS; ctx.fillRect(-rb * 0.35, -rb * 1.25, rb * 0.7, rb * 2.5); ctx.restore();   // cage pocket bars
      circ(ctx, bx, by, rb, '#e9ecf3', DARK, 2); const s = ab + k; line(ctx, bx - 0.7 * rb * Math.cos(s), by - 0.7 * rb * Math.sin(s), bx + 0.7 * rb * Math.cos(s), by + 0.7 * rb * Math.sin(s), STEEL, 2);
      dot(ctx, bx - rb * 0.35, by - rb * 0.35, '#fff', Math.max(2, rb * 0.22)); }
    ring(ctx, cx, cy, 0.32 * R, 0.50 * R, '#c9cfdc', DARK);              // inner race
    for (let k = 0; k < 6; k++) { const a = ai + k * TAU / 6; line(ctx, cx + 0.38 * R * Math.cos(a), cy + 0.38 * R * Math.sin(a), cx + 0.46 * R * Math.cos(a), cy + 0.46 * R * Math.sin(a), DARK, 2); }
    circ(ctx, cx, cy, 0.32 * R, '#8d94a6', DARK, 2);                     // shaft with a key mark
    line(ctx, cx, cy, cx + 0.26 * R * Math.cos(ai), cy + 0.26 * R * Math.sin(ai), '#eef0f6', 4); dot(ctx, cx, cy, '#eef0f6', 4); };

  /* ---- a plain sleeve (journal) bearing: bronze bush, oil film, shaft sitting a little low under its load ----
     the oil is dragged round by the shaft surface, on average at half its speed. */
  const sleeve = (ctx, cx, cy, R, w = 0.9) => { const t = now(), rh = 0.62 * R, rs = 0.55 * R, e = 0.035 * R, sy = cy + e;
    ring(ctx, cx, cy, rh, R, '#d9b48a', BRONZE); for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.4; circ(ctx, cx + 0.81 * R * Math.cos(a), cy + 0.81 * R * Math.sin(a), 0.04 * R, '#c79a6c'); }
    ring(ctx, cx, cy, rs, rh, OIL, null, sy);                            // the oil film, thinnest at the bottom
    ctx.save(); ctx.strokeStyle = 'rgba(255,248,220,.95)'; ctx.lineWidth = Math.max(2, 0.025 * R); ctx.setLineDash([0.08 * R, 0.1 * R]); ctx.lineDashOffset = -w * 0.5 * t * (rh + rs) / 2;
    ctx.beginPath(); ctx.arc(cx, cy + e / 2, (rh + rs) / 2, 0, TAU); ctx.stroke(); ctx.restore();
    circ(ctx, cx, sy, rs, '#8d94a6', DARK, 2); const a = w * t;
    for (let k = 0; k < 8; k++) { const b = a + k * TAU / 8; line(ctx, cx + 0.42 * R * Math.cos(b), sy + 0.42 * R * Math.sin(b), cx + 0.52 * R * Math.cos(b), sy + 0.52 * R * Math.sin(b), '#6b7184', 2); }
    line(ctx, cx, sy, cx + 0.34 * R * Math.cos(a), sy + 0.34 * R * Math.sin(a), '#eef0f6', 4); dot(ctx, cx, sy, '#eef0f6', 4); return { rs, sy }; };

  // a vertical bar gauge with no ticks or numbers; frac 0…1 from the slider
  const gauge = (ctx, x, y0, y1, frac, col = VIO) => { const f = Math.max(0, Math.min(1, frac)), h = y1 - y0; ctx.fillStyle = '#fff'; U.rr(ctx, x - 22, y0, 44, h, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.28)'; U.rr(ctx, x - 17, y1 - 5 - f * (h - 10), 34, f * (h - 10), 7); ctx.fill(); line(ctx, x - 20, y1 - 5 - f * (h - 10), x + 20, y1 - 5 - f * (h - 10), col, 4); };
  // a round dial with a shaded sector set by the slider (frac 0…1)
  const dial = (ctx, x, y, R, frac) => { const f = Math.max(0, Math.min(1, frac)), a0 = -Math.PI / 2, a1 = a0 + f * TAU; circ(ctx, x, y, R, '#fff', DARK, 3);
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 12; k++) { const a = a0 + k / 12 * TAU; line(ctx, x + (R - (k % 3 ? 8 : 14)) * Math.cos(a), y + (R - (k % 3 ? 8 : 14)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    line(ctx, x, y, x + (R - 14) * Math.cos(a1), y + (R - 14) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); };

  // a spur gear: n teeth, pitch radius r, turned by ang
  const gear = (ctx, x, y, r, n, ang, fill) => { const p = TAU / n, rt = r + 7, rr = r - 6; ctx.beginPath();
    for (let i = 0; i < n; i++) { const a = ang + i * p; [[rr, -0.5], [rr, -0.24], [rt, -0.13], [rt, 0.13], [rr, 0.24]].forEach(([q, f], j) => { const b = a + f * p, X = x + q * Math.cos(b), Y = y + q * Math.sin(b); i || j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- choice pictures: the job, with its loads; the bearing itself is a "?" ---- */
  // R1: a car wheel seen from the front of the car: the weight presses down (radial), cornering pushes along the axle (axial)
  const hub = ctx => { const t = now();
    line(ctx, 30, 470, 500, 470, '#8a8fa8', 4); for (let k = 0; k < 12; k++) { const x = 40 + k * 40; line(ctx, x, 474, x - 10, 486, '#c3c8d6', 2); }
    ctx.fillStyle = '#c7d3ea'; U.rr(ctx, 40, 210, 150, 200, 18); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();      // car body
    ctx.fillStyle = '#eef3fb'; U.rr(ctx, 62, 228, 104, 60, 10); ctx.fill();
    ctx.fillStyle = '#8d94a6'; ctx.fillRect(190, 330, 130, 20); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(190, 330, 130, 20);  // axle stub
    // the tyre, edge on: its tread lines run past as the wheel rolls
    ctx.fillStyle = '#3b3f4c'; U.rr(ctx, 320, 230, 86, 236, 26); ctx.fill();
    ctx.save(); U.rr(ctx, 326, 236, 74, 224, 22); ctx.clip(); for (let k = 0; k < 12; k++) { const y = 236 + ((k * 22 + t * 30) % 264) - 20; line(ctx, 330, y, 396, y + 8, '#5f6474', 4); } ctx.restore();
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(312, 300, 14, 80); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(312, 300, 14, 80);  // wheel disc
    ask(ctx, 290, 340);
    const sw = 70 + 14 * Math.sin(t * 1.1);                                // cornering force eases up and down as the car takes a bend
    arrow(ctx, 363, 140, 363, 222, RED, 4); lab(ctx, 'weight', 375, 160, RED, 16, 'left', 120);
    arrow(ctx, 420 + sw, 455, 412, 455, ORG, 4); lab(ctx, 'cornering', 456, 432, ORG, 15, 'center', 110); };
  // R3: a bar stool: the seat turns about an upright axis, and the sitter's weight presses straight down along it
  const stool = ctx => { const t = now(), cx = 250, sy = 262, a = t * 0.8;
    line(ctx, 60, 486, 440, 486, '#8a8fa8', 4);
    [[-1, 0], [1, 0], [-0.45, -1], [0.45, -1]].forEach(([dx, dy]) => line(ctx, cx, 450, cx + dx * 130, 482 + dy * 12, '#6b7184', 8));
    ctx.fillStyle = '#9aa1b2'; ctx.fillRect(cx - 9, 300, 18, 152); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(cx - 9, 300, 18, 152);
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, 400, 70, 12, 0, 0, TAU); ctx.stroke();      // foot ring
    ask(ctx, cx, 296, 52, 30);
    // seat: a cushion seen a little from above; studs round its rim travel round as it turns
    ctx.fillStyle = '#b4553f'; ctx.beginPath(); ctx.ellipse(cx, sy + 14, 130, 28, 0, 0, Math.PI); ctx.lineTo(cx - 130, sy); ctx.ellipse(cx, sy, 130, 28, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d9755d'; ctx.beginPath(); ctx.ellipse(cx, sy, 130, 28, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8f3f2e'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 10; k++) { const b = a + k * TAU / 10, s = Math.sin(b); if (s > 0) dot(ctx, cx + 130 * Math.cos(b), sy + 7 + 28 * s, '#f6e3c8', 4); }
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, sy - 4, 160, 40, 0, 0.25, 1.35); ctx.stroke();
    const ex = cx + 160 * Math.cos(1.35), ey = sy - 4 + 40 * Math.sin(1.35); arrow(ctx, ex + 14, ey - 2, ex - 2, ey + 1, BLU, 3);
    arrow(ctx, cx, 140, cx, 226, RED, 4); lab(ctx, 'weight', cx + 14, 168, RED, 16, 'left', 140);
    ctx.setLineDash([6, 6]); line(ctx, cx, 120, cx, 140, '#8a8fa8', 2); line(ctx, cx, 456, cx, 478, '#8a8fa8', 2); ctx.setLineDash([]); };
  // R6: a gearbox: a large gear drives a small one; the small gear's shaft has only a thin ring of room around it
  const gearbox = ctx => { const t = now(), wb = 0.35, bx = 190, by = 310, sx = bx + 105, sy = by;
    ctx.fillStyle = '#eef0f6'; U.rr(ctx, 40, 130, 440, 340, 24); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 4; ctx.stroke();    // housing
    gear(ctx, bx, by, 70, 24, -wb * t, '#cfd5e2'); circ(ctx, bx, by, 18, '#8d94a6', DARK, 2); line(ctx, bx, by, bx + 14 * Math.cos(-wb * t), by + 14 * Math.sin(-wb * t), '#eef0f6', 3);
    const as = Math.PI / 12 + 2 * wb * t; gear(ctx, sx, sy, 35, 12, as, '#b9c3d8');
    circ(ctx, sx, sy, 17, '#f1f3f8', DARK, 2);                           // the thin ring of space between shaft and gear bore
    ctx.save(); ctx.setLineDash([3, 3]); circ(ctx, sx, sy, 14.5, null, ORG, 2); ctx.restore();
    circ(ctx, sx, sy, 12, '#8d94a6', DARK, 2); dot(ctx, sx, sy, '#eef0f6', 3);
    line(ctx, sx + 6, sy - 15, sx + 60, sy - 92, '#8a8fa8', 1.5); ask(ctx, sx + 76, sy - 104); lab(ctx, 'tight gap', sx + 76, sy - 136, '#4a4f63', 15, 'center', 130);
    arrow(ctx, bx + 62, by + 74, bx + 98, by + 26, RED, 3); lab(ctx, 'load', bx + 60, by + 100, RED, 15, 'center', 120);
  };
  // R8: a flywheel spinning very fast inside a vacuum chamber; a pump keeps the air out
  const MOL = Array.from({ length: 9 }, (_, i) => [90 + (i * 97) % 320, 160 + (i * 61) % 300, 0.13 + (i % 4) * 0.05]);
  const flywheel = ctx => { const t = now(), cx = 250, a = t * 2.2;
    ctx.fillStyle = '#f5f7fc'; U.rr(ctx, 70, 140, 360, 350, 26); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 5; ctx.stroke();
    lab(ctx, 'vacuum', 90, 172, SOFT, 15, 'left', 150);
    // a few leftover gas molecules drift out through the pump pipe
    MOL.forEach(([x, y, s], i) => { const f = (t * s + i * 0.37) % 1, px = x + (450 - x) * f * f, py = y + (452 - y) * f * f; if (px < 425 || py > 444) dot(ctx, Math.min(px, 470), py, 'rgba(93,100,117,' + (0.6 * (1 - f)).toFixed(2) + ')', 3); });
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(430, 444, 44, 16); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(430, 444, 44, 16);
    circ(ctx, 488, 452, 15, '#dfe3ec', DARK, 2); for (let k = 0; k < 3; k++) { const b = t * 3 + k * TAU / 3; line(ctx, 488, 452, 488 + 11 * Math.cos(b), 452 + 11 * Math.sin(b), DARK, 2); }
    // shaft and the rotor: a thick disc whose side stripes sweep round
    ctx.fillStyle = '#8d94a6'; ctx.fillRect(cx - 8, 196, 16, 230); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(cx - 8, 196, 16, 230);
    ctx.fillStyle = '#aab3c6'; ctx.fillRect(cx - 140, 284, 280, 52); ctx.beginPath(); ctx.ellipse(cx, 336, 140, 24, 0, 0, Math.PI); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 140, 284, 280, 52); ctx.ellipse(cx, 336, 140, 24, 0, 0, Math.PI); ctx.clip();
    for (let k = 0; k < 10; k++) { const b = a + k * TAU / 10; if (Math.cos(b) > 0) { const x = cx + 140 * Math.sin(b); line(ctx, x, 284, x, 336 + 24 * Math.sqrt(Math.max(0, 1 - ((x - cx) / 140) ** 2)), '#7f889c', 5); } } ctx.restore();
    ctx.fillStyle = '#d3d9e6'; ctx.beginPath(); ctx.ellipse(cx, 284, 140, 24, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 6; k++) { const b = a + k * TAU / 6; dot(ctx, cx + 100 * Math.cos(b), 284 + 17 * Math.sin(b), '#8d94a6', 4); }
    circ(ctx, cx, 284, 9, '#8d94a6', DARK, 2); line(ctx, cx + 110, 340, cx + 130, 392, '#8a8fa8', 1.5); lab(ctx, 'flywheel', cx + 130, 410, '#4a4f63', 15, 'center', 150);
    ask(ctx, cx, 200, 52, 30); ask(ctx, cx, 422, 52, 30); };

  /* ---- slider pictures ---- */
  // R2: the same 500 N load on a sleeve bearing and on a ball bearing; the gauge shows the friction saved
  const r2 = (ctx, v) => { sleeve(ctx, 140, 300, 92); ballBearing(ctx, 370, 300, 92);
    [140, 370].forEach(x => { arrow(ctx, x, 140, x, 198, RED, 4); txt(ctx, 'N = 500 N', x + 10, 160, RED, 16); });
    lab(ctx, 'sleeve bearing', 140, 422, '#4a4f63', 16, 'center', 190); txt(ctx, 'μ = 0.1', 140, 448, VIO, 18, 'center');
    lab(ctx, 'ball bearing', 370, 422, '#4a4f63', 16, 'center', 190); txt(ctx, 'μ = 0.002', 370, 448, VIO, 18, 'center');
    data(ctx, ['F = μN']); gauge(ctx, 800, 222, 470, v / 120); txt(ctx, 'ΔF', 800, 496, SOFT, 16, 'center'); };
  // R4: a ball bearing under its load; the bar shows the life set on the slider
  const r4 = (ctx, v) => { ballBearing(ctx, 250, 318, 165, 1); arrow(ctx, 250, 270, 250, 356, RED, 4); txt(ctx, 'P', 266, 300, RED, 20);
    line(ctx, 112, 220, 250 + 107 * Math.cos(-2.4), 318 + 107 * Math.sin(-2.4), '#8a8fa8', 1.5); lab(ctx, 'cage', 100, 212, '#9a7a2a', 15, 'center', 90);
    data(ctx, ['C = 20 kN', 'P = 2 kN', 'L10 = (C/P)³']); gauge(ctx, 800, 222, 470, v / 2400); };
  // R5: a ball bearing turning steadily; the dial shades the life in hours
  const r5 = (ctx, v) => { ballBearing(ctx, 250, 318, 165, 1.4); arrow(ctx, 250, 270, 250, 356, RED, 4); txt(ctx, 'P', 266, 300, RED, 20);
    data(ctx, ['C = 12 kN', 'P = 2 kN', '1500 rpm']); dial(ctx, 800, 368, 92, v / 6000); txt(ctx, 'h', 800, 488, SOFT, 16, 'center'); };
  // R7: a sleeve bearing: friction at the shaft surface turns into heat; the glow and the rising heat follow the power set
  const WISP = [0, 1, 2, 3, 4, 5].map(k => [120 + k * 52, (k * 0.37) % 1]);
  const r7 = (ctx, v) => { const t = now(), f = Math.max(0, Math.min(1, v / 300)), cx = 250, cy = 320, R = 160;
    if (f > 0.01) { ctx.save(); ctx.strokeStyle = 'rgba(255,120,40,' + (0.08 + 0.4 * f).toFixed(2) + ')'; ctx.lineWidth = 6 + 20 * f; circ(ctx, cx, cy, R + 6, null, ctx.strokeStyle, 6 + 20 * f); ctx.restore();
      WISP.forEach(([x, p0]) => { const p = (t * 0.25 + p0) % 1, y = 150 - p * 40; ctx.strokeStyle = 'rgba(240,110,40,' + (f * Math.sin(Math.PI * p) * 0.8).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath();
        for (let j = 0; j <= 6; j++) { const yy = y + j * 4, xx = x + 5 * Math.sin(yy * 0.12 + t * 2); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }); }
    const s = sleeve(ctx, cx, cy, R, 0.8);
    const tx = cx, ty = s.sy - s.rs; arrow(ctx, tx - 10, ty - 14, tx + 70, ty - 14, BLU, 3); txt(ctx, 'v', tx + 78, ty - 8, BLU, 20);
    arrow(ctx, tx + 10, ty + 16, tx - 60, ty + 16, RED, 3); txt(ctx, 'F', tx - 90, ty + 24, RED, 20);
    lab(ctx, 'oil film', cx + R + 18, cy + 120, '#9a6a10', 15, 'left', 150); line(ctx, cx + 0.59 * R * Math.cos(0.7), cy + 0.59 * R * Math.sin(0.7), cx + R + 14, cy + 114, '#8a8fa8', 1.5);
    data(ctx, ['F = 40 N', 'v = 2.5 m/s', 'P = F v'], 560, 260); };

  /* ================= H88 · Bearings ================= */
  G('w-tech')('H88', 'hsbearing', '⚙️', 'Bearing Picker', 'Bearings: F = μN, L10 = (C/P)³',
    'A bearing lets a shaft turn (or a carriage slide) while it carries a load. <b>Rolling</b> bearings put balls or rollers between two races, so the friction coefficient is tiny (μ ≈ 0.001–0.005), while a plain <b>sleeve</b> bearing slides on a film of oil or a slippery bush (μ ≈ 0.05–0.2); in both, <b>F = μN</b>. Each type suits a job: <b>ball</b> bearings for light, fast loads; <b>cylindrical roller</b> and thin <b>needle</b> bearings for heavy radial loads (needles where there is little room); <b>tapered roller</b> bearings for radial and axial loads together, as in a wheel hub; <b>thrust</b> bearings for loads along the axis; <b>linear</b> bearings for sliding along a rail; <b>fluid-film</b> bearings, where the shaft floats on pressurised oil, for big turbines; <b>magnetic</b> bearings, with no contact at all, for very fast rotors in a vacuum; and <b>flexures</b> for tiny precise movements. A <b>pillow block</b> is a ready housing that bolts a bearing to a frame. The rated life of a ball bearing is <b>L10 = (C/P)³</b> million revolutions, where C is its dynamic load rating and P the load: double the load and the life drops to an eighth. The power lost to friction becomes heat: <b>P = F v</b>.',
    'F = μN      L10 = (C ÷ P)³ million revolutions (ball bearings)      revolutions per hour = rpm × 60      P = F v',
    'Compare the two friction forces F = μN first. For a life, divide C by P before cubing. An hour has 60 minutes, so a shaft at n rpm turns n × 60 times an hour.',
    'Push a heavy book across a table, then lay it on a few round pencils and push again: rolling needs far less force. Spin a skateboard wheel or a fidget spinner and watch how long its ball bearing keeps it turning.',
    [ chp('Car wheel hub', 'A car wheel hub must carry the car\'s <b>weight</b> pressing down across the axle, and the <b>sideways push</b> along the axle when the car corners. Which bearing suits it best?', ['Tapered roller bearing', 'Thrust ball bearing', 'Needle roller bearing', 'Linear bearing'], 1,
        'The weight is a radial load and the cornering push is an axial load. Tapered rollers run between cone-shaped races at an angle, so a pair of them carries both at once. A thrust bearing takes only axial load, a needle bearing only radial load, and a linear bearing is for sliding along a rail.', hub),
      pic('Rolling beats sliding', 'A plain sleeve bearing (<b>μ = 0.1</b>) and a ball bearing (<b>μ = 0.002</b>) each carry a load of <b>N = 500 N</b>. How many newtons less friction force does the ball bearing have?', 49, [0, 100, 1, 'friction saved (N)'],
        'F = μN: the sleeve bearing gives 0.1 × 500 = 50 N and the ball bearing 0.002 × 500 = 1 N, so the ball bearing has 50 − 1 = 49 N less friction, fifty times smaller.', r2),
      chp('Turning bar stool', 'A bar stool seat turns about an <b>upright</b> axis, and the sitter\'s weight presses <b>straight down along</b> that axis. Which bearing carries this load?', ['Linear bearing', 'Needle roller bearing', 'Thrust bearing', 'Fluid-film bearing'], 3,
        'A load along the axis of rotation is an axial (thrust) load. A thrust bearing has balls or rollers between two flat washers, so it carries exactly that push while letting the seat turn. Needle bearings carry radial loads, linear bearings slide along rails, and a fluid-film bearing needs pumped oil.', stool),
      pic('Bearing life', 'A ball bearing has a dynamic load rating <b>C = 20 kN</b> and carries a steady load <b>P = 2 kN</b>. Its rated life is <b>L10 = (C/P)³</b> million revolutions. Set L10.', 1000, [0, 2000, 50, 'life (million revs)'],
        'C/P = 20 ÷ 2 = 10, and 10³ = 10 × 10 × 10 = 1000 million revolutions. L10 means that 90 % of such bearings last at least this long.', r4),
      pic('Life in hours', 'Another ball bearing has <b>C = 12 kN</b>, carries <b>P = 2 kN</b> and turns at <b>1500 rpm</b>. Find its L10 life in hours.', 2400, [0, 6000, 100, 'life (hours)'],
        'L10 = (12 ÷ 2)³ = 6³ = 216 million revolutions. In one hour it turns 1500 × 60 = 90 000 times, so the life is 216 000 000 ÷ 90 000 = 2400 hours.', r5),
      chp('Cramped gearbox', 'In a compact gearbox a small gear on a shaft carries a <b>large radial load</b>, but there is only a <b>very thin ring</b> of space between the shaft and the gear. Which bearing fits?', ['Pillow-block ball bearing', 'Magnetic bearing', 'Thrust bearing', 'Needle roller bearing'], 4,
        'Needle rollers are long and very thin, so a ring only a few millimetres thick holds many line contacts that share a large radial load. A pillow block is a bulky bolt-on housing, a magnetic bearing needs coils and control electronics, and a thrust bearing carries axial loads.', gearbox),
      pic('Friction becomes heat', 'A sleeve bearing\'s friction force at the shaft surface is <b>F = 40 N</b>, and the surface slides past at <b>v = 2.5 m/s</b>. How much power is turned into heat, in watts?', 100, [0, 300, 5, 'power lost (W)'],
        'P = F v = 40 × 2.5 = 100 W, so the oil must carry this heat away or the bearing overheats.', r7),
      chp('Flywheel in a vacuum', 'An energy-storage flywheel spins at <b>tens of thousands of rpm</b> inside a <b>vacuum</b> chamber, where any oil would evaporate. Which bearing suits it?', ['Fluid-film (oil) bearing', 'Magnetic bearing', 'Plain sleeve bearing', 'Tapered roller bearing'], 2,
        'Magnetic bearings hold the rotor up with magnetic fields and never touch it, so there is no wear, no lubricant to evaporate and almost no friction loss. Oil-film and sleeve bearings need oil, and rollers would wear and heat up at such speeds. (Big turbine generators, by contrast, use fluid-film bearings.)', flywheel) ]);
})();

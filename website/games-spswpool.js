/* ================= REAL WORLD · Sports · Swimming · Pool Prep (syllabus topic H191) =================
   A pool cross-section with a sloping floor, rippling water and light on the floor; a heater loop with water flowing
   through it and a thermometer rising; a pump that turns the pool water over; and a measuring column on the right
   for the student's value. Numbers only: no chemical handling steps.
   Eight rounds: volume of a sloped pool, the water's mass, the heat to warm it by 2 °C, the heating time, sanitiser for
   2 ppm, the amount of a 10 % product, why pools are covered at night, and the pump flow for a 6 h turnover.
   Fictional pools only. Placed in Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Swimming';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, NAVY = '#26324d', TILE = '#d9dee8', PIPE = '#8a93a8';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);
  const PTS = (() => { let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:120 }, () => [r(), r(), r() * TAU]); })();

  /* ---- the pool cross-section: x0..x0+W (25 m), surface ys, shallow floor ys + d1 px, deep floor ys + d2 px ---- */
  const PX = 40, PW = 450, PYS = 262, PD1 = 70, PD2 = 140;
  const floorY = x => PYS + PD1 + (PD2 - PD1) * (x - PX) / PW;
  const section = (ctx, dims = true) => { const t = now();
    ctx.fillStyle = TILE; ctx.beginPath(); ctx.moveTo(PX - 16, PYS - 14); ctx.lineTo(PX - 16, PYS + PD1 + 16); ctx.lineTo(PX + PW + 16, PYS + PD2 + 16); ctx.lineTo(PX + PW + 16, PYS - 14);
    ctx.lineTo(PX + PW, PYS - 14); ctx.lineTo(PX + PW, PYS + PD2); ctx.lineTo(PX, PYS + PD1); ctx.lineTo(PX, PYS - 14); ctx.closePath(); ctx.fill();
    const g = ctx.createLinearGradient(0, PYS, 0, PYS + PD2); g.addColorStop(0, '#8fd0f2'); g.addColorStop(1, '#3f8fc8');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(PX, PYS + PD1); for (let x = PX; x <= PX + PW; x += 6) ctx.lineTo(x, PYS + 2 * Math.sin(x * 0.05 - t * 1.4)); ctx.lineTo(PX + PW, PYS + PD2); ctx.closePath(); ctx.fill();
    // light patterns drifting along the floor
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const x = PX + ((i * 53 + t * 14) % PW), y = floorY(x) - 5; ctx.beginPath(); ctx.ellipse(x, y, 12, 3, Math.atan((PD2 - PD1) / PW), 0, TAU); ctx.stroke(); }
    ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(PX, PYS - 14); ctx.lineTo(PX, PYS + PD1); ctx.lineTo(PX + PW, PYS + PD2); ctx.lineTo(PX + PW, PYS - 14); ctx.stroke();
    if (dims) { const yd = PYS - 34; line(ctx, PX, yd, PX + PW, yd, '#8a8fa8', 1.5); line(ctx, PX, yd - 5, PX, yd + 5, '#8a8fa8', 1.5); line(ctx, PX + PW, yd - 5, PX + PW, yd + 5, '#8a8fa8', 1.5);
      ctx.fillStyle = '#fff'; ctx.fillRect(PX + PW / 2 - 30, yd - 10, 60, 20); txt(ctx, '25 m', PX + PW / 2, yd + 6, SOFT, 15, 'center');
      line(ctx, PX + 14, PYS + 4, PX + 14, PYS + PD1 - 4, '#fff', 1.5); txt(ctx, '1 m', PX + 22, PYS + PD1 / 2 + 6, '#fff', 15);
      line(ctx, PX + PW - 14, PYS + 4, PX + PW - 14, PYS + PD2 - 4, '#fff', 1.5); txt(ctx, '2 m', PX + PW - 22, PYS + PD2 / 2 + 6, '#fff', 15, 'right'); } };
  // a small top view of the pool: 25 m × 10 m, lane lines
  const topView = (ctx, x, y) => { ctx.fillStyle = TILE; U.rr(ctx, x - 6, y - 6, 192, 88, 6); ctx.fill(); ctx.fillStyle = '#79c3ea'; ctx.fillRect(x, y, 180, 76);
    for (let k = 1; k < 4; k++) line(ctx, x + 10, y + k * 19, x + 170, y + k * 19, '#2e6aa8', 2); txt(ctx, '10 m', x + 190, y + 44, SOFT, 14); txt(ctx, '25 m', x + 90, y + 98, SOFT, 14, 'center'); };

  // dots flowing along a polyline path (closed loop if the first and last points match), spd px/s
  const flowPath = (ctx, P, spd, col = '#ffffff', gap = 26) => { const t = now(), L = []; let tot = 0;
    for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
    ctx.strokeStyle = PIPE; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    ctx.strokeStyle = '#bfe3f7'; ctx.lineWidth = 7; ctx.stroke();
    for (let s = (t * spd) % gap; s < tot; s += gap) { let r = s, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; } const f = r / L[i], x = P[i][0] + f * (P[i + 1][0] - P[i][0]), y = P[i][1] + f * (P[i + 1][1] - P[i][1]); circ(ctx, x, y, 2.6, col); } };
  // the heater box with a glowing element
  const heater = (ctx, x, y) => { const t = now(); ctx.fillStyle = '#fff'; U.rr(ctx, x - 40, y - 30, 80, 60, 10); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(230,90,60,' + (0.65 + 0.25 * Math.sin(t * 1.5)).toFixed(2) + ')'; ctx.lineWidth = 4; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const xx = x - 28 + i * 1.4, yy = y + 12 * Math.sin(i * 0.55); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); };
  // the pump: housing and a turning impeller (one turn every 1.5 s)
  const pump = (ctx, x, y) => { const a = now() * TAU / 1.5; circ(ctx, x, y, 26, '#fff', NAVY, 3);
    for (let k = 0; k < 4; k++) { const b = a + k * Math.PI / 2; line(ctx, x, y, x + 19 * Math.cos(b), y + 19 * Math.sin(b), BLU, 4); } circ(ctx, x, y, 5, NAVY); };
  // a thermometer whose reading drifts from 26 °C to 28 °C over 7 s, then slides back over 2 s
  const thermo = (ctx, x, y) => { const t = now(), p = (t % 9), T0 = 26 + 2 * (p < 7 ? p / 7 : 1 - (p - 7) / 2), hgt = 150, yv = y - (T0 - 20) / 12 * hgt;
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 9, y - hgt - 10, 18, hgt + 18, 9); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = RED; ctx.fillRect(x - 4, yv, 8, y - yv + 6); circ(ctx, x, y + 14, 14, RED, NAVY, 2.5);
    [20, 24, 28, 32].forEach(c => { const yy = y - (c - 20) / 12 * hgt; line(ctx, x + 9, yy, x + 17, yy, NAVY, 2); txt(ctx, c + '°', x + 21, yy + 5, SOFT, 13); }); };
  // a measuring column for the student's value
  const column = (ctx, v, lo, hi, marks, unit, x = 820, yt = 226, yb = 470, w = 64) => { const t = now(), f = Math.max(0, Math.min(1, (v - lo) / (hi - lo))), yv = yb - f * (yb - yt);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, yt - 6, w, yb - yt + 12, 10); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x + 3, yb + 3); ctx.lineTo(x + 3, yv);
      for (let xx = x + 3; xx <= x + w - 3; xx += 4) ctx.lineTo(xx, yv + 1.6 * Math.sin(xx * 0.18 + t * 2.2)); ctx.lineTo(x + w - 3, yb + 3); ctx.closePath(); ctx.fill(); }
    marks.forEach(m => { const y = yb - (m - lo) / (hi - lo) * (yb - yt); line(ctx, x - 8, y, x + 12, y, NAVY, 2); txt(ctx, String(m), x - 14, y + 5, SOFT, 14, 'right'); });
    line(ctx, x - 4, yv, x + w + 4, yv, VIO, 3); txt(ctx, unit, x + w / 2, yb + 34, SOFT, 15, 'center'); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size:s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // the heater loop: water leaves at the deep end, runs through the heater and comes back in at the shallow end
  const heatLoop = (ctx) => { const hx = 620, hy = 450; flowPath(ctx, [[PX + PW - 30, PYS + PD2 - 20], [PX + PW + 40, PYS + PD2 - 20], [PX + PW + 40, hy], [hx - 40, hy]], 40);
    flowPath(ctx, [[hx + 40, hy], [hx + 70, hy], [hx + 70, 496], [PX - 30, 496], [PX - 30, PYS + 30], [PX + 20, PYS + 30]], 40, '#ffd9b0'); heater(ctx, hx, hy); };
  // spreading sanitiser: a small dose near the inlet spreads out through the water (fixed 8 s cycle, fading in and out)
  const spread = (ctx) => { const t = now(), p = ((t + 4) % 8) / 8, a = Math.min(1, p * 5, (1 - p) * 5);
    ctx.fillStyle = 'rgba(120,200,120,' + (0.75 * a).toFixed(2) + ')';
    for (let i = 0; i < 70; i++) { const q = PTS[i], x0 = PX + 40, y0 = PYS + 30, r = p * (0.25 + 0.75 * q[0]), x = x0 + r * (PW - 60) * (0.3 + 0.7 * Math.abs(Math.cos(q[2]))), yy = y0 + r * 110 * Math.abs(Math.sin(q[2]));
      if (yy < floorY(x) - 4 && x < PX + PW - 4) { ctx.beginPath(); ctx.arc(x, yy, 2.4, 0, TAU); ctx.fill(); } } };

  // R1: the cross-section with its sizes and a small top view; the column is the student's volume
  const r1 = (ctx, v) => { data(ctx, '25 m × 10 m      1 m → 2 m'); section(ctx); topView(ctx, 540, 380); column(ctx, v, 0, 600, [0, 200, 400, 600], 'm³'); };
  // R2: the same pool; one cubic metre of water shown as a cube
  const r2 = (ctx, v) => { const t = now(); data(ctx, 'V = 375 m³      1 m³ = 1000 kg'); section(ctx); const cx = 600, cy = 420 + 3 * Math.sin(t * 1.2);
    ctx.fillStyle = '#79c3ea'; ctx.fillRect(cx - 30, cy - 30, 60, 60); ctx.fillStyle = '#a9dcf5'; ctx.beginPath(); ctx.moveTo(cx - 30, cy - 30); ctx.lineTo(cx - 14, cy - 46); ctx.lineTo(cx + 46, cy - 46); ctx.lineTo(cx + 30, cy - 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4f9fd3'; ctx.beginPath(); ctx.moveTo(cx + 30, cy - 30); ctx.lineTo(cx + 46, cy - 46); ctx.lineTo(cx + 46, cy + 14); ctx.lineTo(cx + 30, cy + 30); ctx.closePath(); ctx.fill();
    txt(ctx, '1 m', cx, cy + 52, SOFT, 14, 'center'); column(ctx, v, 0, 600, [0, 200, 400, 600], 't'); };
  // R3: the heater loop running, thermometer rising; the column is the student's heat in MJ
  const r3 = (ctx, v) => { data(ctx, 'm = 375 000 kg      c = 4200 J/(kg·°C)      ΔT = 2 °C'); section(ctx, false); heatLoop(ctx); thermo(ctx, 700, 400); column(ctx, v, 0, 6000, [0, 2000, 4000, 6000], 'MJ'); };
  // R4: the 100 kW heater; the column is the student's hours
  const r4 = (ctx, v) => { data(ctx, 'Q = 3150 MJ      P = 100 kW'); section(ctx, false); heatLoop(ctx); thermo(ctx, 700, 400); column(ctx, v, 0, 16, [0, 4, 8, 12, 16], 'h'); };
  // R5: a dose spreading through the water; the column is the student's grams
  const r5 = (ctx, v) => { data(ctx, '2 mg/L      V = 375 000 L'); section(ctx); spread(ctx); column(ctx, v, 0, 1500, [0, 500, 1000, 1500], 'g'); };
  // R6: the product is 10 % active: a bar of ten parts, one shaded; the column is the student's kilograms
  const r6 = (ctx, v) => { const t = now(); data(ctx, '750 g      10 %'); section(ctx, false); spread(ctx);
    const x = 560, y = 440; for (let i = 0; i < 10; i++) { ctx.fillStyle = i === 0 ? '#6cbf6c' : '#f1f3f8'; U.rr(ctx, x + i * 22, y, 19, 30, 4); ctx.fill(); ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 1.5; ctx.stroke(); }
    circ(ctx, x + 10, y - 14 - 4 * Math.abs(Math.sin(t * 1.3)), 4, '#6cbf6c'); column(ctx, v, 0, 20, [0, 5, 10, 15, 20], 'kg'); };
  // R7: a pool at night under the stars: wisps of vapour rise from the open water and carry heat away
  const r7 = ctx => { const t = now(); ctx.fillStyle = '#1f2a48'; U.rr(ctx, 30, 196, 470, 300, 14); ctx.fill();
    for (let i = 0; i < 14; i++) { const q = PTS[i + 80]; circ(ctx, 50 + q[0] * 430, 210 + q[1] * 60, 1.5, 'rgba(255,255,255,' + (0.5 + 0.3 * Math.sin(t * 0.8 + q[2])).toFixed(2) + ')'); }
    circ(ctx, 450, 230, 14, '#f3e9b5'); ctx.fillStyle = '#2b5f86'; ctx.fillRect(60, 360, 410, 110); ctx.fillStyle = TILE; ctx.fillRect(46, 350, 438, 10);
    for (let i = 0; i < 6; i++) { const p = (t * 0.18 + i / 6) % 1, x = 90 + i * 66 + 10 * Math.sin(t * 0.7 + i), y = 350 - p * 110; ctx.strokeStyle = 'rgba(230,236,246,' + (0.6 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y - k * 4, xx = x + 6 * Math.sin(k * 0.7 + t * 1.5 + i); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } };
  // R8: the pump loop: water drawn from the deep end, through the pump and filter, and back; the column is the student's flow
  const r8 = (ctx, v) => { data(ctx, 'V = 375 m³      6 h'); section(ctx); const px = 640, py = 450;
    flowPath(ctx, [[PX + PW - 30, PYS + PD2 - 20], [PX + PW + 40, PYS + PD2 - 20], [PX + PW + 40, py], [px - 26, py]], 46);
    flowPath(ctx, [[px + 26, py], [px + 60, py], [px + 60, 496], [PX - 30, 496], [PX - 30, PYS + 30], [PX + 20, PYS + 30]], 46); pump(ctx, px, py);
    column(ctx, v, 0, 150, [0, 50, 100, 150], 'm³/h'); };

  /* ================= H191 · Pool Prep ================= */
  G('w-sport')('H191', 'spswpool', '🧪', 'Pool Prep', 'Pool Maths: V = L × W × average depth, Q = mcΔT, ppm',
    'The volume of a pool with a sloping floor is <b>length × width × average depth</b>, and the average of a straight slope is halfway between the shallow and deep ends. One cubic metre of water holds 1000 L and has a mass of 1000 kg (1 tonne). The heat needed to warm water is <b>Q = m × c × ΔT</b>, with c = 4200 J/(kg·°C) for water, and a heater of power P takes <b>time = Q ÷ P</b>. <b>ppm</b> (parts per million) for water treatment means milligrams per litre. A product that is only partly active must be used in larger amounts: amount = active amount needed ÷ strength. The <b>turnover</b> time is how long a pump takes to move the whole pool volume once, so flow rate = volume ÷ turnover time. Pool chemicals are handled only by trained staff.',
    'V = L × W × (d1 + d2) ÷ 2      1 m³ = 1000 L = 1000 kg      Q = m × c × ΔT      t = Q ÷ P      mass = ppm (mg/L) × litres      flow = V ÷ time',
    'Keep the units straight: 1 MJ = 1 000 000 J, 1 kW = 1000 J/s, 1 h = 3600 s, 1 g = 1000 mg and 1 kg = 1000 g.',
    'Find the length, width and depths of a pool or a fish tank near you and work out how many litres it holds.',
    [ pic('Sloped pool volume', 'A pool is <b>25 m</b> long and <b>10 m</b> wide. Its floor slopes evenly from <b>1 m</b> deep at one end to <b>2 m</b> at the other. What volume of water does it hold?', 375, [0, 600, 5, 'pool volume (m³)'],
        'Average depth = (1 + 2) ÷ 2 = 1.5 m, so V = 25 × 10 × 1.5 = 375 m³.', r1),
      pic('Mass of the water', 'Each cubic metre of water has a mass of <b>1000 kg</b> (1 tonne). What is the mass of the <b>375 m³</b> of water, in tonnes?', 375, [0, 600, 5, 'water mass (t)'],
        '375 m³ × 1000 kg = 375 000 kg, which is 375 tonnes.', r2),
      pic('Heat to warm it', 'The pool must be warmed by <b>2 °C</b>. With m = <b>375 000 kg</b> and c = <b>4200 J/(kg·°C)</b>, how much heat is needed, in MJ?', 3150, [0, 6000, 50, 'heat needed (MJ)'],
        'Q = m × c × ΔT = 375 000 × 4200 × 2 = 3 150 000 000 J = 3150 MJ.', r3),
      pic('Heating time', 'A <b>100 kW</b> heater supplies the <b>3150 MJ</b>. If no heat is lost, how many hours does it take?', 8.75, [0, 16, 0.25, 'pool heating time (h)'],
        '100 kW = 100 000 J/s, so t = 3 150 000 000 ÷ 100 000 = 31 500 s, and 31 500 ÷ 3600 = 8.75 h.', r4),
      pic('Sanitiser dose', 'The water needs <b>2 ppm</b> of sanitiser, which is 2 mg in every litre. How many grams are needed for <b>375 000 L</b>?', 750, [0, 1500, 10, 'sanitiser needed (g)'],
        '2 × 375 000 = 750 000 mg, and 750 000 ÷ 1000 = 750 g.', r5),
      pic('Product strength', 'The product sold to the pool is only <b>10 %</b> active. How many kilograms of product contain the <b>750 g</b> needed?', 7.5, [0, 20, 0.5, 'product needed (kg)'],
        'Only 10 % is active, so the product needed = 750 ÷ 0.10 = 7500 g = 7.5 kg.', r6),
      chp('Cover at night', 'Many outdoor pools are <b>covered at night</b>. What is the main reason?', ['It stops the water from freezing every night', 'It cuts evaporation, which removes heat', 'It keeps the water from getting too dense', 'It makes the filter pump work much faster'], 2,
        'Each kilogram of water that evaporates takes about 2 260 000 J of heat with it, so evaporation is the biggest heat loss from a pool. A cover stops most of it and also keeps out leaves and dust.', r7),
      pic('Pump turnover', 'The pump must move the whole <b>375 m³</b> through the filter every <b>6 h</b>. What flow rate does it need, in m³ per hour?', 62.5, [0, 150, 0.5, 'pump flow (m³/h)'],
        'flow = volume ÷ time = 375 ÷ 6 = 62.5 m³ per hour, about 17 L every second.', r8) ]);
})();

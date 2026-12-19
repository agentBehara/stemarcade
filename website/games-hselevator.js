/* ================= HIGH SCHOOL · Real world · Civil & Water: the smart elevator (syllabus topic H132) =================
   A cut-away building with a lift shaft: the car and the counterweight hang on ropes over a traction sheave in the
   machine room; the motor turns the sheave, an encoder on the motor shaft sends pulses to the controller, and a sensor
   on the car reads a magnet at every floor. Eight rounds: distance per pulse and pulses per floor, the floor from a pulse
   count, the counterweight (car + 45 % of the rated load), the imbalance of a full car, the motor power P = Δm g v,
   the apparent weight N = m(g + a), why floor magnets are needed as well as pulses, and the time to full speed t = v ÷ a.
   Motion rules: the car runs one fixed demo trip (floors 0 → 3 → 7 → 5 → 1 → 0) in every round, with the counterweight
   moving the opposite way, the sheave and encoder turning with the rope, pulses flowing to the controller only while the
   car moves, and each floor magnet glowing while the car's sensor passes it. The trip never depends on the slider or on
   any answer. Slider-driven parts only draw the student's own value (bar, buttons, plates, arrow, needles) in neutral
   colours: nothing stops, lines up or changes colour at the correct value. Placed in Real World → Civil & Water. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil & Water · Elevators';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const DARK = '#5d6475', STEEL = '#9aa1b2', CONC = '#c8cad1', CONC2 = '#9da2ae', ROPE = '#3f4456', CARC = '#dfe6f2', CWC = '#7d8496';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a part label with a thin leader line; long labels wrap inside maxW and shrink if one word is still too wide
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 110) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#6f748a', 1.5); dot(ctx, px, py, '#6f748a', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const wide = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore(); const sz = wide > maxW ? Math.max(10, Math.floor(14 * maxW / wide)) : 14;
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#3f4456', sz, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x = 530, y = 226, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 29, col, 18));

  /* ---- the building: floors 0…7, 40 px apart; car x 168…228 (rope at x 198), counterweight x 246…270 (rope at x 258),
     traction sheave at (228, 146) with radius 30, so the two ropes leave it at its two sides ---- */
  const FY = f => 494 - 40 * f, CARH = 30, CXL = 168, CXR = 228, CRX = 198, WXL = 246, WXR = 270, WRX = 258, WH = 36, SHX = 228, SHY = 146, SHR = 30;
  // the demo trip: wait 1.2 s at a floor, then glide to the next with a smooth start and stop
  const STOPS = [0, 3, 7, 5, 1], SEG = []; let PER = 0;
  STOPS.forEach((a, i) => { const b = STOPS[(i + 1) % STOPS.length], md = 1.6 + 0.55 * Math.abs(b - a); SEG.push({ t0:PER, a, b, md }); PER += 1.2 + md; });
  const carF = t => { const tt = ((t % PER) + PER) % PER; for (const s of SEG) { if (tt < s.t0 + 1.2) return s.a; if (tt < s.t0 + 1.2 + s.md) { const u = (tt - s.t0 - 1.2) / s.md; return s.a + (s.b - s.a) * (1 - Math.cos(Math.PI * u)) / 2; } } return STOPS[0]; };
  // a small standing person: feet at (x, y), h px tall
  const person = (ctx, x, y, h, col) => { ctx.lineCap = 'round'; line(ctx, x - h * 0.06, y, x - h * 0.03, y - h * 0.42, '#3f4456', Math.max(1.5, h * 0.1)); line(ctx, x + h * 0.06, y, x + h * 0.03, y - h * 0.42, '#3f4456', Math.max(1.5, h * 0.1));
    ctx.fillStyle = col; U.rr(ctx, x - h * 0.14, y - h * 0.8, h * 0.28, h * 0.42, h * 0.08); ctx.fill(); circ(ctx, x, y - h * 0.9, h * 0.11, '#e9b98f'); ctx.lineCap = 'butt'; };
  const SHIRT = ['#5fa8e0', '#e86a6a', '#7dc27a', '#f2a541', '#b98ee0', '#4fb7a8'];

  /* ---- the cut-away shaft; o.riders: people in the car. Returns the car floor, the car bottom y and the sheave angle ---- */
  const shaft = (ctx, o = {}) => { const t = now(), f = carF(t), cy = FY(f), ang = 40 * f / SHR, wy = 186 + (FY(0) - cy);
    // landings on the left: floor slabs, landing doors and floor numbers
    ctx.fillStyle = '#f4f2ec'; ctx.fillRect(56, 184, 104, 324);
    for (let k = 0; k <= 7; k++) { const y = FY(k); ctx.fillStyle = CONC; ctx.fillRect(56, y, 104, 6); ctx.strokeStyle = CONC2; ctx.lineWidth = 1; ctx.strokeRect(56, y, 104, 6);
      ctx.fillStyle = '#c9ced9'; ctx.fillRect(151, y - 30, 8, 30); txt(ctx, String(k), 76, y - 9, SOFT, 15, 'center'); }
    // shaft, pit and guide rails
    ctx.fillStyle = '#e9ecf2'; ctx.fillRect(160, 184, 122, 324); ctx.strokeStyle = '#b5bac8'; ctx.lineWidth = 2; ctx.strokeRect(160, 184, 122, 324);
    ctx.fillStyle = CONC; ctx.fillRect(160, 502, 122, 6);
    [164, 232, 242, 274].forEach(x => line(ctx, x, 186, x, 502, STEEL, 2));
    // a floor magnet on the rail at every floor; it glows while the car's sensor is beside it
    for (let k = 0; k <= 7; k++) { const y = FY(k) - 20, g = cl(1 - Math.abs(cy - FY(k)) / 10, 0, 1);
      if (g > 0) { ctx.fillStyle = 'rgba(242,193,78,' + (0.45 * g).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(236, y + 5, 9, 11, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = g > 0 ? 'rgb(' + Math.round(138 + 104 * g) + ',' + Math.round(143 + 50 * g) + ',' + Math.round(168 - 90 * g) + ')' : '#8a8fa8'; ctx.fillRect(234, y, 5, 10); }
    // machine room on top
    ctx.fillStyle = '#f6f4ee'; ctx.fillRect(140, 114, 330, 64); ctx.strokeStyle = '#b5bac8'; ctx.lineWidth = 2; ctx.strokeRect(140, 114, 330, 64);
    ctx.fillStyle = CONC; ctx.fillRect(140, 178, 330, 6); ctx.fillStyle = '#e9ecf2'; ctx.fillRect(190, 178, 76, 6);
    // motor, its shaft to the sheave, and the encoder disk on the far end of the motor
    line(ctx, SHX, SHY, 292, SHY, DARK, 5);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 290, 128, 48, 36, 6); ctx.fill(); ctx.fillStyle = DARK; [298, 308, 318, 328].forEach(x => ctx.fillRect(x, 128, 3, 36));
    line(ctx, 338, SHY, 352, SHY, DARK, 4);
    circ(ctx, 352, SHY, 12, '#e8ebf3', DARK, 2); for (let k = 0; k < 10; k++) { const a = ang + k * TAU / 10; ctx.save(); ctx.translate(352 + 9 * Math.cos(a), SHY + 9 * Math.sin(a)); ctx.rotate(a); ctx.fillStyle = DARK; ctx.fillRect(-2, -1.4, 4, 2.8); ctx.restore(); }
    ctx.fillStyle = '#2f3445'; ctx.fillRect(348, 128, 8, 7);
    // wire from the encoder to the controller: pulses travel along it only while the sheave turns
    line(ctx, 356, 131, 400, 131, '#4a4f63', 2);
    for (let k = 0; k < 5; k++) { const x = 358 + fr(k / 5 + ang * 0.35) * 40; dot(ctx, x, 131, ORG, 2.6); }
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 400, 122, 56, 48, 6); ctx.fill(); [0, 1, 2].forEach(k => { ctx.fillStyle = ['#7dc27a', '#5fa8e0', '#f2c14e'][k]; ctx.fillRect(410 + k * 14, 132, 8, 4); });
    ctx.fillStyle = '#4a4f63'; [0, 1, 2].forEach(k => ctx.fillRect(410, 143 + k * 7, 32, 3));
    // the controller's status light breathes slowly all the time (one breath every 2.5 s, the same in every round)
    circ(ctx, 450, 164, 3, 'rgba(125,194,122,' + (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * TAU / 2.5))).toFixed(2) + ')');
    // ropes: car side down at x 198, counterweight side down at x 258, wrapped over the top of the sheave
    const ropes = (x0, y0, x1, y1) => [-2.5, 0, 2.5].forEach(d => line(ctx, x0 + d, y0, x1 + d, y1, ROPE, 1.4));
    ropes(CRX, SHY, CRX, cy - CARH - 6); ropes(WRX, SHY, WRX, wy - 4);
    // traction sheave: grooved rim, spokes turning with the rope
    circ(ctx, SHX, SHY, SHR, '#dfe3ec', DARK, 3); circ(ctx, SHX, SHY, SHR - 5, null, '#b5bac8', 1.5);
    for (let k = 0; k < 5; k++) { const a = ang + k * TAU / 5; line(ctx, SHX + 6 * Math.cos(a), SHY + 6 * Math.sin(a), SHX + (SHR - 6) * Math.cos(a), SHY + (SHR - 6) * Math.sin(a), DARK, 3); }
    circ(ctx, SHX, SHY, 6, DARK); ctx.strokeStyle = ROPE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(SHX, SHY, SHR, Math.PI, TAU); ctx.stroke();
    // counterweight: a frame with filler plates
    ctx.fillStyle = CWC; ctx.fillRect(WXL, wy, WXR - WXL, WH); ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 2; ctx.strokeRect(WXL, wy, WXR - WXL, WH);
    for (let k = 1; k < 6; k++) line(ctx, WXL + 2, wy + k * 6, WXR - 2, wy + k * 6, '#5d6475', 1); line(ctx, WRX, wy - 4, WRX, wy, ROPE, 3);
    // the car: crosshead, cabin with doors, riders, and the floor sensor on its side
    const top = cy - CARH; line(ctx, CXL + 4, top - 6, CXR - 4, top - 6, DARK, 4); line(ctx, CXL + 6, top - 6, CXL + 6, top, DARK, 2); line(ctx, CXR - 6, top - 6, CXR - 6, top, DARK, 2);
    ctx.fillStyle = CARC; ctx.fillRect(CXL, top, CXR - CXL, CARH); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(CXL, top, CXR - CXL, CARH);
    const n = o.riders || 0; for (let i = 0; i < n; i++) person(ctx, CXL + (i + 1) * (CXR - CXL) / (n + 1), cy - 2, 24, SHIRT[i % SHIRT.length]);
    line(ctx, CXL + 1, top + 2, CXL + 1, cy - 2, '#9aa1b2', 2);
    ctx.fillStyle = '#2f3445'; ctx.fillRect(CXR, cy - 22, 4, 8);
    return { f, cy, ang, wy }; };

  /* ---- slider readouts: they show only the student's own value, in neutral colours ---- */
  const bar = (ctx, x, y0, Hh, val, max, marks) => { const h = cl(val, 0, max) / max * Hh;
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y0 - Hh, 40, Hh); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 2; ctx.strokeRect(x, y0 - Hh, 40, Hh);
    ctx.fillStyle = 'rgba(123,92,255,.45)'; ctx.fillRect(x + 2, y0 - h, 36, h);
    marks.forEach(m => { const y = y0 - m / max * Hh; line(ctx, x + 40, y, x + 48, y, '#4a4f63', 2); txt(ctx, String(m), x + 54, y + 5, SOFT, 14); }); };
  const meter = (ctx, x, y, R, val, max, marks, unit, nt = 10) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 3; ctx.stroke();
    for (let k = 0; k <= nt; k++) { const a = Math.PI + k / nt * Math.PI, big = marks.includes(k * max / nt); line(ctx, x + (R - (big ? 13 : 7)) * Math.cos(a), y + (R - (big ? 13 : 7)) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), '#4a4f63', 2); }
    marks.forEach(m => { const a = Math.PI + m / max * Math.PI; txt(ctx, String(m), x + (R - 27) * Math.cos(a), y + (R - 30) * Math.sin(a) + (Math.abs(Math.cos(a)) > 0.9 ? -8 : 10), SOFT, 14, 'center'); });
    const a = Math.PI + cl(val, 0, max) / max * Math.PI; line(ctx, x, y, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 6); txt(ctx, unit, x, y + 24, SOFT, 15, 'center'); };
  const stopwatch = (ctx, x, y, R, val, max, marks) => { const t = now(); circ(ctx, x, y, R, '#fff', '#4a4f63', 4); ctx.fillStyle = '#4a4f63'; U.rr(ctx, x - 9, y - R - 16, 18, 12, 3); ctx.fill();
    const a0 = -Math.PI / 2, a1 = a0 + cl(val, 0, max) / max * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.20)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 5, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 16; k++) { const a = a0 + k / 16 * TAU; line(ctx, x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), '#4a4f63', 2); }
    marks.forEach(m => { const a = a0 + m / max * TAU; txt(ctx, String(m), x + (R - 24) * Math.cos(a), y + (R - 24) * Math.sin(a) + 5, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (R - 14) * Math.cos(a1), y + (R - 14) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5);
    // a small seconds tick that runs all the time (the same for every value)
    const b = a0 + fr(t / 4) * TAU; line(ctx, x, y, x + 16 * Math.cos(b), y + 16 * Math.sin(b), '#9aa0b5', 2); txt(ctx, 's', x, y + R + 22, SOFT, 15, 'center'); };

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
  // R1: close-up of the slotted encoder disk and its light gate; the bar shows the pulse count set
  const r1 = (ctx, v) => { const s = shaft(ctx, { riders:2 }); tag(ctx, 'traction sheave', 206, 126, 132, 132, 'l', 72);
    data(ctx, ['C = 1.6 m', 'n = 1000', 'h = 3.2 m']);
    const x = 612, y = 404, R = 56; circ(ctx, x, y, R, '#eef0f5', DARK, 3);
    for (let k = 0; k < 36; k++) { const a = s.ang + k * TAU / 36; ctx.save(); ctx.translate(x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a)); ctx.rotate(a); ctx.fillStyle = '#4a4f63'; ctx.fillRect(-4, -2.2, 8, 4.4); ctx.restore(); }
    circ(ctx, x, y, 14, '#c9cfdc', DARK, 2); dot(ctx, x, y, DARK, 4);
    // light gate across the slot ring at the top, and the square pulse train leaving it
    ctx.fillStyle = '#2f3445'; ctx.fillRect(x - 9, y - R - 12, 18, 8); ctx.fillRect(x - 9, y - R + 14, 18, 6); line(ctx, x, y - R - 4, x, y - R + 14, 'rgba(255,90,60,.55)', 2);
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); const ph = s.ang * 36 / TAU;
    for (let px = 0; px <= 84; px += 2) { const q = fr(ph - px / 12) < 0.5 ? 0 : 1, yy = y - R - 30 - q * 12; px ? ctx.lineTo(x + 12 + px, yy) : ctx.moveTo(x + 12, yy); } ctx.stroke();
    tag(ctx, 'encoder', x - 40, y + 40, 548, 488, 'l', 90);
    bar(ctx, 800, 476, 220, v, 4000, [0, 1000, 2000, 3000, 4000]); };
  // R2: the lift's button panel lights the floor set on the slider
  const r2 = (ctx, v) => { shaft(ctx, { riders:2 });
    data(ctx, ['n = 8000', 'd = 1.6 mm', 'h = 3.2 m']);
    ctx.fillStyle = '#d7dbe5'; U.rr(ctx, 770, 222, 130, 266, 14); ctx.fill(); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2; ctx.stroke();
    const pick = Math.round(cl(v, 0, 7));
    for (let k = 0; k <= 7; k++) { const bx = 805 + (k % 2) * 60, by = 452 - Math.floor(k / 2) * 62, on = k === pick;
      circ(ctx, bx, by, 21, on ? 'rgba(123,92,255,.25)' : '#f4f5fa', on ? VIO : '#8a8fa8', on ? 4 : 2); txt(ctx, String(k), bx, by + 7, on ? VIO : INK, 19, 'center'); } };
  // R3: the counterweight's filler plates; the stack grows with the mass set (100 kg a plate)
  const r3 = (ctx, v) => { shaft(ctx, { riders:0 }); tag(ctx, 'counterweight', 270, 300, 300, 300, 'r', 100);
    data(ctx, [T('elevator car') + ': 1000 kg', T('rated load') + ': 800 kg', '45 %']);
    const x = 820, y0 = 476, Hh = 210, m = cl(v, 0, 3000), full = Math.floor(m / 100), part = m / 100 - full, ph = Hh / 30;
    line(ctx, x - 6, y0 + 4, x - 6, y0 - Hh - 10, DARK, 4); line(ctx, x + 66, y0 + 4, x + 66, y0 - Hh - 10, DARK, 4); line(ctx, x - 8, y0 + 4, x + 68, y0 + 4, DARK, 4);
    for (let k = 0; k < full; k++) { ctx.fillStyle = k % 2 ? '#8a90a0' : '#9aa1b2'; ctx.fillRect(x - 2, y0 - (k + 1) * ph, 64, ph - 0.6); }
    if (part > 0.01) { ctx.fillStyle = '#b9bfcc'; ctx.fillRect(x - 2, y0 - full * ph - part * ph, 64, part * ph); }
    [0, 1000, 2000, 3000].forEach(mm => { const y = y0 - mm / 3000 * Hh; line(ctx, x - 16, y, x - 8, y, '#4a4f63', 2); txt(ctx, mm + ' kg', x - 20, y + 5, SOFT, 14, 'right'); }); };
  // R4: a close-up of the two sides over the sheave; the arrow under the car shows the imbalance set
  const r4 = (ctx, v) => { shaft(ctx, { riders:6 });
    const sx = 640, sy = 280, R = 36; circ(ctx, sx, sy, R, '#dfe3ec', DARK, 3); dot(ctx, sx, sy, DARK, 6);
    ctx.strokeStyle = ROPE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, sy, R, Math.PI, TAU); ctx.stroke();
    line(ctx, sx - R, sy, sx - R, 352, ROPE, 3); line(ctx, sx + R, sy, sx + R, 352, ROPE, 3);
    ctx.fillStyle = CARC; ctx.fillRect(572, 352, 64, 64); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(572, 352, 64, 64);
    for (let i = 0; i < 4; i++) person(ctx, 580 + i * 16, 412, 26, SHIRT[i]);
    ctx.fillStyle = CWC; ctx.fillRect(644, 352, 64, 64); ctx.strokeStyle = '#3f4456'; ctx.strokeRect(644, 352, 64, 64);
    txt(ctx, '1800 kg', 604, 438, INK, 15, 'center'); txt(ctx, '1360 kg', 676, 438, INK, 15, 'center');
    tag(ctx, 'elevator car', 572, 370, 560, 345, 'l', 80); tag(ctx, 'counterweight', 708, 370, 720, 345, 'r', 110);
    const L = cl(v, 0, 1000) / 1000 * 60; if (L > 3) arrow(ctx, 604, 448, 604, 448 + L, RED, 4); };
  // R5: the motor in the machine room; the meter shows the power set
  const r5 = (ctx, v) => { shaft(ctx, { riders:6 }); tag(ctx, 'motor', 314, 162, 486, 206, 'r', 90);
    data(ctx, ['Δm = 440 kg', 'v = 1 m/s', 'g = 10 m/s²']); meter(ctx, 810, 450, 82, v, 10, [0, 5, 10], 'kW'); };
  // R6: inside the car, a rider on a bathroom scale; the dial shows the reading set
  const r6 = (ctx, v) => { shaft(ctx, { riders:1 });
    data(ctx, ['m = 60 kg', 'a = 1 m/s²', 'g = 10 m/s²']);
    ctx.fillStyle = CARC; ctx.fillRect(566, 312, 132, 178); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(566, 312, 132, 178);
    line(ctx, 632, 312, 632, 300, ROPE, 3); line(ctx, 572, 300, 692, 300, DARK, 5);
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 606, 468, 54, 12, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    person(ctx, 633, 468, 140, '#5fa8e0');
    arrow(ctx, 716, 470, 716, 380, ORG, 4); txt(ctx, 'a', 726, 430, ORG, 18);
    tag(ctx, 'bathroom scale', 612, 476, 556, 500, 'l', 90);
    meter(ctx, 846, 470, 78, v, 1200, [0, 600, 1200], 'N', 12); };
  // R7: the plain shaft, with the encoder and the floor magnets labelled
  const r7 = ctx => { shaft(ctx, { riders:2 }); tag(ctx, 'encoder', 352, 158, 300, 216, 'r', 110); tag(ctx, 'floor magnet', 239, FY(6) - 15, 300, 272, 'r', 110); };
  // R8: the stopwatch shows the time set
  const r8 = (ctx, v) => { shaft(ctx, { riders:3 }); data(ctx, ['v = 2 m/s', 'a = 1 m/s²']); stopwatch(ctx, 810, 380, 76, v, 8, [0, 2, 4, 6]); };

  /* ================= H132 · The smart elevator ================= */
  G('w-civil')('H132', 'hselevator', '🛗', 'Smart Elevator', 'The Elevator: pulses × (C ÷ n), P = Δm g v, N = m(g + a)',
    'An elevator (lift) car hangs on steel ropes that run over a grooved <b>traction sheave</b> turned by a motor. On the other side of the sheave hangs a <b>counterweight</b>, usually as heavy as the empty car plus 40 to 50 % of the rated load, so the motor only has to lift the <b>difference</b> between the two sides. An <b>encoder</b> sends a fixed number of pulses for every turn, so each pulse means the car has moved a fixed distance: <b>distance per pulse = circumference ÷ pulses per turn</b>. The controller adds up the pulses to know the car\'s height, and its floor is <b>height ÷ floor height</b>. Ropes stretch under load and can creep on the sheave, so a sensor on the car reads a <b>magnet at every floor</b> and the controller corrects its count there. At a steady speed v the motor supplies <b>P = Δm × g × v</b>, where Δm is the mass difference between the two sides. While the car speeds up upward, the floor must push a rider with <b>N = m(g + a)</b>, so they feel heavier; for comfort a is kept near 1 m/s², and the time to reach full speed is <b>t = v ÷ a</b>.',
    'distance per pulse = C ÷ n      pulses = distance ÷ distance per pulse      floor = height ÷ floor height      counterweight = car + 0.45 × rated load      P = Δm × g × v      N = m(g + a)      t = v ÷ a',
    'Use one unit for lengths: 1.6 mm = 0.0016 m. The counterweight cancels the car and part of the load, so the motor only lifts the difference. Speeding up upward adds m × a to the rider\'s weight mg.',
    'Stand on a bathroom scale in an elevator, with an adult, and watch the reading as the car starts upward, cruises and stops: it rises, returns to normal, then dips. Count the seconds between two floors and estimate the speed from about 3 m per floor.',
    [ pic('Pulses per floor', 'The traction sheave has a circumference of <b>1.6 m</b>, and its encoder sends <b>1000 pulses</b> for every turn. Find the distance the car moves for each pulse, then set how many pulses the controller counts for one floor of <b>3.2 m</b>.', 2000, [0, 4000, 50, 'pulses per floor'],
        'Distance per pulse = 1.6 m ÷ 1000 = 0.0016 m = 1.6 mm. Pulses for one floor = 3.2 m ÷ 0.0016 m = 2000 pulses.', r1),
      pic('Which floor?', 'Each pulse means <b>1.6 mm</b> of travel, and each floor is <b>3.2 m</b> high. The car starts at the ground floor (floor <b>0</b>) and the controller counts <b>8000 pulses</b> upward. Set the floor the car has reached.', 4, [0, 7, 1, 'floor number'],
        'Height = 8000 × 1.6 mm = 12 800 mm = 12.8 m. Floor = 12.8 ÷ 3.2 = 4, so the car is at floor 4.', r2),
      pic('Counterweight', 'An empty car has a mass of <b>1000 kg</b> and its rated load is <b>800 kg</b>. The counterweight is made equal to the car plus <b>45 %</b> of the rated load. Set its mass in kg.', 1360, [0, 3000, 10, 'counterweight (kg)'],
        'Counterweight = 1000 + 0.45 × 800 = 1000 + 360 = 1360 kg. It balances the car exactly when the car carries 360 kg, a typical load.', r3),
      pic('Full car', 'A full car with its rated load has a mass of <b>1800 kg</b>, and the counterweight is <b>1360 kg</b>. Set the imbalance the motor must hold, in kg.', 440, [0, 1000, 10, 'imbalance (kg)'],
        'Imbalance = 1800 − 1360 = 440 kg on the car side. Without a counterweight the motor would have to hold all 1800 kg.', r4),
      pic('Motor power', 'The full car is <b>440 kg</b> heavier than the counterweight and rises at a steady <b>1 m/s</b>. Set the power the motor must supply to lift this difference, in kW (g = 10 m/s², ignore friction).', 4.4, [0, 10, 0.1, 'lift motor power (kW)'],
        'P = Δm × g × v = 440 × 10 × 1 = 4400 W = 4.4 kW. Lifting the whole 1800 kg car with no counterweight would need 18 kW.', r5),
      pic('Feeling heavier', 'A rider of <b>60 kg</b> stands on a bathroom scale while the car speeds up upward at <b>1 m/s²</b>. Set the force the scale pushes up on the rider, in newtons (g = 10 m/s²).', 660, [0, 1200, 10, 'apparent weight (N)'],
        'N − mg = ma, so N = m(g + a) = 60 × (10 + 1) = 660 N. Standing still the scale reads 600 N, so the rider feels 60 N heavier while the car speeds up.', r6),
      chp('Why floor magnets?', 'The controller already counts encoder pulses, yet a sensor on the car also reads a <b>magnet at every floor</b>. Why are the magnets needed?', ['Magnets hold the car level with each floor', 'Ropes stretch and slip, so counts drift', 'The encoder only counts while going up', 'Magnets slow the car down before a stop'], 2,
        'The pulses measure the turning of the sheave, not the car itself. Ropes stretch with the load and can creep a little on the sheave, so the count slowly drifts from the true position. At each floor the magnet tells the controller exactly where the car is, and the count is corrected.', r7),
      pic('Smooth start', 'For comfort the car speeds up at <b>1 m/s²</b> until it reaches its full speed of <b>2 m/s</b>. Set how long the speeding up takes, in seconds.', 2, [0, 8, 0.1, 'time to full speed (s)'],
        't = v ÷ a = 2 ÷ 1 = 2 s. In that time the car covers ½ × 1 × 2² = 2 m, less than one floor.', r8) ]);
})();

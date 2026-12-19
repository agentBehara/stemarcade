/* ================= HIGH SCHOOL · Real world · EV brakes: regen and hydraulics (syllabus topic H105) =================
   An original schematic of blended braking in an electric car: the car in side view with a cut-away showing the
   rear traction motor and the battery under the floor (energy dots flow motor → battery while it brakes and
   battery → motor while it speeds up again), the hydraulic brakes (pedal, master cylinder and reservoir, brake line,
   ABS unit, a caliper cut open with its piston and pads around an edge-on disc), a wheel with its 48-tooth ABS tone
   ring and wheel-speed sensor feeding a scope, and a wheel with a glowing disc giving off heat.
   Eight rounds: kinetic energy ½mv², energy recovered by regen, why regen alone can't do an emergency stop,
   Pascal's principle in the brake lines (p = F ÷ A), stopping distance v² ÷ 2a, wheel speed from tone-ring pulses,
   why ABS pulses the brakes, and the temperature rise of the discs (Q = mcΔT).
   Motion runs on fixed demo loops from the given data (a 6 s brake-and-pull-away loop, a 4 s pedal press); the
   student's value only moves a bar, an arrow, a needle, a cone and a thermometer, and nothing marks the right value.
   Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · EV Brakes';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', STEEL = '#c9cfdc', TYRE = '#2f3445', FLUID = '#e0a93a', BODY = 'rgba(214,226,242,.92)', CUT = 'rgba(214,226,242,.55)';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6, lw = 2) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // dots placed along a polyline every `gap` px, shifted by `off` px (positive = towards the last point)
  const along = (ctx, pts, off, col, gap = 22, R = 3.4) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    const o = ((off % gap) + gap) % gap;
    for (let s = o; s < L; s += gap) { let d = s, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const k = seg[i] ? d / seg[i] : 0;
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, col, R); } };
  // a part label with a leader line; long labels (in any language) wrap onto two lines
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 130) => {
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const tw = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore();
    const x0 = side === 'r' ? lx : lx - tw, x1 = x0 + tw, ax = px < x0 ? x0 - 4 : px > x1 ? x1 + 4 : (x0 + x1) / 2, ay = px >= x0 - 4 && px <= x1 + 4 ? (py < ly ? ly - 16 : ly + 16 * rows.length - 10) : ly - 5;
    line(ctx, px, py, ax, ay, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));

  // four-way choice: picture on the left, option boxes on the right.
  // A long option first shrinks on one line down to 17 px, then wraps onto two lines (17 px and smaller only if still needed).
  const wrapRows = (ctx, s, maxW) => { const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); return rows; };
  const fitRows = (ctx, s, maxW) => { for (let size = 20; size >= 17; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) return { size, rows:[s] }; }
    for (let size = 17; size >= 12; size--) { ctx.font = FONT(size); const rows = wrapRows(ctx, s, maxW); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= maxW)) return { size, rows }; }
    ctx.font = FONT(12); return { size:12, rows:wrapRows(ctx, s, maxW) }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 44, col, 20); ctx.save(); const f = fitRows(ctx, T(o), 350); ctx.restore();
      const lh = f.size + 4, y0 = y + 37 - (f.rows.length - 1) * lh / 2 + f.size * 0.35;
      f.rows.forEach((s, j) => txt(ctx, s, 568, y0 + j * lh, col, f.size)); }); };
    return r; };

  /* ---- the 6 s demo loop: brake to a stop (0 … 0.55), wait (… 0.7), pull away again (… 1) ----
     sp = speed as a fraction of the cruising speed; dist = distance driven, in seconds at full speed (continuous for ever). */
  const LOOP = 6, KA = 0.55, KB = 0.7;
  const drive = t => { const n = Math.floor(t / LOOP), u = t / LOOP - n, D = LOOP * (KA / 2 + (1 - KB) / 2);
    let sp, d, ph;
    if (u < KA) { sp = 1 - u / KA; d = LOOP * (u - u * u / (2 * KA)); ph = 'brake'; }
    else if (u < KB) { sp = 0; d = LOOP * KA / 2; ph = 'stop'; }
    else { const x = (u - KB) / (1 - KB); sp = x * x * (3 - 2 * x); d = LOOP * (KA / 2 + (1 - KB) * (x * x * x - x * x * x * x / 2)); ph = 'go'; }
    return { sp, dist:n * D + d, ph, u }; };
  const PXS = 140;   // road speed on screen at full speed, px/s

  /* ---- road with lane dashes moving under the car ---- */
  const road = (ctx, x0, x1, gy, off, wet = false) => { ctx.fillStyle = '#6b7080'; ctx.fillRect(x0, gy, x1 - x0, 26); line(ctx, x0, gy, x1, gy, '#4a4f5f', 3);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, gy, x1 - x0, 26); ctx.clip(); const span = 70, o = ((off % span) + span) % span;
    for (let x = x0 - span - o + span; x < x1 + span; x += span) { ctx.fillStyle = '#f2f3f7'; ctx.fillRect(x, gy + 11, 36, 4); }
    if (wet) for (let k = 0; k < 8; k++) { const x = x0 + ((k * 61 - off * 1.0) % (x1 - x0) + (x1 - x0)) % (x1 - x0); ctx.fillStyle = 'rgba(160,200,240,.55)'; ctx.beginPath(); ctx.ellipse(x, gy + 5 + (k % 3) * 6, 16, 2.5, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); };

  /* ---- a wheel in side view: tyre, rim, disc (glow 0…1), spokes turned by ang, caliper fixed at the top-back ---- */
  const wheel = (ctx, x, y, R, ang, glow = 0) => { circ(ctx, x, y, R, TYRE); circ(ctx, x, y, R * 0.66, STEEL, '#8a90a2', 1.5);
    circ(ctx, x, y, R * 0.5, '#b4bac8'); if (glow > 0.01) circ(ctx, x, y, R * 0.5, 'rgba(255,110,30,' + (0.15 + 0.55 * glow).toFixed(2) + ')');
    ctx.fillStyle = '#c0504d'; ctx.save(); ctx.translate(x, y); ctx.rotate(-2.3); U.rr(ctx, R * 0.3, -R * 0.16, R * 0.26, R * 0.32, 3); ctx.fill(); ctx.restore();
    for (let k = 0; k < 5; k++) { const a = ang + k * TAU / 5; line(ctx, x + R * 0.12 * Math.cos(a), y + R * 0.12 * Math.sin(a), x + R * 0.62 * Math.cos(a), y + R * 0.62 * Math.sin(a), '#7d8496', R * 0.12); }
    circ(ctx, x, y, R * 0.14, DARK); };

  /* ---- the car in side view, facing right. x = rear bumper, gy = ground, s = scale.
     o.ang wheel angle, o.cut show motor + battery, o.batt battery level 0…1, o.glow disc glow, o.brake brake lights,
     o.flow: +1 energy dots motor → battery (regen), −1 battery → motor (driving), 0 none; o.n dots spacing. ---- */
  const RW = 34;
  const car = (ctx, x, gy, s, o = {}) => { const X = px => x + px * s, Y = py => gy - py * s;
    const body = [[6, 40], [6, 76], [24, 90], [112, 100], [152, 138], [262, 140], [318, 100], [370, 90], [380, 64], [378, 40]];
    ctx.fillStyle = o.cut ? CUT : BODY; ctx.strokeStyle = '#59617a'; ctx.lineWidth = 3; ctx.beginPath(); body.forEach(([a, b], i) => i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(120,160,210,.55)'; ctx.beginPath(); [[124, 100], [158, 132], [206, 132], [206, 100]].forEach(([a, b], i) => i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))); ctx.closePath(); ctx.fill();
    ctx.beginPath(); [[216, 100], [216, 132], [258, 132], [304, 100]].forEach(([a, b], i) => i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))); ctx.closePath(); ctx.fill();
    line(ctx, X(212), Y(98), X(212), Y(44), 'rgba(89,97,122,.5)', 2);
    // lights: head light always soft; brake lights brighter while braking
    ctx.fillStyle = '#ffe9a8'; U.rr(ctx, X(366), Y(84), 12 * s, 10 * s, 3); ctx.fill();
    ctx.fillStyle = o.brake ? '#ff3b30' : '#a8423c'; U.rr(ctx, X(4), Y(82), 10 * s, 12 * s, 3); ctx.fill();
    if (o.brake) { ctx.fillStyle = 'rgba(255,60,48,.22)'; ctx.beginPath(); ctx.ellipse(X(4), Y(76), 16 * s, 12 * s, 0, 0, TAU); ctx.fill(); }
    // wheel wells
    [82, 300].forEach(wx => { ctx.fillStyle = '#3a3f4f'; ctx.beginPath(); ctx.arc(X(wx), Y(RW), (RW + 6) * s, Math.PI, TAU); ctx.fill(); });
    if (o.cut) { // battery cells under the floor and the rear motor with its inverter
      const bx = X(124), by = Y(48), bw = 138 * s, bh = 16 * s; box(ctx, bx, by, bw, bh, '#eef1f6', '#4a5064', 3, 2);
      for (let k = 0; k < 6; k++) { const cx = bx + 3 * s + k * (bw - 6 * s) / 6, cw = (bw - 6 * s) / 6 - 3 * s; ctx.fillStyle = '#cfe7d6'; ctx.fillRect(cx, by + 3 * s, cw, bh - 6 * s);
        ctx.fillStyle = '#4fae6a'; const f = clamp(o.batt == null ? 0.6 : o.batt); ctx.fillRect(cx, by + 3 * s + (bh - 6 * s) * (1 - f), cw, (bh - 6 * s) * f); }
      box(ctx, X(104), Y(76), 40 * s, 26 * s, '#9aa1b2', '#4a5064', 5, 2); circ(ctx, X(124), Y(63), 8 * s, '#c9cfdc', '#4a5064', 1.5);
      line(ctx, X(124), Y(63), X(124) + 7 * s * Math.cos(o.ang || 0), Y(63) + 7 * s * Math.sin(o.ang || 0), '#4a5064', 2);
      line(ctx, X(82), Y(RW), X(110), Y(54), '#7d8496', 5 * s);
      const path = [[X(110), Y(58)], [X(140), Y(58)], [X(146), Y(44)], [X(258), Y(40)]];
      if (o.flow) along(ctx, o.flow > 0 ? path : path.slice().reverse(), now() * 60, o.flow > 0 ? '#2e9e57' : '#e08a22', 20, 3.6 * s);
    }
    wheel(ctx, X(82), Y(RW), RW * s, o.ang || 0, o.glow || 0); wheel(ctx, X(300), Y(RW), RW * s, o.ang || 0, o.glow || 0);
    return { X, Y }; };

  /* ---- a vertical bar gauge with ticks (the student's value fills it; no target mark) ---- */
  const gauge = (ctx, x, y, w, h, v, max, ticks, unit, col, battery = false) => {
    if (battery) box(ctx, x + w / 2 - 16, y - 12, 32, 14, '#c9cfdc', DARK, 4, 2);
    box(ctx, x, y, w, h, '#fff', DARK, 10, 3); const f = clamp(v / max);
    if (f > 0.005) { ctx.save(); U.rr(ctx, x + 4, y + 4, w - 8, h - 8, 7); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x + 4, y + h - 4 - (h - 8) * f, w - 8, (h - 8) * f); ctx.restore(); }
    ticks.forEach(u => { const yy = y + h - 4 - (h - 8) * u / max; line(ctx, x + w, yy, x + w + 9, yy, DARK, 2); txt(ctx, String(u), x + w + 14, yy + 5, SOFT, 14); });
    txt(ctx, unit, x + w / 2, y + h + 24, SOFT, 15, 'center'); };

  /* ---- round pictures ---- */
  // R1: the car cruising at a steady speed; the energy bar fills with the value set
  const r1 = (ctx, v) => { const t = now(), off = t * PXS, gy = 330;
    road(ctx, 20, 690, gy, off); car(ctx, 40, gy, 1, { ang:off / RW });
    for (let k = 0; k < 4; k++) { const ph = ((t * 1.1 + k * 0.27) % 1); ctx.strokeStyle = 'rgba(93,100,117,' + (0.5 * (1 - ph)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30 - ph * 20, 230 + k * 22); ctx.lineTo(10 - ph * 20 + 30, 230 + k * 22); ctx.stroke(); }
    arrow(ctx, 330, 168, 420, 168, BLU, 4); txt(ctx, 'v', 436, 174, BLU, 20);
    data(ctx, ['m = 1600 kg', 'v = 20 m/s'], 460, 240);
    gauge(ctx, 770, 214, 70, 250, v, 600, [0, 200, 400, 600], 'kJ', 'rgba(123,92,255,.55)'); };
  // R2: braking with the motor as a generator: energy dots run from the motor into the battery; the battery gauge shows the value set
  const r2 = (ctx, v) => { const d = drive(now()), gy = 330, off = d.dist * PXS;
    road(ctx, 20, 690, gy, off); car(ctx, 40, gy, 1, { ang:off / RW, cut:true, batt:0.55, brake:d.ph === 'brake', flow:d.ph === 'brake' ? 1 : d.ph === 'go' ? -1 : 0 });
    tag(ctx, 'motor', 164, 268, 40, 175, 'r'); tag(ctx, 'battery', 250, 287, 300, 384 + 6, 'r');
    data(ctx, ['KE = 320 kJ', T('regen') + ' 60 %'], 460, 240);
    gauge(ctx, 770, 214, 70, 250, v, 400, [0, 100, 200, 300, 400], 'kJ', 'rgba(70,150,110,.55)', true); };
  // R3: an emergency stop with a full battery: little regen, the discs glow
  const r3 = ctx => { const d = drive(now()), gy = 330, off = d.dist * PXS, b = d.ph === 'brake';
    road(ctx, 20, 500, gy, off); car(ctx, 50, gy, 1.05, { ang:off / RW, cut:true, batt:1, brake:b, glow:b ? 0.35 + 0.6 * d.sp : 0.12, flow:b ? 1 : 0 });
    tag(ctx, 'battery', 230, 285, 250, 390, 'r'); tag(ctx, 'disc', 136, 294, 60, 390, 'r'); tag(ctx, 'motor', 180, 264, 60, 180, 'r');
    data(ctx, ['m = 1600 kg', 'a = 8 m/s²'], 60, 440, VIO, 18); data(ctx, ['v = 20 m/s', T('regen') + ' ≤ 60 kW'], 260, 440, VIO, 18); };

  // R4: pedal → master cylinder → brake line → ABS unit → caliper; the fluid moves with the piston on a 4 s press loop.
  // The force arrow on the pad is drawn from the value set, on the same scale as the 400 N input arrow (0.05 px per N).
  const r4 = (ctx, v) => { const t = now(), press = 0.5 - 0.5 * Math.cos(TAU * t / 4);
    // pedal and push rod
    const th = 0.12 + 0.12 * press, px = 60, py = 140, ax = px + 70 * Math.sin(th), ay = py + 70 * Math.cos(th), fx = px + 200 * Math.sin(th), fy = py + 200 * Math.cos(th);
    line(ctx, px, py, fx, fy, '#4a5064', 7); box(ctx, fx - 22, fy - 4, 44, 12, '#4a5064', null, 4); circ(ctx, px, py, 8, STEEL, DARK, 2);
    const pist = 166 + 22 * press; line(ctx, ax, ay, pist, 210, '#7d8496', 5);
    arrow(ctx, 112, 186, 132, 186, RED, 3); txt(ctx, '400 N', 100, 176, RED, 15);
    // master cylinder (bore 28 px high) with reservoir
    box(ctx, 148, 194, 146, 32, '#eef0f5', DARK, 5, 2.5); ctx.fillStyle = FLUID; ctx.fillRect(pist + 10, 198, 290 - pist - 10, 24);
    box(ctx, pist, 197, 12, 26, '#8a90a2', '#4a5064', 2, 1.5);
    box(ctx, 206, 152, 54, 34, '#f5f7fb', DARK, 5, 2); ctx.fillStyle = 'rgba(224,169,58,.7)'; ctx.fillRect(209, 166, 48, 17); line(ctx, 233, 186, 233, 194, DARK, 4);
    // brake line through the ABS unit to the caliper
    const P1 = [[294, 210], [344, 210]], P2 = [[420, 214], [470, 214], [470, 305], [528, 305]];
    poly(ctx, P1, '#8a6a2a', 7); poly(ctx, P2, '#8a6a2a', 7); poly(ctx, P1, FLUID, 4); poly(ctx, P2, FLUID, 4);
    along(ctx, P1, press * 34, '#fff7e0', 17, 2.2); along(ctx, P2, press * 34, '#fff7e0', 17, 2.2);
    box(ctx, 344, 180, 76, 70, '#dfe3ec', DARK, 8, 2.5); for (let k = 0; k < 3; k++) { box(ctx, 354 + k * 21, 192, 14, 22, '#9aa1b2', '#4a5064', 3, 1.5); circ(ctx, 361 + k * 21, 232, 5, '#c0504d'); }
    // disc edge-on (vents slide down as it turns) and its hub
    const dx = 600, dw = 16; box(ctx, 612, 362, 70, 36, '#b4bac8', DARK, 6, 2); line(ctx, 682, 380, 700, 380, DARK, 6);
    const disc = (y0, y1) => { ctx.fillStyle = '#b4bac8'; ctx.fillRect(dx, y0, dw, y1 - y0); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(dx, y0, dw, y1 - y0);
      ctx.save(); ctx.beginPath(); ctx.rect(dx, y0, dw, y1 - y0); ctx.clip(); const vo = (t * 40) % 26; for (let y = 244 - 26 + vo; y < 516; y += 26) { ctx.fillStyle = '#8a90a2'; ctx.fillRect(dx + 4, y, dw - 8, 10); } ctx.restore(); };
    disc(244, 516);
    // caliper cut open around the top of the disc: big piston (60 px high) on the left, a pad either side of the disc
    box(ctx, 524, 262, 158, 92, '#c0504d', '#7a2f2c', 10, 2.5); ctx.fillStyle = '#fbeceb'; ctx.fillRect(532, 270, dx + dw + 18 - 532, 76); disc(262, 354);
    ctx.fillStyle = 'rgba(224,169,58,.75)'; ctx.fillRect(532, 278, 10 + 4 * press, 60);
    const sq = 2 * press; box(ctx, 542 + sq, 278, 40, 60, '#8a90a2', '#4a5064', 3, 1.5); box(ctx, 584 + sq, 282, 14, 52, '#5a4a3a', null, 2); box(ctx, dx + dw + 2, 282, 14, 52, '#5a4a3a', null, 2);
    // force on the pad from the value set
    const L = 0.05 * Math.max(0, v); if (L > 3) arrow(ctx, 598 - L, 250, 598, 250, RED, 3.5);
    tag(ctx, 'brake pedal', fx, fy + 8, 40, 400, 'r'); tag(ctx, 'master cylinder', 220, 226, 150, 280, 'r'); tag(ctx, 'ABS unit', 382, 250, 330, 300, 'r');
    tag(ctx, 'caliper', 560, 354, 470, 410, 'r'); tag(ctx, 'pad', 591, 334, 560, 452, 'r', 80); tag(ctx, 'disc', 616, 452, 640, 480, 'r', 80);
    data(ctx, ['F₁ = 400 N', 'A₁ = 4 cm²', 'A₂ = 20 cm²'], 712, 232, VIO, 18); };

  // R5: the car brakes along a scale in metres; on a 5 s loop it slows evenly to a stop at the cone set by the slider
  const r5 = (ctx, v) => { const t = now(), u = (t % 5) / 5, gy = 380, X = m => 190 + m * 11.5, s = 0.42, d = Math.max(0, v);
    const k = u < 0.7 ? u / 0.7 : 1, pos = d * (1 - (1 - k) * (1 - k)), alpha = u > 0.88 ? 1 - (u - 0.88) / 0.12 : 1;
    road(ctx, 20, 940, gy, 0);
    for (let m = 0; m <= 60; m += 5) { const major = m % 10 === 0; line(ctx, X(m), gy + 28, X(m), gy + (major ? 42 : 36), DARK, 2); if (major) txt(ctx, String(m), X(m), gy + 62, SOFT, 15, 'center'); }
    txt(ctx, 'm', X(60) + 22, gy + 62, SOFT, 15, 'center'); line(ctx, X(0), gy + 28, X(60), gy + 28, DARK, 2);
    // cone at the distance set
    const cx = X(clamp(d, 0, 60)); ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.moveTo(cx - 13, gy); ctx.lineTo(cx, gy - 36); ctx.lineTo(cx + 13, gy); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(cx - 7, gy - 20, 14, 5);
    ctx.save(); ctx.globalAlpha = alpha; const x = X(pos) - 380 * s; car(ctx, x, gy, s, { ang:pos * 11.5 / (RW * s), brake:k < 1 });
    const sp = 1 - k; if (sp > 0.03) arrow(ctx, X(pos) + 6, gy - 74, X(pos) + 6 + 70 * sp, gy - 74, BLU, 3.5); ctx.restore();
    data(ctx, ['v = 20 m/s', 'a = 8 m/s²'], 712, 232, VIO, 19); };

  // R6: a wheel with its 48-tooth tone ring turning slowly past the wheel-speed sensor; the pulses scroll across a scope.
  // The speed dial shows the value set.
  const NT = 48, RING = 0.12;   // demo turning rate on screen, turns per second
  const r6 = (ctx, v) => { const t = now(), cx = 200, cy = 318, a = TAU * RING * t, sa = -0.62;
    circ(ctx, cx, cy, 146, TYRE); circ(ctx, cx, cy, 112, STEEL, '#8a90a2', 2); circ(ctx, cx, cy, 92, '#b4bac8', DARK, 2);
    for (let k = 0; k < 8; k++) { const q = a + k * TAU / 8; circ(ctx, cx + 80 * Math.cos(q), cy + 80 * Math.sin(q), 4, '#8a90a2'); }
    circ(ctx, cx, cy, 64, '#d9dde6', DARK, 2);
    ctx.fillStyle = '#7d8496'; for (let k = 0; k < NT; k++) { const q = a + k * TAU / NT; ctx.save(); ctx.translate(cx + 60 * Math.cos(q), cy + 60 * Math.sin(q)); ctx.rotate(q); ctx.fillRect(-4, -2, 8, 4); ctx.restore(); }
    circ(ctx, cx, cy, 50, '#eef0f5', DARK, 2); circ(ctx, cx, cy, 20, DARK); for (let k = 0; k < 5; k++) { const q = a + k * TAU / 5; circ(ctx, cx + 34 * Math.cos(q), cy + 34 * Math.sin(q), 4.5, '#9aa1b2'); }
    // the sensor points at the teeth from outside the ring
    ctx.save(); ctx.translate(cx + 66 * Math.cos(sa), cy + 66 * Math.sin(sa)); ctx.rotate(sa); box(ctx, 0, -7, 46, 14, '#4a5064', null, 3); box(ctx, 46, -10, 18, 20, '#6b7184', null, 3); ctx.restore();
    const ex = cx + 130 * Math.cos(sa), ey = cy + 130 * Math.sin(sa); poly(ctx, [[ex, ey], [372, ey], [372, 387], [404, 387]], '#3f4456', 3);
    // radius marker
    arrow(ctx, cx, cy, cx - 146 * Math.cos(0.5), cy + 146 * Math.sin(0.5), '#e8ecf5', 2.5); txt(ctx, 'r', cx - 82, cy + 76, '#fff', 18);
    // scope: one pulse per tooth, scrolling at the rate the teeth pass the sensor
    const sx = 404, sy = 322, sw = 272, sh = 130; box(ctx, sx, sy, sw, sh, '#1f2433', null, 10);
    ctx.strokeStyle = '#3a4156'; ctx.lineWidth = 1; for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.moveTo(sx + k * sw / 6, sy + 6); ctx.lineTo(sx + k * sw / 6, sy + sh - 6); ctx.stroke(); }
    const per = 24, ph = (NT * RING * t * per) % per, hi = sy + 38, lo = sy + sh - 38; ctx.save(); ctx.beginPath(); ctx.rect(sx + 6, sy + 4, sw - 12, sh - 8); ctx.clip();
    ctx.strokeStyle = '#7de0a0'; ctx.lineWidth = 2.5; ctx.beginPath(); let first = true;
    for (let x0 = sx + 6 - per + ph; x0 < sx + sw; x0 += per) { const pts = [[x0, lo], [x0 + per * 0.5, lo], [x0 + per * 0.5, hi], [x0 + per, hi], [x0 + per, lo]];
      pts.forEach(([x, y]) => { if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }); }
    ctx.stroke(); ctx.restore();
    tag(ctx, 'tone ring', cx + 60 * Math.cos(2.2), cy + 60 * Math.sin(2.2), 40, 496, 'r'); tag(ctx, 'sensor', cx + 96 * Math.cos(sa), cy + 96 * Math.sin(sa), 316, 184, 'r');
    data(ctx, ['N = 48', 'f = 800 Hz'], 420, 250, VIO, 18); data(ctx, ['r = 0.3 m', 'π ≈ 3.14'], 566, 250, VIO, 18);
    // speed dial for the value set
    const dxc = 812, dyc = 372, R = 82; circ(ctx, dxc, dyc, R, '#fff', DARK, 3); const A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, ang = u => A0 + (A1 - A0) * u / 60;
    [0, 10, 20, 30, 40, 50, 60].forEach(u => { const q = ang(u); line(ctx, dxc + (R - 12) * Math.cos(q), dyc + (R - 12) * Math.sin(q), dxc + R * Math.cos(q), dyc + R * Math.sin(q), DARK, 2); txt(ctx, String(u), dxc + (R - 26) * Math.cos(q), dyc + (R - 26) * Math.sin(q) + 5, SOFT, 13, 'center'); });
    const q = ang(clamp(v, 0, 60)); line(ctx, dxc, dyc, dxc + (R - 34) * Math.cos(q), dyc + (R - 34) * Math.sin(q), RED, 3.5); dot(ctx, dxc, dyc, DARK, 5); txt(ctx, 'm/s', dxc, dyc + R * 0.6, SOFT, 14, 'center'); };

  // R7: a hard stop on a wet road: the wheel speed dips below the car speed and recovers again and again (ABS)
  const r7 = ctx => { const t = now(), d = drive(t), gy = 300, off = d.dist * PXS, b = d.ph === 'brake';
    const wob = b ? 0.22 * Math.sin(Math.PI * d.u / KA) * (0.5 - 0.5 * Math.cos(TAU * t / 0.9)) : 0;   // wheel lags the road a little, ABS pulses about once a second
    road(ctx, 20, 500, gy, off, true); car(ctx, 60, gy, 1, { ang:(off - wob * 60) / RW, brake:b, glow:b ? 0.25 + 0.25 * (0.5 + 0.5 * Math.cos(TAU * t / 0.9)) : 0.08 });
    // speed–time sketch: the car's speed falls steadily; the wheel's speed dips and recovers
    const gx0 = 60, gx1 = 480, gy0 = 360, gy1 = 486; line(ctx, gx0, gy1, gx1, gy1, DARK, 2); line(ctx, gx0, gy0 - 6, gx0, gy1, DARK, 2);
    const cs = x => gy0 + 8 + (gy1 - gy0 - 12) * x, saw = x => { const q = (x * 7) % 1; return q < 0.35 ? q / 0.35 : (1 - q) / 0.65; }, ws = x => Math.min(gy1, cs(x) + 26 * saw(x) * (1 - x * 0.6));
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx0, cs(0)); ctx.lineTo(gx1 - 10, cs(1)); ctx.stroke();
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 140; i++) { const x = i / 140, X = gx0 + (gx1 - 10 - gx0) * x; i ? ctx.lineTo(X, ws(x)) : ctx.moveTo(X, ws(x)); } ctx.stroke();
    const c = (t % 6) / 6, cxp = gx0 + (gx1 - 10 - gx0) * c; dot(ctx, cxp, cs(c), BLU, 5); dot(ctx, cxp, ws(c), ORG, 5);
    txt(ctx, T('car speed'), 300, gy0 + 4, BLU, 14); txt(ctx, T('wheel speed'), 300, gy0 + 22, ORG, 14); };

  // R8: a front wheel with a hot disc; heat leaves the disc as dots; the thermometer shows the rise set
  const r8 = (ctx, v) => { const t = now(), d = drive(t), cx = 230, cy = 318, a = d.dist * 1.2, g = clamp(v / 60);
    circ(ctx, cx, cy, 146, TYRE); circ(ctx, cx, cy, 112, STEEL, '#8a90a2', 2);
    circ(ctx, cx, cy, 96, '#b4bac8', DARK, 2); circ(ctx, cx, cy, 96, 'rgba(255,100,30,' + (0.12 + 0.5 * g).toFixed(2) + ')');
    for (let k = 0; k < 18; k++) { const q = a + k * TAU / 18, rr = 66 + (k % 3) * 9; circ(ctx, cx + rr * Math.cos(q), cy + rr * Math.sin(q), 4, '#7d8496'); }
    circ(ctx, cx, cy, 42, '#eef0f5', DARK, 2); circ(ctx, cx, cy, 14, DARK); for (let k = 0; k < 5; k++) { const q = a + k * TAU / 5; circ(ctx, cx + 28 * Math.cos(q), cy + 28 * Math.sin(q), 4.5, '#9aa1b2'); }
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.9); box(ctx, 70, -26, 40, 52, 'rgba(192,80,77,.92)', '#7a2f2c', 6, 2); ctx.restore();
    // heat dots drifting outward from the disc edge, on a fixed 2 s loop
    for (let k = 0; k < 20; k++) { const q = k * TAU / 20 + 0.13, ph = (t / 2 + k * 0.37) % 1, rr = 98 + 46 * ph; dot(ctx, cx + rr * Math.cos(q), cy + rr * Math.sin(q), 'rgba(255,120,40,' + (0.75 * (1 - ph)).toFixed(2) + ')', 3.2); }
    tag(ctx, 'disc', cx + 90 * Math.cos(2.4), cy + 90 * Math.sin(2.4), 30, 496, 'r'); tag(ctx, 'caliper', cx + 98 * Math.cos(-0.9), cy + 98 * Math.sin(-0.9), 420, 150, 'r');
    // thermometer: rise in °C from the value set
    const tx = 600, ty = 452, Y = c => ty - 16 - c * 3.9; box(ctx, tx - 10, ty - 270, 20, 270, '#fff', DARK, 10, 2); circ(ctx, tx, ty + 6, 17, RED, DARK, 2);
    ctx.fillStyle = RED; ctx.fillRect(tx - 4, Y(clamp(v, 0, 60)), 8, ty - Y(clamp(v, 0, 60)));
    [0, 20, 40, 60].forEach(c => { line(ctx, tx + 10, Y(c), tx + 18, Y(c), DARK, 2); txt(ctx, '+' + c, tx + 24, Y(c) + 5, SOFT, 14); }); txt(ctx, '°C', tx + 24, Y(60) - 22, SOFT, 14);
    data(ctx, ['KE = 320 kJ', '80 % → 4 discs'.replace('discs', T('discs')), 'm = 8 kg', 'c = 500 J/kg°C'], 700, 232, VIO, 18); };

  /* ================= H105 · EV brakes ================= */
  G('w-transport')('H105', 'hsevbrake', '🛑', 'EV Brakes', 'Blended Braking: KE = ½mv², p = F ÷ A, s = v² ÷ 2a',
    'An electric car brakes in two ways at once. The traction motor works as a <b>generator</b> (regenerative braking, or regen) and turns part of the car\'s kinetic energy <b>KE = ½mv²</b> back into charge in the battery. The <b>hydraulic brakes</b> do the rest: the pedal pushes a small piston in the master cylinder, making a pressure <b>p = F ÷ A</b> that the brake fluid carries to every caliper (Pascal\'s principle), where bigger pistons press the pads onto the discs with a bigger force. Friction turns that share of the energy into <b>heat</b> in the discs. Stopping from speed v at a steady deceleration a takes a distance <b>s = v² ÷ 2a</b> and a braking force <b>F = ma</b>. <b>ABS</b> reads every wheel\'s speed from a toothed tone ring and, when one wheel starts to lock, eases and reapplies its pressure many times a second so the tyre keeps rolling, gripping and steering.',
    'KE = ½mv²      E = efficiency × KE      p = F ÷ A      F₂ = p × A₂      s = v² ÷ (2a)      F = ma      P = Fv      turns per second = pulses ÷ teeth      v = 2πr × turns per second      Q = mcΔT',
    'Work in SI units: kg, m/s, m², J. 1 cm² = 0.0001 m², 1 kJ = 1000 J and 1 kWh = 3 600 000 J. Square the speed before halving.',
    'Join a small syringe to a bigger one with a tube, both full of water, and push the small one: the big plunger moves less but pushes harder, just like a master cylinder and a caliper. After a ride down a long hill, hold your hand near (not on) a bicycle\'s disc or rim: the energy of the ride has become heat.',
    [ pic('Kinetic energy', 'An electric car of mass <b>1600 kg</b> is driving at <b>20 m/s</b> (72 km/h). How much kinetic energy must the brakes take away to stop it? Set it in kJ.', 320, [0, 600, 10, 'kinetic energy (kJ)'],
        'KE = ½mv² = ½ × 1600 × 20² = ½ × 1600 × 400 = 320 000 J = 320 kJ. Forgetting to square the speed would give only 16 kJ.', r1),
      pic('Regen recovery', 'Stopping from 20 m/s, the car has <b>320 kJ</b> of kinetic energy. The motor brakes it as a generator and <b>60 %</b> of that energy ends up stored in the battery. How much energy is recovered, in kJ?', 192, [0, 320, 2, 'energy recovered (kJ)'],
        'Recovered energy = 0.60 × 320 kJ = 192 kJ. In battery units that is 192 000 ÷ 3 600 000 ≈ 0.053 kWh. The other 40 % (128 kJ) is lost as heat in the motor, the inverter and the battery.', r2),
      chp('Emergency stop', 'In an emergency stop from <b>20 m/s</b> at <b>8 m/s²</b>, the 1600 kg car needs F = ma = <b>12 800 N</b>, so at first the brakes must take in P = Fv = <b>256 kW</b>. The motor can regenerate at most about <b>60 kW</b>, and after a long downhill the battery is full. Why must the hydraulic brakes do most of the work?',
        ['Regen would lock the wheels', 'The discs store the energy for later', 'Regen power is capped; a full battery takes none', 'Regen only works below 5 m/s'], 3,
        'The motor and inverter can only handle about 60 kW, far less than the 256 kW of a hard stop, and a full battery cannot take any more charge. So the car blends: regen takes what it can and the friction brakes turn the rest into heat in the discs.', r3),
      pic('Pascal in the brake lines', 'The pedal and booster push the master cylinder piston with <b>400 N</b>. Its area is <b>4 cm²</b>. The brake fluid carries the same pressure to a caliper piston of <b>20 cm²</b>. With what force does that piston press the pad, in N?', 2000, [0, 4000, 50, 'caliper force (N)'],
        'p = F ÷ A = 400 ÷ 0.0004 m² = 1 000 000 Pa = 1 MPa. F = p × A = 1 000 000 × 0.0020 = 2000 N: 5 times the area gives 5 times the force (and the piston moves 5 times less).', r4),
      pic('Stopping distance', 'The car is at <b>20 m/s</b> when the driver brakes hard, and the blended brakes slow it at <b>8 m/s²</b>. Set the braking distance in metres (ignore the reaction time).', 25, [0, 60, 0.5, 'stopping distance (m)'],
        's = v² ÷ (2a) = 20² ÷ (2 × 8) = 400 ÷ 16 = 25 m. Twice the speed would need 4 times the distance: 100 m.', r5),
      pic('ABS wheel-speed sensor', 'Each wheel has a <b>48-tooth</b> tone ring, and the ABS sensor counts <b>800 pulses per second</b> as the teeth pass. The wheel radius is <b>0.3 m</b>. How fast is this tyre moving over the road, in m/s (π ≈ 3.14)?', 31.4, [0, 60, 0.2, 'wheel speed (m/s)'],
        '800 ÷ 48 ≈ 16.67 turns per second (1000 rpm). v = 2πr × turns per second = 2 × 3.14 × 0.3 × 16.67 ≈ 31.4 m/s (about 113 km/h). The ECU compares all four wheels: one slowing much faster than the others is about to lock.', r6),
      chp('Why ABS pulses', 'On a wet road the driver stamps on the brake. The ABS unit sees one wheel slowing far faster than the car, so it <b>eases and reapplies</b> that wheel\'s brake pressure many times a second. Why?',
        ['Pulsing cools the brake discs', 'A rolling tyre grips more and still steers', 'A locked wheel always stops sooner', 'It sends more energy to the battery'], 2,
        'A tyre that is still rolling uses static friction, which is stronger than the sliding friction of a locked, skidding tyre, and a rolling front tyre can still steer the car around a hazard. ABS keeps each wheel close to locking without letting it lock.', r7),
      pic('Hot discs', 'In an emergency stop from 20 m/s, <b>80 %</b> of the car\'s <b>320 kJ</b> goes into the friction brakes, shared equally by <b>4 discs</b>. Each steel disc has a mass of <b>8 kg</b> and <b>c = 500 J/kg°C</b>. By how many °C does each disc warm up?', 16, [0, 60, 1, 'temperature rise (°C)'],
        'Heat in the discs = 0.80 × 320 kJ = 256 kJ, so each disc gets 256 ÷ 4 = 64 kJ. ΔT = Q ÷ (mc) = 64 000 ÷ (8 × 500) = 64 000 ÷ 4000 = 16 °C. Repeated hard stops add up, which is why discs are vented and drilled.', r8) ]);
})();

/* ================= HIGH SCHOOL · Real world · AI & Robotics · Feedback control (syllabus topic H164) =================
   An original two-wheeled self-balancing robot (tall body on one axle, tilt sensor at the top, controller board,
   battery and wheel motors), plus a cruise-controlled car and a small delivery robot.
   Eight rounds: what makes a control loop closed, the P correction gain × error, an error that halves every step,
   the time per step of a 200-per-second loop, why the I term removes a steady lean, what too much gain does and how D
   damps it, the cruise-control force P × speed error, and a robot's stopping distance (reaction + v² ÷ 2a).
   Motion comes from each round's given data (sensor signals running along the wires, wheels turning at the given
   speed, a time cursor sweeping, the road passing the car); the student's value only sets a bar, a lean, a tick
   spacing, an arrow or a shaded zone, and nothing marks the right value. The too-much-gain round (R6) shows no
   shaking, and no later round acts it out. Placed in Real World → AI & Robotics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Balance Bot';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, DARK = '#4a4f63', STEEL = '#9aa1b2', WIRE = '#6d8fbf';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const mod = (a, b) => ((a % b) + b) % b;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // dots moving along a polyline from its first point to its last (sensor signals in the wires)
  const flow = (ctx, pts, speed, col = '#ffd27a', gap = 16, R = 2.4) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    for (let s = mod(now() * speed, gap); s < L; s += gap) { let d = s, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const k = seg[i] ? d / seg[i] : 0;
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, col, R); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // a part label with a leader line; wraps onto two lines if long
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => {
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const tw = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore();
    const x0 = side === 'r' ? lx : lx - tw, x1 = x0 + tw, ax = px < x0 ? x0 - 4 : px > x1 ? x1 + 4 : (x0 + x1) / 2, ay = px >= x0 - 4 && px <= x1 + 4 ? (py < ly ? ly - 16 : ly + 16 * rows.length - 10) : ly - 5;
    line(ctx, px, py, ax, ay, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  // a single word or phrase, shrunk to fit maxW
  const fitTxt = (ctx, s, x, y, col, size, align, maxW) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  // given data, right of the picture under the badge; each line shrinks to stay on the canvas in any language
  const data = (ctx, list, x = 706, y = 236, col = VIO, size = 19) => list.forEach((s, i) => fitTxt(ctx, s, x, y + i * 30, col, size, 'left', 940 - x));
  const floorLine = (ctx, y, x0 = 20, x1 = 680) => { line(ctx, x0, y, x1, y, '#b8bdca', 3); for (let x = x0 + 6; x < x1; x += 18) line(ctx, x, y + 2, x - 8, y + 10, '#cfd3dd', 1.5); };

  // four-way choice: picture on the left, option boxes on the right; long texts shrink or wrap onto two lines
  const fitRows = (ctx, s, maxW) => { for (let size = 20; size >= 12; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) return { size, rows:[s] };
      if (size <= 18) { const ws = s.split(' '), rows = []; let cur = ''; ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
        if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= maxW)) return { size, rows }; } }
    return { size:12, rows:[s] }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 44, col, 20); ctx.save(); const f = fitRows(ctx, T(o), 360); ctx.restore();
      if (f.rows.length === 1) txt(ctx, f.rows[0], 566, y + 37 + f.size * 0.35, col, f.size);
      else f.rows.forEach((s, j) => txt(ctx, s, 566, y + 31 + (j - 0.5) * (f.size + 4) + f.size * 0.35, col, f.size)); }); };
    return r; };

  /* ---- the balance bot ----
     (x, y) is the wheel axle; th is the lean in radians (positive = top tipped to the right, the way it faces);
     wa is the wheel's turn angle; o.s scales it; o.load hangs a box on the front; o.sig is the signal speed (0 = none).
     The body pivots on the axle; the tilt sensor sits near the top, the controller board in the middle, the battery
     low down, and the wheel motor in the hub. Returns screen points of the parts for labels. */
  const bot = (ctx, x, y, th, wa, o = {}) => { const s = o.s || 1, R = 34 * s, W = 62 * s, Hh = 210 * s, c = Math.cos(th), sn = Math.sin(th);
    const P = (lx, ly) => [x + lx * c - ly * sn, y + lx * sn + ly * c];
    ctx.save(); if (o.ghost) ctx.globalAlpha = 0.28; ctx.translate(x, y); ctx.rotate(th);
    ctx.fillStyle = '#eef1f7'; U.rr(ctx, -W / 2, -Hh, W, Hh - 4 * s, 12 * s); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#7d8496'; U.rr(ctx, -W / 2 - 5 * s, -Hh - 12 * s, W + 10 * s, 16 * s, 6 * s); ctx.fill();
    // tilt sensor (top), controller board (middle), battery (low)
    ctx.fillStyle = '#f2c14e'; U.rr(ctx, -13 * s, -Hh + 14 * s, 26 * s, 20 * s, 4 * s); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); dot(ctx, 0, -Hh + 24 * s, DARK, 3 * s);
    ctx.fillStyle = '#2f7d5b'; U.rr(ctx, -W / 2 + 8 * s, -138 * s, W - 16 * s, 46 * s, 5 * s); ctx.fill();
    ctx.fillStyle = '#1f2433'; U.rr(ctx, -11 * s, -126 * s, 22 * s, 20 * s, 2 * s); ctx.fill();
    for (let k = 0; k < 4; k++) { line(ctx, -15 * s, -123 * s + k * 5 * s, -11 * s, -123 * s + k * 5 * s, '#c9cfdc', 1); line(ctx, 11 * s, -123 * s + k * 5 * s, 15 * s, -123 * s + k * 5 * s, '#c9cfdc', 1); }
    ctx.fillStyle = '#5d6475'; U.rr(ctx, -W / 2 + 8 * s, -80 * s, W - 16 * s, 40 * s, 5 * s); ctx.fill(); ctx.fillStyle = '#9aa1b2'; U.rr(ctx, -6 * s, -86 * s, 12 * s, 6 * s, 2); ctx.fill();
    // wires: sensor → controller, controller → motor (in the hub)
    const w1 = [[0, -Hh + 34 * s], [0, -138 * s]], w2 = [[W / 2 - 12 * s, -92 * s], [W / 2 - 12 * s, -30 * s], [6 * s, -14 * s]];
    poly(ctx, w1, WIRE, 3); poly(ctx, w2, WIRE, 3);
    if (o.sig) { flow(ctx, w1, o.sig, '#ffd27a', 14, 2.2 * s + 0.4); flow(ctx, w2, o.sig, '#ffd27a', 14, 2.2 * s + 0.4); }
    if (o.load) { line(ctx, W / 2, -170 * s, W / 2 + 14 * s, -170 * s, DARK, 3); ctx.fillStyle = '#c98a4a'; U.rr(ctx, W / 2 + 6 * s, -176 * s, 40 * s, 52 * s, 5 * s); ctx.fill(); ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 2; ctx.stroke();
      line(ctx, W / 2 + 6 * s, -150 * s, W / 2 + 46 * s, -150 * s, '#8a5a2a', 2); }
    ctx.restore();
    // wheel in front of the body, with the motor hub
    ctx.save(); if (o.ghost) ctx.globalAlpha = 0.28;
    circ(ctx, x, y, R, '#2f3445'); circ(ctx, x, y, R * 0.68, STEEL);
    for (let k = 0; k < 3; k++) { const a = wa + k * TAU / 3; line(ctx, x + R * 0.28 * Math.cos(a), y + R * 0.28 * Math.sin(a), x + R * 0.64 * Math.cos(a), y + R * 0.64 * Math.sin(a), '#5d6475', 4 * s); }
    circ(ctx, x, y, R * 0.3, '#5d6475'); dot(ctx, x, y, '#c9cfdc', 3 * s);
    ctx.restore();
    return { sensor:P(0, -Hh + 24 * s), board:P(0, -115 * s), battery:P(0, -60 * s), top:P(0, -Hh), load:P(W / 2 + 26 * s, -150 * s), R }; };
  // the lean marker: dashed vertical, dashed body line and an arc between them
  const leanMark = (ctx, x, y, th, L, lab, col = ORG) => { dash(ctx, x, y, x, y - L, '#9aa0b5', 2); if (Math.abs(th) < 1e-4) return;
    dash(ctx, x, y, x + L * Math.sin(th), y - L * Math.cos(th), col, 2); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, L * 0.86, -Math.PI / 2, -Math.PI / 2 + th, th < 0); ctx.stroke();
    if (lab) txt(ctx, lab, x + L * 0.86 * Math.sin(th) + 10, y - L * 0.86 * Math.cos(th) - 8, col, 18); };
  // a vertical gauge for the student's value: ticks every `tick`, bar up to v (its own scale)
  const gauge = (ctx, x, yb, ppu, max, tick, v, unit) => { const h = max * ppu, vv = clamp(v, 0, max);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 12, yb - h - 8, 24, h + 16, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, x - 7, yb - vv * ppu, 14, vv * ppu, 5); ctx.fill();
    for (let k = 0; k <= max + 1e-9; k += tick) { const y = yb - k * ppu; line(ctx, x + 12, y, x + 20, y, DARK, 2); txt(ctx, String(k), x + 24, y + 5, SOFT, 13); }
    txt(ctx, unit, x, yb + 28, SOFT, 14, 'center'); };
  // small error-vs-time axes (labels translated)
  const graphAxes = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 14, y - 30, w + 30, h + 56, 12); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.stroke();
    arrow(ctx, x, y + h, x, y - 8, DARK, 2); arrow(ctx, x, y + h, x + w + 8, y + h, DARK, 2);
    fitTxt(ctx, T('lean'), x + 8, y - 10, SOFT, 14, 'left', w - 10); fitTxt(ctx, T('time'), x + w, y + h + 20, SOFT, 14, 'right', w - 10); };

  /* ---- round pictures ---- */
  const FL = 470;
  // the gentle balancing wobble (R1): lean a couple of degrees, the wheels follow a little later to catch it
  const wob = t => ({ th:2.2 * DEG * Math.sin(t * 1.3), dx:12 * Math.sin(t * 1.3 - 0.7) });

  // R1: the bot balancing with small corrections; signals run from the sensor to the controller to the motor
  const r1 = ctx => { const t = now(), w = wob(t), x = 250 + w.dx, y = FL - 34;
    floorLine(ctx, FL, 20, 500); const p = bot(ctx, x, y, w.th, (w.dx) / 34, { sig:30 });
    tag(ctx, 'tilt sensor', p.sensor[0] + 14, p.sensor[1], 330, 170, 'r'); tag(ctx, 'controller', p.board[0] + 24, p.board[1], 330, 300, 'r'); tag(ctx, 'motor', x + 8, y + 6, 330, 430, 'r');
    tag(ctx, 'battery', p.battery[0] - 24, p.battery[1], 150, 380, 'l'); };

  // R2: leaning 4°; the wheels turn at a speed set by the student's motor power, shown on a gauge
  const r2 = (ctx, v) => { const t = now(), x = 300, y = FL - 34, th = 4 * DEG;
    floorLine(ctx, FL); leanMark(ctx, x, y, th, 290, '4°'); const p = bot(ctx, x, y, th, t * 0.12 * clamp(v, 0, 50), { sig:30 });
    tag(ctx, 'tilt sensor', p.sensor[0] - 16, p.sensor[1], 170, 170, 'l'); tag(ctx, 'motor', x - 8, y + 6, 170, 430, 'l');
    if (v > 0) arrow(ctx, x + 44, FL + 22, x + 44 + 2.4 * clamp(v, 0, 50), FL + 22, VIO, 3);
    gauge(ctx, 600, 440, 5.6, 50, 10, v, '%'); data(ctx, ['θ = 4°', 'Kp = 5 % / °']); };

  // R3: the start lean (ghost) and the student's lean after 3 steps; a bar chart of lean per control step,
  // with a cursor stepping along the steps (independent of the value)
  const r3 = (ctx, v) => { const t = now(), x = 170, y = FL - 34, vv = clamp(v, 0, 8);
    floorLine(ctx, FL, 20, 320); leanMark(ctx, x, y, 8 * DEG, 260, '8°', '#9aa0b5'); bot(ctx, x, y, 8 * DEG, 0, { s:0.9, ghost:true }); bot(ctx, x, y, vv * DEG, 0, { s:0.9, sig:30 });
    const bx = 360, by = 420, ppd = 30, cw = 80; ctx.fillStyle = '#fff'; U.rr(ctx, bx - 40, 140, 360, 330, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.stroke();
    // a soft cursor gliding from step to step, once a second
    const k = mod(t, 4), j = Math.floor(k), f = clamp((k - j) * 3, 0, 1), sm = f * f * (3 - 2 * f), cx = bx + 30 + (j < 3 ? j + sm : 3 - 3 * sm) * cw;
    ctx.fillStyle = 'rgba(123,92,255,.08)'; U.rr(ctx, cx - 34, 152, 68, by - 152, 10); ctx.fill();
    for (let d = 0; d <= 8; d += 2) { const yy = by - d * ppd; line(ctx, bx - 4, yy, bx + 300, yy, d ? '#eceef4' : DARK, d ? 1 : 2); txt(ctx, d + '°', bx - 10, yy + 5, SOFT, 13, 'right'); }
    for (let i = 0; i < 4; i++) { const xc = bx + 30 + i * cw; txt(ctx, String(i), xc, by + 22, DARK, 16, 'center');
      if (i === 0) { ctx.fillStyle = '#9aa1b2'; U.rr(ctx, xc - 22, by - 8 * ppd, 44, 8 * ppd, 4); ctx.fill(); }
      else if (i === 3) { if (vv > 0) { ctx.fillStyle = 'rgba(123,92,255,.6)'; U.rr(ctx, xc - 22, by - vv * ppd, 44, vv * ppd, 4); ctx.fill(); } }
      else txt(ctx, '?', xc, by - 40, RED, 22, 'center'); }
    fitTxt(ctx, T('control step'), bx + 150, by + 42, SOFT, 15, 'center', 300); data(ctx, ['θ₀ = 8°']); };

  // R4: a time line 0…20 ms; a cursor sweeps along it (slowed right down); the student's step sets the spacing of the readings
  const r4 = (ctx, v) => { const t = now(), x = 110, y = FL - 34;
    floorLine(ctx, FL, 20, 210); const p = bot(ctx, x, y, 1.5 * DEG * Math.sin(t * 1.3), 0.3 * Math.sin(t * 1.3 - 0.7), { s:0.75, sig:30 });
    const x0 = 250, x1 = 670, ppm = (x1 - x0) / 20, ly = 330;
    ctx.fillStyle = '#fff'; U.rr(ctx, x0 - 24, 200, x1 - x0 + 48, 200, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.stroke();
    line(ctx, x0, ly, x1, ly, DARK, 2.5);
    for (let m = 0; m <= 20; m++) { const xx = x0 + m * ppm; line(ctx, xx, ly, xx, ly + (m % 5 ? 6 : 12), DARK, m % 5 ? 1 : 2); if (!(m % 10)) txt(ctx, String(m), xx, ly + 30, SOFT, 14, 'center'); }
    txt(ctx, 'ms', x1, ly + 52, SOFT, 14, 'center');
    // readings every v ms
    if (v >= 0.5) for (let m = 0; m <= 20 + 1e-9; m += v) { const xx = x0 + m * ppm; line(ctx, xx, ly - 4, xx, ly - 70, 'rgba(123,92,255,.75)', 3); dot(ctx, xx, ly - 74, VIO, 5); }
    else { const xx = x0; line(ctx, xx, ly - 4, xx, ly - 70, 'rgba(123,92,255,.75)', 3); dot(ctx, xx, ly - 74, VIO, 5); }
    fitTxt(ctx, T('tilt readings'), x0, 232, SOFT, 14, 'left', 300);
    const cx = x0 + mod(t / 5, 1) * (x1 - x0); line(ctx, cx, 244, cx, ly + 14, 'rgba(232,90,80,.7)', 2); dot(ctx, cx, 244, RED, 4);
    tag(ctx, 'tilt sensor', p.sensor[0] + 10, p.sensor[1], 132, 212, 'r', 90);
    data(ctx, ['200 / s', '1 s = 1000 ms']); };

  // R5: the bot carrying a load on one side; it settles with a small lean that stays; the graph shows the lean over time
  const leanCurve = u => 1.6 + 6.4 * Math.exp(-u * 2.2);   // u: 0…1 of the graph width; settles above zero
  const r5 = ctx => { const t = now(), x = 120, y = FL - 34, th = (3 + 0.25 * Math.sin(t * 1.7)) * DEG;
    floorLine(ctx, FL, 20, 230); const p = bot(ctx, x, y, th, 0.05 * Math.sin(t * 1.7), { s:0.8, sig:30, load:true });
    tag(ctx, 'load', p.load[0] + 6, p.load[1] - 20, p.load[0] - 10, p.load[1] - 64, 'r', 90);
    const gx = 270, gy = 220, gw = 220, gh = 200, sy = gh / 9; graphAxes(ctx, gx, gy, gw, gh);
    txt(ctx, '0', gx - 8, gy + gh + 5, SOFT, 13, 'right'); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40, X = gx + u * gw, Y = gy + gh - leanCurve(u) * sy; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
    const u = mod(t / 6, 1); dot(ctx, gx + u * gw, gy + gh - leanCurve(u) * sy, VIO, 6); };

  // R6: the P gain knob turned far up; the bot stands, signals running; the lean graph is left blank (no shaking shown)
  const r6 = ctx => { const t = now(), x = 120, y = FL - 34;
    floorLine(ctx, FL, 20, 230); const p = bot(ctx, x, y, 0, 0, { s:0.8, sig:30 });
    // gain knob: scale from low (left) to high (right), needle near the top end
    const kx = 380, ky = 170, R = 44, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
    circ(ctx, kx, ky, R + 10, '#fff', '#c3c8d6', 1.5); ctx.strokeStyle = '#dfe3ec'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(kx, ky, R, a0, a1); ctx.stroke();
    ctx.strokeStyle = 'rgba(232,90,80,.55)'; ctx.beginPath(); ctx.arc(kx, ky, R, a0 + 0.8 * (a1 - a0), a1); ctx.stroke();
    for (let k = 0; k <= 10; k++) { const a = a0 + k / 10 * (a1 - a0); line(ctx, kx + (R - 6) * Math.cos(a), ky + (R - 6) * Math.sin(a), kx + (R + 4) * Math.cos(a), ky + (R + 4) * Math.sin(a), DARK, k % 5 ? 1 : 2); }
    circ(ctx, kx, ky, 22, '#5d6475'); const na = a0 + 0.95 * (a1 - a0); line(ctx, kx, ky, kx + 30 * Math.cos(na), ky + 30 * Math.sin(na), '#fff', 4);
    fitTxt(ctx, T('P gain'), kx, ky + R + 26, DARK, 15, 'center', 140); line(ctx, p.board[0] + 20, p.board[1] - 10, kx - R - 10, ky + 10, WIRE, 2);
    flow(ctx, [[kx - R - 10, ky + 10], [p.board[0] + 20, p.board[1] - 10]], 24, '#ffd27a', 16, 2);
    const gx = 270, gy = 300, gw = 220, gh = 120; graphAxes(ctx, gx, gy, gw, gh); txt(ctx, '?', gx + gw / 2, gy + gh / 2 + 10, RED, 30, 'center'); };

  // R7: a car on a gentle uphill; the road passes at the given 22 m/s; the speed dial shows 22 and the 25 set-point;
  // the student's force is the arrow
  const r7 = (ctx, v) => { const t = now(), sl = -0.07;
    ctx.save(); ctx.translate(300, 380); ctx.rotate(sl);
    ctx.fillStyle = '#5d6475'; ctx.fillRect(-320, 20, 700, 34); const off = mod(t * 22 * 5, 60);
    for (let xx = -320 - off; xx < 380; xx += 60) { ctx.fillStyle = '#f2f2f2'; ctx.fillRect(xx, 34, 30, 5); }
    // car body
    ctx.fillStyle = '#3d74b8'; U.rr(ctx, -110, -40, 220, 50, 14); ctx.fill(); ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(-30, -78); ctx.lineTo(50, -78); ctx.lineTo(80, -40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cfe3f7'; ctx.beginPath(); ctx.moveTo(-48, -44); ctx.lineTo(-25, -72); ctx.lineTo(8, -72); ctx.lineTo(8, -44); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(16, -44); ctx.lineTo(16, -72); ctx.lineTo(45, -72); ctx.lineTo(68, -44); ctx.closePath(); ctx.fill();
    dot(ctx, 106, -22, '#ffe08a', 5);
    const wa = t * 22 * 5 / 18; [-62, 66].forEach(wx => { circ(ctx, wx, 10, 18, '#2f3445'); circ(ctx, wx, 10, 10, STEEL); for (let k = 0; k < 3; k++) { const a = wa + k * TAU / 3; line(ctx, wx, 10, wx + 9 * Math.cos(a), 10 + 9 * Math.sin(a), '#5d6475', 3); } });
    // the extra engine force, forward along the road
    const L = clamp(v, 0, 3000) / 3000 * 200; if (L > 2) { arrow(ctx, 112, -14, 112 + L, -14, VIO, 4); txt(ctx, 'F', 120 + L, -24, VIO, 18); }
    ctx.restore();
    // speed dial 0…40 m/s
    const dx = 470, dy = 210, R = 74, A = s => Math.PI * 0.75 + s / 40 * Math.PI * 1.5;
    circ(ctx, dx, dy, R + 8, '#fff', DARK, 2.5);
    for (let s = 0; s <= 40; s += 5) { const a = A(s), r0 = s % 10 ? R - 8 : R - 14; line(ctx, dx + r0 * Math.cos(a), dy + r0 * Math.sin(a), dx + R * Math.cos(a), dy + R * Math.sin(a), DARK, 2); if (!(s % 10)) txt(ctx, String(s), dx + (R - 28) * Math.cos(A(s)), dy + (R - 28) * Math.sin(A(s)) + 5, SOFT, 13, 'center'); }
    const at = A(25); line(ctx, dx + (R - 18) * Math.cos(at), dy + (R - 18) * Math.sin(at), dx + (R + 6) * Math.cos(at), dy + (R + 6) * Math.sin(at), ORG, 4);
    const an = A(22 + 0.15 * Math.sin(t * 2)); line(ctx, dx, dy, dx + (R - 12) * Math.cos(an), dy + (R - 12) * Math.sin(an), RED, 4); dot(ctx, dx, dy, DARK, 6);
    txt(ctx, 'm/s', dx, dy + 40, SOFT, 14, 'center'); fitTxt(ctx, T('set speed'), dx + R + 14, dy - 40, ORG, 14, 'left', 690 - (dx + R + 14));
    data(ctx, ['v = 22 m/s', 'v_set = 25 m/s', 'Kp = 400 N/(m/s)']); };

  // R8: a delivery robot rolling at 1 m/s, an obstacle ahead; a metre ruler from its nose; the student's stopping zone is shaded
  const r8 = (ctx, v) => { const t = now(), gy = 400, nose = 190, ppm = 150;
    ctx.fillStyle = '#e3e6ee'; ctx.fillRect(20, gy, 660, 60); for (let xx = 20; xx < 680; xx += 66) line(ctx, xx, gy, xx, gy + 60, '#cfd3dd', 2); line(ctx, 20, gy, 680, gy, '#b8bdca', 3);
    // stopping zone (student's value)
    const L = clamp(v, 0, 3) * ppm; if (L > 0) { ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.fillRect(nose, gy - 120, L, 120); line(ctx, nose + L, gy - 124, nose + L, gy + 4, VIO, 3); }
    // the robot: a box on six small wheels, sensor dome at the front
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, 60, gy - 86, 130, 66, 12); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#f2c14e'; U.rr(ctx, 60, gy - 66, 130, 10, 3); ctx.fill(); ctx.fillStyle = '#2f3445'; U.rr(ctx, 172, gy - 104, 22, 20, 6); ctx.fill(); dot(ctx, 188, gy - 94, '#7ed3a0', 3);
    const wa = t * ppm / 12; [78, 125, 172].forEach(wx => { circ(ctx, wx, gy - 12, 12, '#2f3445'); for (let k = 0; k < 2; k++) { const a = wa + k * Math.PI; line(ctx, wx, gy - 12, wx + 8 * Math.cos(a), gy - 12 + 8 * Math.sin(a), STEEL, 2.5); } });
    // obstacle at 2.6 m, and the sensor beam reaching it
    const ox = nose + 2.6 * ppm; ctx.fillStyle = '#e8873a'; ctx.beginPath(); ctx.moveTo(ox - 24, gy); ctx.lineTo(ox, gy - 72); ctx.lineTo(ox + 24, gy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(ox - 13, gy - 40, 26, 8); tag(ctx, 'obstacle', ox + 10, gy - 60, 600, 290, 'r', 90);
    ctx.strokeStyle = 'rgba(232,90,80,.5)'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.moveTo(196, gy - 94); ctx.lineTo(ox - 8, gy - 52); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // ruler
    const ry = gy + 30; line(ctx, nose, ry, nose + 3 * ppm, ry, DARK, 2);
    for (let k = 0; k <= 30; k++) { const xx = nose + k * ppm / 10; line(ctx, xx, ry, xx, ry - (k % 5 ? 5 : 11), DARK, k % 5 ? 1 : 2); if (!(k % 10)) txt(ctx, (k / 10) + ' m', xx, ry + 22, SOFT, 14, 'center'); }
    arrow(ctx, 70, gy - 120, 140, gy - 120, GRN, 3); txt(ctx, '1 m/s', 105, gy - 130, GRN, 16, 'center');
    data(ctx, ['v = 1 m/s', 't = 0.2 s', 'a = 0.5 m/s²']); };

  /* ================= H164 · Feedback control ================= */
  G('w-ai')('H164', 'hspid', '🤖', 'Balance Bot', 'Feedback Control: correction = gain × error (P, I and D)',
    'A <b>feedback controller</b> keeps measuring the thing it controls and compares it with the target; the difference is called the <b>error</b>. A two-wheeled balance bot reads its lean from a tilt sensor many times a second and drives its wheels under itself, the way you keep a broom upright on your palm. The <b>P</b> (proportional) term pushes back in proportion to the error right now: correction = gain × error. The controller repeats this every <b>control step</b>, so a loop that runs n times a second has 1 ÷ n seconds per step. A system that measures its own result and corrects it is called <b>closed loop</b>; a timer that just runs for a set time is <b>open loop</b>. The <b>I</b> (integral) term adds up the error over time, and the <b>D</b> (derivative) term reacts to how fast the error is changing. Gains that are too high make a controller overshoot and shake, so engineers tune P, I and D together. Cruise control in a car uses the same idea with speed, and a moving robot must also allow for its reaction time and braking distance.',
    'error = target − measured      P correction = Kp × error      halving each step: e = e₀ ÷ 2ⁿ      time per step = 1 ÷ (steps per second)      stop = v × t_react + v² ÷ 2a',
    'Find the error first (target − measured), then multiply by the gain. For a loop rate, 1 s = 1000 ms. For stopping, add the distance rolled while reacting to the braking distance v² ÷ 2a.',
    'Balance a broom or a ruler upright on your palm. Notice that you watch its lean and move your hand under it all the time: you are the controller, your eyes are the sensor. Try making very small corrections, then very big ones, and compare.',
    [ chp('Closed loop', 'The balance bot measures its lean and drives its wheels to correct it, over and over: a <b>closed-loop</b> controller. Which of these machines is <b>also</b> closed loop?', ['Toaster that pops after a set time', 'Cruise control holding a set speed', 'Sprinkler running on a timetable', 'Fan left on at full speed'], 2,
        'Cruise control measures the car\'s speed, compares it with the set speed and changes the engine force to correct the error, just like a thermostat. The toaster, the sprinkler and the fan run as set and never check the result: they are open loop.', r1),
      pic('Push back', 'The bot leans <b>4°</b> forward. Its P gain is <b>5 %</b> motor power for every degree of lean. How much motor power does the P term send to the wheels?', 20, [0, 50, 1, 'motor correction (%)'],
        'Correction = gain × error = 5 × 4 = 20 % motor power, driving the wheels forward under the lean to push the bot back upright.', r2),
      pic('Halving the lean', 'A push leaves the bot leaning <b>8°</b>. Each control step halves the lean. What is the lean after <b>3</b> control steps?', 1, [0, 8, 0.5, 'lean after 3 steps (°)'],
        '8 → 4 → 2 → 1: halving three times divides by 2³ = 8, so 8 ÷ 8 = 1°.', r3),
      pic('Loop speed', 'The controller reads the tilt sensor and corrects the motors <b>200 times a second</b>. How long is one control step, in milliseconds?', 5, [0, 20, 1, 'time per step (ms)'],
        '1 s = 1000 ms, so one step lasts 1000 ÷ 200 = 5 ms. In 5 ms the bot barely moves, which is why such fast loops can keep it upright.', r4),
      chp('The lean that stays', 'The bot now carries a <b>load</b> on one side. With the <b>P term alone</b> it settles with a small lean that never goes away. What removes it?', ['Turn the P gain down', 'Add an I term that adds up past error', 'Add a D term for fast changes', 'Run the loop less often'], 2,
        'A small lean gives only a small P push, too weak to hold the load, so the lean stays. The I term adds up the error over time, so a lean that lasts builds a bigger and bigger push until it is gone. D reacts only to changes, and a steady lean is not changing.', r5),
      chp('Too much gain', 'An engineer turns the <b>P gain</b> up <b>far too high</b>. What does the bot do, and which term helps?', ['Balances faster and stays still', 'Overshoots and shakes; D damps it', 'Leans more; an I term fixes it', 'Nothing changes; gain does not matter'], 2,
        'Every correction is now much too big, so the bot swings past upright, then back again: it overshoots and shakes. The D term reacts to how fast the lean is changing and brakes each swing, damping it; a lower P gain helps too.', r6),
      pic('Cruise control', 'A car\'s cruise control is set to <b>25 m/s</b>, but going uphill the car slows to <b>22 m/s</b>. The P gain is <b>400 N per m/s</b> of error. How much extra engine force does the controller ask for?', 1200, [0, 3000, 50, 'extra engine force (N)'],
        'Error = 25 − 22 = 3 m/s. Extra force = 400 × 3 = 1200 N. As the car speeds up, the error and the extra force both shrink.', r7),
      pic('Stop in time', 'A delivery robot rolls at <b>1 m/s</b> when its sensor sees an obstacle. It takes <b>0.2 s</b> to react, then brakes at <b>0.5 m/s²</b>. How far does it travel from seeing the obstacle to stopping?', 1.2, [0, 3, 0.1, 'stopping distance (m)'],
        'While reacting it rolls 1 × 0.2 = 0.2 m. Braking takes v² ÷ 2a = 1² ÷ (2 × 0.5) = 1 m. Total 0.2 + 1 = 1.2 m.', r8) ]);
})();

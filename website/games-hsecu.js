/* ================= HIGH SCHOOL · Real world · Engine sensors and the ECU (syllabus topic H102) =================
   An original schematic of how an engine control unit (ECU) reads its sensors and drives its actuators:
   a 60 − 2 crank wheel turning past the crank sensor (CKP) with its pulse train on a scope and a gap marker,
   air flowing past a heated-wire air mass sensor (MAF) to the throttle and an injector, an injector cut open with
   its solenoid lifting the needle on a fixed demo loop and its drive pulse on a scope, a drive-by-wire pedal with a
   two-track pedal sensor (APP) wired to the ECU and a motor-driven throttle with its sensor (TPS), a cylinder
   cross-section running the four strokes (valves on cam timing, a soft spark under 3 Hz) with the oxygen sensor in
   the exhaust, the manifold pressure sensor (MAP) at idle (idle air valve, IAC) and wide open, the knock sensor,
   coolant sensor (ECT), ignition coil and EGR valve, and the crank and cam wheels (cam at half speed) with an OBD2 scan tool.
   Eight rounds: rpm from CKP pulses, fuel from MAF air at 14.7 : 1, injector pulse width, pedal position from a
   0.5–4.5 V track, lambda (rich or lean), MAP at idle vs wide open, knock detection and spark timing, and why the
   ECU needs the cam sensor as well as the crank sensor. Motion is driven by the given data on fixed demo loops; the
   student's value only moves a dial, a bar, a pulse width, the pedal and the throttle plate, and nothing marks the
   right value. Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · Engine Sensors';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', STEEL = '#c9cfdc', METAL = '#a7adbd', CU = '#c8742c', WIRE = '#3f4456', AIR = '#7fb2e6', FUEL = '#e0a030', GAS = '#9aa1b2';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6, lw = 2) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  // dots moving along a polyline from its first point to its last at `speed` px/s
  const flow = (ctx, pts, speed, col, gap = 24, R = 3.4) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    const off = ((now() * speed) % gap + gap) % gap;
    for (let s = off; s < L; s += gap) { let d = s, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const k = seg[i] ? d / seg[i] : 0;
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
  // A long option first shrinks on one line down to 17 px, then wraps onto two lines (17 px and smaller if needed).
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

  // a round dial showing the student's value v on a scale lo…hi
  const dial = (ctx, x, y, R, lo, hi, ticks, v, unit) => { circ(ctx, x, y, R, '#fff', DARK, 3); const A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, ang = u => A0 + (A1 - A0) * (u - lo) / (hi - lo);
    ticks.forEach(u => { const a = ang(u); line(ctx, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); txt(ctx, String(u), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 5, SOFT, 13, 'center'); });
    const a = ang(Math.max(lo, Math.min(hi, v))); line(ctx, x, y, x + (R - 40) * Math.cos(a), y + (R - 40) * Math.sin(a), RED, 3.5); dot(ctx, x, y, DARK, 5); txt(ctx, unit, x, y + R * 0.55, SOFT, 14, 'center'); };
  // a dark scope screen with a grid; f(u) gives the trace (−1…1) across the width (u from 0 to 1)
  const scope = (ctx, x, y, w, h, fns, n = 200) => { box(ctx, x, y, w, h, '#1f2433', null, 10); const cy = y + h / 2;
    ctx.strokeStyle = '#3a4156'; ctx.lineWidth = 1; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(x + k * w / 5, y + 6); ctx.lineTo(x + k * w / 5, y + h - 6); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x + 6, cy); ctx.lineTo(x + w - 6, cy); ctx.stroke();
    fns.forEach(([f, col, yc, hh]) => { const c0 = yc == null ? cy : yc, a = hh == null ? h / 2 - 10 : hh; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= n; i++) { const u = i / n, py = c0 - f(u) * a; i ? ctx.lineTo(x + 8 + u * (w - 16), py) : ctx.moveTo(x + 8, py); } ctx.stroke(); }); };

  /* ---- the 60 − 2 trigger wheel: 60 tooth places, places 58 and 59 empty (the gap) ---- */
  const PITCH = TAU / 60;
  const wheel = (ctx, cx, cy, R, ang, fill = '#dfe3ec') => { circ(ctx, cx, cy, R - 9, fill, DARK, 2.5);
    ctx.fillStyle = METAL; ctx.strokeStyle = DARK; ctx.lineWidth = 1;
    for (let k = 0; k < 58; k++) { const a = ang + k * PITCH; ctx.save(); ctx.translate(cx + (R - 5) * Math.cos(a), cy + (R - 5) * Math.sin(a)); ctx.rotate(a); ctx.beginPath(); ctx.rect(-5, -R * PITCH * 0.26, 10, R * PITCH * 0.52); ctx.fill(); ctx.stroke(); ctx.restore(); }
    circ(ctx, cx, cy, R * 0.35, '#eef0f5', DARK, 2); circ(ctx, cx, cy, 9, DARK);
    for (let k = 0; k < 4; k++) { const a = ang + k * TAU / 4 + 0.4; circ(ctx, cx + R * 0.55 * Math.cos(a), cy + R * 0.55 * Math.sin(a), 7, '#eef0f5', DARK, 1.5); } };
  // sensor signal (1 = tooth in front of a sensor at screen angle s0) for wheel angle a
  const toothAt = (a, s0 = 0) => { const q = (((s0 - a) / PITCH) % 60 + 60) % 60, idx = Math.round(q) % 60; return idx < 58 && Math.abs(q - Math.round(q)) < 0.26 ? 1 : -1; };
  // a pencil-type sensor pointing at (x, y) from direction dir (radians), with a cable leaving the back
  const sensor = (ctx, x, y, dir, len = 70, col = '#4a5064') => { ctx.save(); ctx.translate(x, y); ctx.rotate(dir);
    ctx.fillStyle = col; U.rr(ctx, 4, -9, len * 0.55, 18, 4); ctx.fill(); ctx.fillStyle = '#6b7184'; U.rr(ctx, 4 + len * 0.55, -13, len * 0.25, 26, 4); ctx.fill();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 4 + len * 0.8, -7, len * 0.2, 14, 3); ctx.fill(); ctx.restore(); };

  /* ---- a cylinder cut open, running the four strokes on screen (frame about 300 × 320, ports from x −40 to 260) ----
     o.inj: draw the injector in the intake port; returns the cycle angle (0…4π: intake, compression, power, exhaust). */
  const W_ENG = 2.6;   // on-screen crank speed (rad/s): one four-stroke cycle in about 4.8 s
  const cyl = (ctx, ox, oy, s = 1, o = {}) => { const ph = (now() * W_ENG) % (2 * TAU), th = ph, cx = 110, cy = 270, r = 34, L = 110;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // ports: intake (left) and exhaust (right)
    poly(ctx, [[-40, 62], [62, 62], [76, 92]], '#dfe3ec', 26); poly(ctx, [[260, 62], [158, 62], [144, 92]], '#d6d9e0', 26);
    if (ph < Math.PI) flow(ctx, [[-40, 62], [62, 62], [76, 92]], 60, AIR, 20, 3);
    if (ph > 3 * Math.PI) flow(ctx, [[144, 92], [158, 62], [260, 62]], 60, GAS, 20, 3);
    // head and block with water jacket
    box(ctx, 20, 30, 180, 70, '#c9cfdc', DARK, 6); box(ctx, 20, 100, 180, 160, '#c9cfdc', DARK, 4);
    ctx.fillStyle = 'rgba(96,160,226,.35)'; ctx.fillRect(26, 108, 18, 140); ctx.fillRect(176, 108, 18, 140); ctx.fillRect(40, 36, 140, 8);
    // bore, and the gas inside it coloured by stroke
    const pin = cy - r * Math.cos(th) - Math.sqrt(L * L - r * r * Math.sin(th) * Math.sin(th)), top = pin - 20;
    const gas = ph < TAU ? 'rgba(127,178,230,' + (0.18 + 0.2 * (ph / TAU)).toFixed(2) + ')' : ph < 3 * Math.PI ? 'rgba(240,140,60,' + (0.55 - 0.4 * (ph - TAU) / Math.PI).toFixed(2) + ')' : 'rgba(154,161,178,.35)';
    ctx.fillStyle = '#f7f8fb'; ctx.fillRect(50, 94, 120, 166); ctx.fillStyle = gas; ctx.fillRect(50, 94, 120, top - 94);
    // valves on cam timing: intake open in the intake stroke, exhaust open in the exhaust stroke
    const li = ph < Math.PI ? 9 * Math.sin(ph) : 0, le = ph > 3 * Math.PI ? 9 * Math.sin(ph - 3 * Math.PI) : 0;
    [[78, li], [142, le]].forEach(([x, l]) => { line(ctx, x, 30, x, 94 + l, '#6b7184', 4); ctx.fillStyle = '#6b7184'; ctx.fillRect(x - 13, 91 + l, 26, 5); });
    // spark plug with the coil on top; a soft glow just after the top of compression
    line(ctx, 110, 34, 110, 96, '#eef0f5', 7); line(ctx, 110, 60, 110, 98, DARK, 2);
    box(ctx, 96, -2, 28, 40, '#3f4456', null, 5); ctx.fillStyle = '#6b7184'; ctx.fillRect(100, 4, 20, 4); ctx.fillRect(100, 14, 20, 4);
    const sp = ph > TAU - 0.1 && ph < TAU + 0.6 ? Math.sin((ph - TAU + 0.1) / 0.7 * Math.PI) : 0;
    if (sp > 0) { ctx.fillStyle = 'rgba(255,200,80,' + (0.55 * sp).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(110, 100, 6 + 14 * sp, 0, TAU); ctx.fill(); }
    // injector in the intake port
    if (o.inj) { ctx.save(); ctx.translate(30, 34); ctx.rotate(0.6); box(ctx, -8, -24, 16, 40, '#7d8496', null, 4); ctx.restore();
      if (ph < Math.PI * 0.8) { const a = 0.6 + Math.PI / 2; for (let k = 0; k < 6; k++) { const d = 14 + ((now() * 40 + k * 7) % 28), sx = 30 + 18 * Math.cos(a) + d * Math.cos(a + (k % 3 - 1) * 0.2), sy = 34 + 18 * Math.sin(a) + d * Math.sin(a + (k % 3 - 1) * 0.2); dot(ctx, sx, sy, FUEL, 2.2); } } }
    // piston, rings, rod and crank
    box(ctx, 52, top, 116, 40, '#9aa1b2', DARK, 4); line(ctx, 52, top + 9, 168, top + 9, DARK, 1.5); line(ctx, 52, top + 16, 168, top + 16, DARK, 1.5);
    const kx = cx + r * Math.sin(th), ky = cy - r * Math.cos(th);
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 40, 260, 140, 70, 18); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, cx, pin, kx, ky, '#6b7184', 10); circ(ctx, cx, pin, 6, DARK);
    circ(ctx, cx, cy, r + 8, '#c9cfdc', DARK, 2); line(ctx, cx, cy, kx, ky, DARK, 8); circ(ctx, kx, ky, 7, '#6b7184', DARK, 1.5); circ(ctx, cx, cy, 6, DARK);
    ctx.restore(); return ph; };

  /* ---- R1: the crank wheel and the CKP sensor; scope trace from the wheel's own (slowed) turning; the dial shows the student's rpm ---- */
  const W_WHEEL = TAU * 0.12;   // on-screen speed of the trigger wheel (rad/s), slowed down
  const r1 = (ctx, v) => { const t = now(), cx = 210, cy = 320, R = 120, ang = t * W_WHEEL;
    wheel(ctx, cx, cy, R, ang); sensor(ctx, cx + R + 6, cy, 0, 80);
    poly(ctx, [[cx + R + 86, cy], [440, cy], [440, 300], [452, 300]], WIRE, 2.5);
    // the trace: newest sample on the right; 1.8 s of the slowed wheel across the screen
    scope(ctx, 452, 236, 228, 128, [[u => toothAt(W_WHEEL * (t - (1 - u) * 1.8)), '#7dd3a8']], 360);
    tag(ctx, 'crank wheel', cx - 70, cy + 80, 40, 486, 'r'); tag(ctx, 'crank sensor (CKP)', cx + R + 40, cy - 12, 330, 196, 'r', 140);
    txt(ctx, T('animation slowed down'), 452, 386, SOFT, 14);
    data(ctx, ['60 − 2 = 58', '2900 /s'], 452, 430);
    dial(ctx, 812, 372, 92, 0, 6000, [0, 1000, 2000, 3000, 4000, 5000, 6000], v, 'rpm'); };

  /* ---- R2: air through the filter and the MAF to the throttle; the injector's spray and the fuel bar follow the student's value ---- */
  const r2 = (ctx, v) => { const t = now(), y = 330, f = Math.max(0, Math.min(5, v));
    // air filter box with pleats
    box(ctx, 30, 262, 84, 136, '#eef0f5', DARK, 8); for (let k = 0; k < 7; k++) poly(ctx, [[44 + k * 9, 276], [48 + k * 9, 384]], '#c3a46a', 3);
    // the intake pipe, bending down into the cylinder head at the right
    const path = [[114, y], [520, y], [560, y + 20], [586, y + 70]]; poly(ctx, path, '#dfe3ec', 48); poly(ctx, path, '#eef3fa', 40);
    flow(ctx, [[120, y - 10], [520, y - 10], [552, y + 10], [576, y + 66]], 70, AIR, 26, 3); flow(ctx, [[120, y + 10], [520, y + 10], [548, y + 30], [570, y + 72]], 70, AIR, 26, 3);
    box(ctx, 540, 400, 150, 90, '#c9cfdc', DARK, 6); ctx.fillStyle = '#f7f8fb'; ctx.fillRect(568, 400, 40, 22);
    // MAF housing with the heated wire (gently glowing) and its electronics on top
    box(ctx, 196, 296, 84, 68, 'rgba(201,207,220,.55)', DARK, 6); box(ctx, 214, 262, 48, 34, '#4a5064', null, 5); ctx.fillStyle = '#2f3445'; ctx.fillRect(226, 252, 24, 10);
    const glow = 0.6 + 0.15 * Math.sin(t * 1.4); ctx.fillStyle = 'rgba(255,140,60,' + (0.25 * glow).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(238, y, 13, 0, TAU); ctx.fill();
    line(ctx, 238, 296, 238, y - 4, '#6b7184', 2.5); poly(ctx, [[230, y - 4], [246, y - 4]], 'rgb(230,' + Math.round(110 + 30 * glow) + ',60)', 3);
    // throttle body (plate part open)
    box(ctx, 372, 296, 56, 68, 'rgba(201,207,220,.55)', DARK, 4); const pa = 0.9; line(ctx, 400 - 22 * Math.cos(pa), y - 22 * Math.sin(pa), 400 + 22 * Math.cos(pa), y + 22 * Math.sin(pa), DARK, 4); circ(ctx, 400, y, 4, DARK);
    // injector above the runner, spraying more when the student's fuel flow is higher
    ctx.save(); ctx.translate(520, 286); ctx.rotate(0.5); box(ctx, -9, -42, 18, 46, '#7d8496', DARK, 4); ctx.fillStyle = '#2f3445'; ctx.fillRect(-12, -36, 6, 12); ctx.restore();
    const n = Math.round(f * 6); for (let k = 0; k < n; k++) { const d = 10 + ((t * 50 + k * 13.7) % 42), a = 0.5 + Math.PI / 2 + ((k * 0.37) % 0.6 - 0.3); dot(ctx, 520 - 4 * Math.sin(0.5) + d * Math.cos(a), 290 + d * Math.sin(a), FUEL, 2.4); }
    tag(ctx, 'air filter', 72, 398, 40, 436, 'r'); tag(ctx, 'air mass sensor (MAF)', 250, 262, 290, 222, 'r', 150); tag(ctx, 'throttle', 400, 364, 360, 420, 'r'); tag(ctx, 'injector', 528, 256, 560, 216, 'r');
    data(ctx, ['29.4 g/s', 'AFR = 14.7 : 1'], 40, 160);
    // fuel bar 0…5 g/s
    const bx = 790, by0 = 470, bh = 240; box(ctx, bx, by0 - bh, 46, bh, '#fff', DARK, 6); ctx.fillStyle = FUEL; ctx.fillRect(bx + 4, by0 - 4 - (bh - 8) * f / 5, 38, (bh - 8) * f / 5);
    for (let k = 0; k <= 5; k++) { const yy = by0 - 4 - (bh - 8) * k / 5; line(ctx, bx + 46, yy, bx + 56, yy, DARK, 2); txt(ctx, String(k), bx + 62, yy + 5, SOFT, 14); }
    txt(ctx, T('fuel') + ' (g/s)', bx + 23, by0 + 26, SOFT, 15, 'center'); };

  /* ---- R3: an injector cut open; the needle lifts on a fixed demo loop; the scope draws the student's pulse width ---- */
  const r3 = (ctx, v) => { const t = now(), cyc = (t % 1.6) / 1.6, open = cyc < 0.35 ? Math.sin(Math.min(1, cyc / 0.35) * Math.PI) : 0, lift = Math.min(1, open * 1.6) * 7, x = 160;
    // fuel inlet, body, solenoid windings, needle, nozzle
    box(ctx, x - 18, 128, 36, 30, '#9aa1b2', DARK, 4); box(ctx, x - 40, 156, 80, 250, '#c9cfdc', DARK, 10);
    ctx.fillStyle = 'rgba(224,160,48,.35)'; ctx.fillRect(x - 8, 132, 16, 290);
    for (let k = 0; k < 7; k++) { box(ctx, x - 36, 214 + k * 12, 14, 10, CU, null, 2); box(ctx, x + 22, 214 + k * 12, 14, 10, CU, null, 2); }
    box(ctx, x - 14, 206 - lift, 28, 40, '#6b7184', DARK, 4);
    line(ctx, x, 246 - lift, x, 430 - lift, '#4a5064', 6);
    ctx.fillStyle = '#9aa1b2'; ctx.beginPath(); ctx.moveTo(x - 40, 406); ctx.lineTo(x + 40, 406); ctx.lineTo(x + 12, 440); ctx.lineTo(x - 12, 440); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (open > 0.05) for (let k = 0; k < 14; k++) { const d = 6 + ((t * 70 + k * 5.3) % 60), a = Math.PI / 2 + ((k * 0.41) % 0.7 - 0.35); dot(ctx, x + d * Math.cos(a), 442 + d * Math.sin(a), 'rgba(224,160,48,' + (0.9 * open).toFixed(2) + ')', 2.4); }
    // connector and wires to the ECU
    box(ctx, x + 40, 186, 30, 28, '#2f3445', null, 4); poly(ctx, [[x + 70, 194], [250, 194], [250, 470], [300, 470]], WIRE, 2.5); poly(ctx, [[x + 70, 206], [240, 206], [240, 482], [300, 482]], WIRE, 2.5);
    box(ctx, 300, 446, 80, 50, '#4a5064', null, 8); txt(ctx, 'ECU', 340, 478, '#fff', 17, 'center');
    tag(ctx, 'solenoid', x - 36, 250, 30, 186, 'r'); tag(ctx, 'needle', x - 3, 360, 30, 470, 'r'); tag(ctx, 'injector', x + 40, 300, 262, 300, 'r');
    // the drive pulse on a 0…50 ms scope: one injection every 40 ms for this injector, width = the student's value
    const w = Math.max(0, Math.min(10, v)), X = 410, Y = 250, Wd = 270, Ht = 130, ms = m => X + 8 + (Wd - 16) * m / 50;
    scope(ctx, X, Y, Wd, Ht, [[u => { const m = u * 50; return (m >= 5 && m < 5 + w) || (m >= 45 && m < 45 + w) ? 1 : -1; }, '#7dd3a8', Y + Ht / 2, 40]], 500);
    const sw = (t % 2.5) / 2.5; ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(ms(sw * 50) - 2, Y + 6, 4, Ht - 12);
    [0, 10, 20, 30, 40, 50].forEach(m => txt(ctx, String(m), ms(m), Y + Ht + 18, SOFT, 13, 'center')); txt(ctx, 'ms', X + Wd, Y + Ht + 38, SOFT, 14, 'right');
    data(ctx, [T('fuel') + ': 1.0 g/s', '100 ' + T('injections per second'), '2.5 mg/ms'], 410, 150, VIO, 18); };

  /* ---- R4: drive by wire; the pedal, its two-track sensor, the ECU, and the motor-driven throttle all follow the student's value ---- */
  const r4 = (ctx, v) => { const t = now(), p = Math.max(0, Math.min(100, v)) / 100, px = 90, py = 440, al = (62 - 30 * p) * Math.PI / 180, ex = px + 150 * Math.cos(al), ey = py - 150 * Math.sin(al);
    line(ctx, 30, 468, 260, 468, '#8a8fa8', 3); box(ctx, px - 30, py - 6, 60, 34, '#9aa1b2', DARK, 6);
    line(ctx, px, py, ex, ey, '#4a5064', 9); ctx.save(); ctx.translate(ex, ey); ctx.rotate(-al + Math.PI / 2); box(ctx, -32, -9, 64, 18, '#2f3445', null, 6); ctx.restore();
    // two-track sensor at the pivot: outer track V₁ and inner track V₂, both wipers turn with the pedal
    circ(ctx, px, py, 30, '#fff', DARK, 2.5);
    [[24, CU], [15, '#3a9a5a']].forEach(([rr, col]) => { ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, py, rr, -Math.PI * 0.6, -Math.PI * 0.05); ctx.stroke();
      const wa = -al; line(ctx, px, py, px + rr * Math.cos(wa), py + rr * Math.sin(wa), DARK, 2); });
    circ(ctx, px, py, 5, DARK); txt(ctx, 'V₁', px + 34, py - 26, CU, 14); txt(ctx, 'V₂', px + 40, py - 6, '#3a9a5a', 14);
    // wires to the ECU and from the ECU to the throttle motor, with signal dots
    const w1 = [[px - 20, py + 20], [px - 20, 496], [300, 496], [300, 380]], w2 = [[px - 10, py + 20], [px - 10, 486], [290, 486], [290, 380]];
    poly(ctx, w1, CU, 2.5); poly(ctx, w2, '#3a9a5a', 2.5); flow(ctx, w1, 40, '#f0a020', 30, 2.6); flow(ctx, w2, 40, '#7dc27a', 30, 2.6);
    box(ctx, 270, 310, 120, 70, '#4a5064', null, 10); txt(ctx, 'ECU', 330, 352, '#fff', 20, 'center');
    const w3 = [[390, 345], [440, 345], [440, 440], [540, 440]]; poly(ctx, w3, WIRE, 2.5); flow(ctx, w3, 40, '#f0a020', 30, 2.6);
    const w4 = [[390, 330], [452, 330], [452, 240], [580, 240], [580, 262]]; poly(ctx, w4, WIRE, 2.5);
    // throttle body: pipe, plate opening with p, motor below, TPS on the shaft above
    const cy = 330, cx = 585; box(ctx, 480, cy - 44, 210, 88, '#eef3fa', DARK, 8);
    if (p > 0.005) { flow(ctx, [[486, cy - 22], [684, cy - 22]], 90 * p, AIR, 26, 3); flow(ctx, [[486, cy + 22], [684, cy + 22]], 90 * p, AIR, 26, 3); flow(ctx, [[486, cy], [684, cy]], 90 * p, AIR, 26, 3); }
    const pa = Math.PI / 2 - p * Math.PI / 2; line(ctx, cx - 40 * Math.cos(pa), cy - 40 * Math.sin(pa), cx + 40 * Math.cos(pa), cy + 40 * Math.sin(pa), DARK, 6); circ(ctx, cx, cy, 6, DARK);
    box(ctx, 540, 400, 90, 56, '#9aa1b2', DARK, 8); circ(ctx, 585, 428, 16, '#e3e6ee', DARK, 2); for (let k = 0; k < 4; k++) { const a = -p * 4 + k * TAU / 4; line(ctx, 585, 428, 585 + 13 * Math.cos(a), 428 + 13 * Math.sin(a), DARK, 2); }
    line(ctx, cx, cy + 44, cx, 400, DARK, 3);
    box(ctx, 560, 262, 50, 24, '#2f3445', null, 5);
    tag(ctx, 'pedal sensor (APP)', px - 26, py - 10, 30, 250, 'r', 110); tag(ctx, 'throttle sensor (TPS)', 610, 270, 640, 214, 'r', 150); tag(ctx, 'throttle', cx + 30, cy + 20, 700, 420, 'r');
    data(ctx, ['V₁: 0.5 V → 4.5 V', 'V₂ = ½ × V₁', 'V₁ = 1.7 V'], 716, 262, VIO, 19); };

  /* ---- R5: the cylinder breathing out past the oxygen sensor ---- */
  const r5 = ctx => { const ph = cyl(ctx, 70, 150, 0.85), y = 150 + 62 * 0.85, x0 = 70 + 260 * 0.85;
    const ex = [[x0, y], [490, y]]; poly(ctx, ex, '#d6d9e0', 24); flow(ctx, [[x0, y], [490, y]], ph > 3 * Math.PI ? 70 : 30, GAS, 22, 3);
    // oxygen sensor screwed into the pipe from above, its tip in the gas
    box(ctx, 384, y - 46, 22, 30, '#9aa1b2', DARK, 3); box(ctx, 380, y - 22, 30, 10, '#6b7184', null, 2); ctx.fillStyle = '#d0d4de'; U.rr(ctx, 389, y - 12, 12, 18, 5); ctx.fill();
    poly(ctx, [[395, y - 46], [395, y - 70], [450, y - 70]], WIRE, 2.5);
    tag(ctx, 'oxygen sensor', 384, y - 34, 370, y - 84, 'l'); tag(ctx, 'exhaust', 460, y + 12, 430, y + 60, 'r');
    data(ctx, ['AFR = 17.64 : 1', 'λ = AFR ÷ 14.7'], 40, 470); };

  /* ---- R6: the intake at idle (plate nearly shut, idle air valve bypass) and wide open; MAP sensor on each manifold ---- */
  const intake = (ctx, x, y, open, iac) => { const t = now(), cy = y + 60;
    box(ctx, x, cy - 22, 96, 44, '#eef3fa', DARK, 4);
    const pa = Math.PI / 2 - open * Math.PI / 2; line(ctx, x + 60 - 20 * Math.cos(pa), cy - 20 * Math.sin(pa), x + 60 + 20 * Math.cos(pa), cy + 20 * Math.sin(pa), DARK, 5); circ(ctx, x + 60, cy, 4, DARK);
    if (iac) { poly(ctx, [[x + 30, cy - 22], [x + 30, cy - 46], [x + 90, cy - 46], [x + 90, cy - 22]], '#c9cfdc', 9); box(ctx, x + 50, cy - 56, 22, 20, '#4a5064', null, 4); flow(ctx, [[x + 30, cy - 24], [x + 30, cy - 46], [x + 90, cy - 46], [x + 90, cy - 24]], 30, AIR, 20, 2.4); }
    flow(ctx, open > 0.5 ? [[x + 4, cy - 10], [x + 96, cy - 10]] : [[x + 4, cy], [x + 96, cy]], 30, AIR, 20, 2.8); if (open > 0.5) flow(ctx, [[x + 4, cy + 10], [x + 96, cy + 10]], 30, AIR, 20, 2.8);
    // plenum (manifold) with the MAP sensor on top, a runner down to a small cylinder
    box(ctx, x + 96, cy - 40, 110, 100, '#eef3fa', DARK, 10); box(ctx, x + 136, cy - 62, 30, 22, '#4a5064', null, 4); ctx.fillStyle = '#2f3445'; ctx.fillRect(x + 144, cy - 72, 14, 10);
    for (let k = 0; k < 6; k++) { const a = t * 0.8 + k * 1.7, r = 10 + (k * 7) % 30; dot(ctx, x + 151 + r * Math.cos(a) * 1.4, cy + 10 + r * Math.sin(a) * 0.9, AIR, 2.6); }
    box(ctx, x + 136, cy + 60, 30, 60, '#eef3fa', DARK, 2);
    const ph = (t * W_ENG) % (2 * TAU), pt = cy + 150 - 22 * Math.cos(ph / 1);
    box(ctx, x + 112, cy + 118, 78, 90, '#f7f8fb', DARK, 4); box(ctx, x + 116, pt, 70, 24, '#9aa1b2', DARK, 3); };
  const r6 = ctx => { const Y = 200; intake(ctx, 24, Y, 0.08, true); intake(ctx, 270, Y, 1, false);
    txt(ctx, T('idle'), 175, 500, INK, 18, 'center'); txt(ctx, T('wide open'), 421, 500, INK, 18, 'center');
    tag(ctx, 'idle air valve (IAC)', 85, Y + 4, 30, 150, 'r', 130); tag(ctx, 'manifold pressure sensor (MAP)', 421, Y - 10, 250, 150, 'r', 250); tag(ctx, 'throttle', 330, Y + 76, 276, 330, 'r', 90); };

  /* ---- R7: the cylinder with the coil on the plug, the EGR loop, the knock sensor and the coolant sensor ---- */
  const r7 = ctx => { const X = 70, Y = 180; cyl(ctx, X, Y, 1, { inj:true });
    // EGR: a pipe from the exhaust port, over the head, into the intake, with its valve
    const egr = [[X + 250, Y + 62], [X + 250, Y - 26], [X - 30, Y - 26], [X - 30, Y + 62]]; poly(ctx, egr, '#b7bcc8', 10); flow(ctx, egr, 18, GAS, 22, 2.6);
    box(ctx, X + 30, Y - 40, 34, 28, '#4a5064', null, 5);
    // knock sensor (a piezo disc with its bolt) and coolant sensor on the block's right side
    box(ctx, X + 200, Y + 190, 22, 34, '#2f3445', null, 5); circ(ctx, X + 211, Y + 207, 6, '#9aa1b2');
    box(ctx, X + 196, Y + 122, 30, 14, '#6b7184', null, 3); box(ctx, X + 226, Y + 118, 16, 22, '#2f3445', null, 3);
    tag(ctx, 'EGR valve', X + 64, Y - 30, 360, 136, 'r'); tag(ctx, 'ignition coil', X + 124, Y + 12, 360, 196, 'r');
    tag(ctx, 'coolant sensor (ECT)', X + 242, Y + 128, 360, 300, 'r', 130); tag(ctx, 'knock sensor', X + 222, Y + 210, 360, 400, 'r'); tag(ctx, 'injector', X + 24, Y + 22, 30, 472, 'r'); };

  /* ---- R8: crank and cam wheels linked by the timing chain (cam at half speed), their two scope traces, the OBD2 scan tool ---- */
  const r8 = ctx => { const t = now(), ca = t * W_WHEEL * 1.6, ma = ca / 2, C1 = [140, 420], C2 = [140, 200], r1s = 26, r2s = 52;
    // chain around the two sprockets (moves at the sprockets' rim speed)
    const chain = () => { ctx.beginPath(); ctx.arc(C1[0], C1[1], r1s + 4, Math.PI * 0.5 - 0.12, Math.PI * 1.5 + 0.12, false); ctx.lineTo(C2[0] - r2s - 4, C2[1]); ctx.arc(C2[0], C2[1], r2s + 4, Math.PI, 0, false); ctx.lineTo(C1[0] + r1s + 4, C1[1] - 6); ctx.closePath(); };
    ctx.strokeStyle = WIRE; ctx.lineWidth = 7; chain(); ctx.stroke(); ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 8]); ctx.lineDashOffset = -(ca * r1s); chain(); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // cam sprocket with one target tab (CMP); crank trigger wheel (CKP) in front of its sprocket
    circ(ctx, C2[0], C2[1], r2s, '#dfe3ec', DARK, 2.5); for (let k = 0; k < 6; k++) { const a = ma + k * TAU / 6; line(ctx, C2[0] + 12 * Math.cos(a), C2[1] + 12 * Math.sin(a), C2[0] + (r2s - 8) * Math.cos(a), C2[1] + (r2s - 8) * Math.sin(a), DARK, 2.5); }
    ctx.save(); ctx.translate(C2[0], C2[1]); ctx.rotate(ma); box(ctx, r2s - 2, -9, 16, 18, METAL, DARK, 3); ctx.restore(); circ(ctx, C2[0], C2[1], 8, DARK);
    wheel(ctx, C1[0], C1[1], 70, ca, '#e8ebf2');
    sensor(ctx, C1[0] + 76, C1[1], 0, 60); sensor(ctx, C2[0] + r2s + 20, C2[1], 0, 60);
    tag(ctx, 'cam sensor (CMP)', C2[0] + r2s + 50, C2[1] - 12, 40, 130, 'r', 160); tag(ctx, 'crank sensor (CKP)', C1[0] + 110, C1[1] + 12, 220, 504, 'r', 160); tag(ctx, 'timing chain', C1[0] - r1s - 6, 300, 30, 300, 'r', 60);
    // two traces: crank (top) and cam (bottom), 3.2 s of the slowed wheels
    // one cam turn = two crank turns across the screen; newest on the right
    scope(ctx, 270, 180, 230, 140, []); const a1 = ca, a0 = ca - 2 * TAU, sx = a => 278 + 214 * (a - a0) / (a1 - a0);
    ctx.fillStyle = '#7dd3a8'; for (let m = Math.ceil(a0 / PITCH); m * PITCH <= a1; m++) { if (((-m % 60) + 60) % 60 < 58) ctx.fillRect(sx(m * PITCH) - 0.5, 196, 1.1, 34); }
    line(ctx, 278, 232, 492, 232, '#7dd3a8', 1.5);
    line(ctx, 278, 300, 492, 300, '#f2c14e', 2.5); ctx.fillStyle = '#f2c14e';
    for (let n = Math.floor(a0 / (2 * TAU)); n * 2 * TAU <= a1; n++) { const b0 = Math.max(a0, n * 2 * TAU), b1 = Math.min(a1, n * 2 * TAU + 0.9); if (b1 > b0) ctx.fillRect(sx(b0), 266, sx(b1) - sx(b0), 34); }
    txt(ctx, 'CKP', 276, 176, SOFT, 13); txt(ctx, 'CMP', 276, 336, SOFT, 13);
    // OBD2 socket and a scan tool on its cable
    box(ctx, 290, 380, 70, 34, '#2f3445', null, 6); for (let k = 0; k < 8; k++) { dot(ctx, 300 + k * 7, 390, '#c9cfdc', 2); dot(ctx, 300 + k * 7, 403, '#c9cfdc', 2); }
    poly(ctx, [[360, 397], [400, 397], [400, 440], [410, 440]], WIRE, 3);
    box(ctx, 410, 380, 86, 120, '#4a5064', null, 12); box(ctx, 420, 392, 66, 50, '#cfe8d8', null, 4);
    ctx.fillStyle = '#d9a030'; ctx.beginPath(); ctx.moveTo(453, 400); ctx.lineTo(468, 430); ctx.lineTo(438, 430); ctx.closePath(); ctx.fill(); txt(ctx, '!', 453, 428, '#2f3445', 16, 'center');
    [0, 1, 2].forEach(k => circ(ctx, 430 + k * 23, 470, 7, '#9aa1b2'));
    tag(ctx, 'OBD2 port', 300, 414, 280, 470, 'r', 110); };

  /* ================= H102 · Engine sensors ================= */
  G('w-transport')('H102', 'hsecu', '📟', 'Engine Sensors', 'Engine Sensors: rpm from pulses, AFR 14.7 : 1, λ = AFR ÷ 14.7',
    'An engine control unit (<b>ECU</b>) is a small computer that reads its sensors and drives its actuators hundreds of times a second. The <b>crank sensor (CKP)</b> counts the teeth of a 60 − 2 wheel for the speed and the crank angle, and the <b>cam sensor (CMP)</b> tells which stroke each cylinder is on. The <b>air mass sensor (MAF)</b>, a heated wire cooled by the air, or the <b>manifold pressure sensor (MAP)</b> tells how much air comes in, and the ECU adds fuel for the ideal ratio <b>14.7 : 1</b> by setting the <b>injector pulse width</b>. The <b>oxygen (lambda) sensor</b> checks the result: <b>λ = AFR ÷ 14.7</b>, above 1 lean and below 1 rich. The <b>pedal (APP)</b> and <b>throttle (TPS)</b> sensors give 0.5–4.5 V, and the pedal has two tracks so a fault is caught. The <b>coolant sensor (ECT)</b> is an NTC thermistor whose resistance falls as it warms, and the <b>knock sensor</b> is a piezo crystal. The <b>ignition coil</b> makes the spark\'s high voltage, the <b>EGR valve</b> returns some exhaust gas to cut NOx, the <b>idle air valve (IAC)</b> sets the air at idle, and faults are read through the <b>OBD2 port</b>.',
    'rpm = (pulses per second ÷ pulses per turn) × 60      fuel = air ÷ 14.7      λ = AFR ÷ 14.7      fraction = (V − 0.5) ÷ (4.5 − 0.5)      pulse width = fuel per injection ÷ injector flow',
    'Turn pulses per second into turns per second first (÷ pulses per turn), then × 60 for rpm. Divide the air by 14.7 for the fuel. For a 0.5–4.5 V sensor, subtract 0.5 V and divide by 4 V.',
    'With an adult, look under the bonnet of a parked car with the engine off and cool. Follow the air intake from the filter box to the throttle and spot the sensors plugged in along the way. Then find the OBD2 socket under the dashboard, where mechanics plug in their scan tools.',
    [ pic('Crank sensor', 'The crank position sensor (<b>CKP</b>) faces a toothed wheel with <b>60 − 2</b> teeth: 60 tooth places with 2 left empty as a marker, so <b>58</b> pulses per turn. The ECU counts <b>2900</b> pulses per second. Set the engine speed in rpm.', 3000, [0, 6000, 50, 'engine speed (rpm)'],
        '2900 ÷ 58 = 50 turns per second, and 50 × 60 = 3000 rpm. The gap left by the 2 missing teeth gives a longer pause in the pulses, which tells the ECU where the crankshaft is.', r1),
      pic('Air in, fuel in', 'The air mass sensor (<b>MAF</b>) measures <b>29.4 g</b> of air per second going into the engine. For clean burning the ECU aims for the ideal air-fuel ratio <b>14.7 : 1</b> (14.7 g of air for every 1 g of fuel). Set the fuel flow the injectors must give.', 2, [0, 5, 0.1, 'fuel flow (g/s)'],
        'fuel = air ÷ AFR = 29.4 ÷ 14.7 = 2.0 g/s. The MAF\'s heated wire is cooled by the air flowing past it, and the current needed to keep it hot tells the ECU the mass of air.', r2),
      pic('Injector pulse width', 'The engine needs <b>1.0 g</b> of fuel per second, shared over <b>100</b> injections per second (4 cylinders at 3000 rpm, each injecting once every 2 turns). While its solenoid holds it open, an injector flows <b>2.5 mg</b> of fuel per millisecond. Set the pulse width (open time) of each injection.', 4, [0, 10, 0.1, 'pulse width (ms)'],
        '1.0 g/s = 1000 mg/s, and 1000 ÷ 100 = 10 mg per injection. The open time is 10 ÷ 2.5 = 4 ms. The ECU makes the pulse longer for more fuel and shorter for less.', r3),
      pic('Pedal sensor', 'In a drive-by-wire car the accelerator pedal sensor (<b>APP</b>) has <b>two tracks</b> for safety. Track 1 gives <b>0.5 V</b> with the pedal released and <b>4.5 V</b> fully pressed, in a straight line; track 2 always gives half of track 1, so the ECU can cross-check them. Track 1 reads <b>1.7 V</b>. How far is the pedal pressed?', 30, [0, 100, 1, 'pedal pressed (%)'],
        '(1.7 − 0.5) ÷ (4.5 − 0.5) = 1.2 ÷ 4 = 0.3, so 30 %. Track 2 should read 0.85 V; if the tracks disagree, the ECU stores a fault and limits the power. The ECU then turns the throttle with a motor, and the throttle sensor (TPS), which works the same way, confirms the opening.', r4),
      chp('Oxygen sensor', 'The oxygen sensor in the exhaust lets the ECU work out the actual air-fuel ratio: <b>17.64 : 1</b>. Find <b>λ = actual AFR ÷ 14.7</b>. Is the mixture rich or lean?', ['λ = 0.83: rich (extra fuel)', 'λ = 1.2: lean (extra air)', 'λ = 1.2: rich (extra fuel)', 'λ = 0.83: lean (extra air)'], 2,
        'λ = 17.64 ÷ 14.7 = 1.2. Above 1 there is more air than the fuel can use, so the mixture is lean and the exhaust holds spare oxygen; the ECU adds a little fuel. λ = 0.83 is 14.7 ÷ 17.64, the ratio upside down.', r5),
      chp('Manifold pressure', 'The manifold pressure sensor (<b>MAP</b>) measures the absolute pressure in the intake manifold, after the throttle. The outside air is at about <b>100 kPa</b>. What does it read at <b>idle</b> and at <b>wide-open throttle</b>?', ['Idle about 100 kPa, wide open about 30 kPa', 'Both about 100 kPa, like the outside air', 'Idle about 30 kPa, wide open about 100 kPa', 'Idle about 200 kPa, wide open about 100 kPa'], 3,
        'At idle the throttle is almost shut (the idle air valve, IAC, lets a little air round it) while the pistons keep sucking, so the manifold is a partial vacuum of about 30 kPa. Wide open, air flows in freely and the pressure rises to almost 100 kPa. The ECU uses MAP to judge the engine load.', r6),
      chp('Knock!', 'At high load, the last part of the mixture in a cylinder explodes on its own after the spark: <b>knock</b>, a metallic pinging that can damage the pistons. Which part detects it, and what does the ECU do?', ['Ignition coil; it raises the spark voltage', 'EGR valve; it shuts off the exhaust gas', 'Knock sensor; it makes the spark earlier', 'Knock sensor; it makes the spark later'], 4,
        'The piezo crystal in the knock sensor, bolted to the block, turns the vibration into a voltage. The ECU then makes the spark later (retards it) so the pressure peaks lower, and moves it back step by step. The coil only makes the spark\'s high voltage, and the EGR valve feeds some exhaust gas back to cut NOx.', r7),
      chp('Cam sensor', 'A scan tool plugged into the <b>OBD2</b> port shows a fault in the cam position sensor (<b>CMP</b>). The crank sensor (<b>CKP</b>) still gives the speed and the crank angle. Why does the ECU need the cam sensor as well?', ['To measure the engine speed more exactly', 'To know which stroke each cylinder is on', 'To find the missing teeth on the crank wheel', 'To open the idle air valve'], 2,
        'A four-stroke cycle takes 2 crank turns, so a piston at the top could be ending its compression stroke or its exhaust stroke, and the crank sensor can\'t tell which. The camshaft turns once per cycle (half crank speed), so its pulse marks the stroke, and the ECU can fire the right spark plug and time each injection.', r8) ]);
})();

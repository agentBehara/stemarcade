/* ================= HIGH SCHOOL · Physics · Relays (syllabus topic H98) =================
   Relay Picker: an electromagnetic relay cut open (coil on an iron core, hinged armature, return spring, COM / NO / NC contacts)
   that pulls in and drops out on a fixed, calm timing loop, with the flux running round the iron and current in the coil circuit.
   Eight rounds: coil current I = V/R, contact rating for a heater load, picking relay types for six jobs (three rounds),
   reed-relay coil power P = VI, the flyback diode across the coil, and wiring to NO or NC contacts.
   Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Electromagnetism · Relays and Switching';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4a4f63', WIRE = '#5d6475', STEEL = '#8c93a6', IRON = '#6d7385', CU = '#d07a34', SILVER = '#c9ced8', FLUX = '#5b7fd6';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const osc = per => 0.5 - 0.5 * Math.cos(TAU * now() / per);   // 0 → 1 → 0 every `per` seconds (0 at time 0)
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = WIRE, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // charges (conventional current) moving along a wire path at `speed` px/s; fixed spacing, so the picture is complete at t = 0
  const flow = (ctx, pts, speed, col = ORG, gap = 28, r = 3.5) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, d, pts[i - 1], pts[i]]); L += d; }
    for (let s = ((now() * speed) % gap + gap) % gap; s < L; s += gap) { const g = seg.find(q => s >= q[0] && s <= q[0] + q[1]) || seg[seg.length - 1], k = g[1] ? (s - g[0]) / g[1] : 0;
      dot(ctx, g[2][0] + (g[3][0] - g[2][0]) * k, g[2][1] + (g[3][1] - g[2][1]) * k, col, r); } };
  const zig = (ctx, ax, ay, bx, by, col = DARK, n = 6, amp = 8, lw = 2.5) => { const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, p = [[ax, ay]];
    for (let i = 1; i < n * 2; i++) { const k = i / (n * 2), a = i % 2 ? amp : -amp; p.push([ax + dx * k + nx * a, ay + dy * k + ny * a]); } p.push([bx, by]); poly(ctx, p, col, lw); };
  const battery = (ctx, x, y) => { ctx.fillStyle = '#fff'; ctx.fillRect(x - 12, y - 16, 24, 32); line(ctx, x - 6, y - 14, x - 6, y + 14, INK, 3); line(ctx, x + 6, y - 8, x + 6, y + 8, INK, 6); txt(ctx, '+', x - 14, y - 18, RED, 15, 'center'); };
  const acSource = (ctx, x, y, r = 16) => { circ(ctx, x, y, r, '#fff', INK, 2.5); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath();
    for (let k = 0; k <= 20; k++) { const u = -r * 0.6 + k * r * 1.2 / 20, w = -r * 0.35 * Math.sin(k / 20 * TAU - now() * 3); k ? ctx.lineTo(x + u, y + w) : ctx.moveTo(x + u, y + w); } ctx.stroke(); };
  const data = (ctx, list, x = 712, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a part label with a thin leader line; long labels (any language) wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 104) => {
    const s = T(key); ctx.save(); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const w0 = Math.max(...rows.map(r => ctx.measureText(r).width)), sz = w0 > maxW ? Math.max(10, Math.floor(14 * maxW / w0)) : 14, w = w0 * sz / 14; ctx.restore();
    // the leader line meets the end of the text nearest the part, so it never runs through the words
    const ax = side === 'r' ? (px > lx + w ? lx + w + 4 : lx - 4) : (px < lx - w ? lx - w - 4 : lx + 4);
    line(ctx, px, py, ax, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', sz, side === 'r' ? 'left' : 'right')); };
  const num = (ctx, n, x, y) => { circ(ctx, x, y, 15, VIO); txt(ctx, String(n), x, y + 6, '#fff', 17, 'center'); };
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(255,255,255,.75)'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- the relay's fixed timing loop (5 s): the coil is energised for the first half, then switched off.
     It never depends on the slider or on the answer. pull = 1 means the armature is pulled in (COM on NO). ---- */
  const PER = 5;
  const phase = () => ((now() % PER) + PER) % PER;
  const coilOn = () => { const p = phase(); return p < 2.5 || p >= 4.75; };
  const pullIn = () => { const p = phase(); return p < 2.5 ? 1 : p < 2.75 ? 1 - ease((p - 2.5) / 0.25) : p < 4.75 ? 0 : ease((p - 4.75) / 0.25); };
  // field strength shown: rises and falls smoothly with the coil current (no sudden jumps)
  const fieldK = () => { const p = phase(); return p < 2.4 ? 1 : p < 2.7 ? 1 - (p - 2.4) / 0.3 : p < 4.7 ? 0 : p < 4.9 ? (p - 4.7) / 0.2 : 1; };

  /* ---- an electromagnetic relay cut open, drawn in its own frame (about 300 × 235 units) ----
     yoke and core of soft iron, copper coil, armature hinged at the top of the yoke, return spring, and contacts on the right.
     o.field: 0…1 how strongly to show the flux; o.cur: current-dot speed in the coil leads. Returns pin positions on the canvas. */
  const relay = (ctx, ox, oy, s, pull, o = {}) => {
    const P = (x, y) => [ox + x * s, oy + y * s], a = -0.11 * (1 - pull), ca = Math.cos(a), sa = Math.sin(a);
    const arm = d => [7 + d * ca, 50 + d * sa];   // a point d units along the armature's centre line
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // base and pins
    ctx.fillStyle = '#e4dcc6'; U.rr(ctx, -12, 200, 292, 16, 4); ctx.fill(); ctx.strokeStyle = '#b8a984'; ctx.lineWidth = 1.5; ctx.stroke();
    [60, 114, 165, 226, 250].forEach(x => { ctx.fillStyle = '#b9bfcb'; ctx.fillRect(x - 3, 216, 6, 18); });
    // spring bracket on the yoke, yoke and core
    ctx.fillStyle = STEEL; ctx.fillRect(0, 0, 9, 46); ctx.fillRect(0, 0, 74, 7);
    ctx.fillStyle = STEEL; ctx.fillRect(0, 44, 14, 156); ctx.fillRect(0, 186, 126, 14);
    ctx.fillStyle = IRON; ctx.fillRect(74, 56, 26, 130);
    // coil on its bobbin
    ctx.fillStyle = '#5a5f70'; ctx.fillRect(48, 70, 78, 6); ctx.fillRect(48, 178, 78, 6);
    ctx.fillStyle = CU; ctx.fillRect(52, 76, 70, 102);
    ctx.strokeStyle = 'rgba(120,60,20,.55)'; ctx.lineWidth = 1.5; for (let y = 80; y < 178; y += 6) { ctx.beginPath(); ctx.moveTo(52, y); ctx.lineTo(122, y + 2); ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(74, 76, 26, 102);   // the core seen through the cut
    // coil leads down to the two coil pins
    poly(ctx, [[56, 178], [56, 205], [60, 216]], CU, 2.5); poly(ctx, [[118, 178], [118, 205], [114, 216]], CU, 2.5);
    // armature (rotated about its hinge)
    ctx.save(); ctx.translate(7, 50); ctx.rotate(a); ctx.fillStyle = '#7b8194'; U.rr(ctx, -6, -5, 186, 10, 3); ctx.fill(); ctx.strokeStyle = '#4f5466'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    circ(ctx, 7, 50, 4, '#3f4456');
    // flux: a closed loop round the iron (up the core, along the armature, down the yoke), plus leakage loops beside the coil
    const f = o.field || 0;
    if (f > 0.02) { ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * f; ctx.strokeStyle = FLUX; ctx.lineWidth = 2.5; ctx.setLineDash([7, 7]); ctx.lineDashOffset = now() * 22;
      const e = arm(87); ctx.beginPath(); ctx.moveTo(87, 182); ctx.lineTo(87, 60); ctx.lineTo(e[0], e[1]); ctx.lineTo(arm(3)[0] + 1, arm(3)[1]); ctx.lineTo(7, 193); ctx.lineTo(87, 193); ctx.stroke();
      [34, 58].forEach(w => { ctx.beginPath(); ctx.moveTo(100, 64); ctx.bezierCurveTo(100 + w * 1.6, 70, 100 + w * 1.6, 176, 100, 182); ctx.stroke(); });
      ctx.restore(); }
    // return spring from the bracket to the armature
    const sp = arm(58); zig(ctx, 62, 7, sp[0], sp[1] - 5, '#3f4456', 6, 5, 2);
    // fixed contacts: NC above the moving contact, NO below; blades run to their pins
    poly(ctx, [[186, 15], [250, 15], [250, 216]], '#9aa1b2', 4); poly(ctx, [[187, 65], [226, 65], [226, 216]], '#9aa1b2', 4);
    ctx.fillStyle = SILVER; ctx.fillRect(180, 15, 12, 6); ctx.fillRect(181, 59, 12, 6);
    // moving contact on the armature's end, and the flexible lead to COM
    const E = arm(180); ctx.fillStyle = SILVER; ctx.fillRect(E[0] - 6, E[1] - 9, 12, 18); ctx.strokeStyle = '#7b8194'; ctx.lineWidth = 1; ctx.strokeRect(E[0] - 6, E[1] - 9, 12, 18);
    const B = arm(152); ctx.strokeStyle = '#b07a3a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(B[0], B[1] + 4); ctx.bezierCurveTo(B[0] + 22, B[1] + 60, 150, 150, 165, 216); ctx.stroke();
    ctx.restore();
    // current in the coil leads (conventional current, in at the left pin, out at the right)
    if (o.cur) { const p1 = [P(60, 232), P(60, 216), P(56, 205), P(56, 178)], p2 = [P(118, 178), P(118, 205), P(114, 216), P(114, 232)];
      flow(ctx, p1, o.cur, ORG, 14, 2.8); flow(ctx, p2, o.cur, ORG, 14, 2.8); }
    return { c1:P(60, 234), c2:P(114, 234), com:P(165, 234), no:P(226, 234), nc:P(250, 234), arm:P(...arm(110)), spring:P(...arm(58)), core:P(87, 120), coil:P(122, 150), E:P(...arm(180)), nob:P(226, 90), ncb:P(250, 40) }; };
  const pinNames = (ctx, R, size = 13) => [['COM', R.com], ['NO', R.no], ['NC', R.nc]].forEach(([s, [x, y]], i) => U.text(ctx, s, x + (i === 1 ? -4 : i === 2 ? 6 : 0), y + 18, { size, color:DARK, align:'center', bg:'rgba(255,255,255,.9)' }));

  // choice round: picture on the left, four boxes on the right.
  // Long option text: one line shrinking from 20 px down to 17 px; if it still does not fit, two lines (18 px down); last resort smaller.
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const optText = (ctx, s, x, y, col) => { const W = 340, wd = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    ctx.save(); let sz = 20; while (sz > 17 && wd(sz) > W) sz--; if (wd(sz) <= W) { ctx.restore(); U.text(ctx, s, x, y + 45, { size:sz, color:col }); return; }
    const ws = s.split(' '); let best = null;
    for (sz = 18; sz >= 11 && !best; sz--) { ctx.font = FONT(sz); for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' ');
        const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; if (wa <= W && wb <= W && (!best || Math.max(wa, wb) < best.m)) best = { a, b, sz, m:Math.max(wa, wb) }; } }
    if (!best) { sz = 16; while (sz > 8 && wd(sz) > W) sz--; ctx.restore(); U.text(ctx, s, x, y + 45, { size:sz, color:col }); return; }
    ctx.restore(); U.text(ctx, best.a, x, y + 33, { size:best.sz, color:col }); U.text(ctx, best.b, x, y + 33 + best.sz + 4, { size:best.sz, color:col }); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : INK }); optText(ctx, T(o), 572, y, on ? '#fff' : INK); }); };
    return r; };

  // a lamp; glow 0…1
  const lamp = (ctx, x, y, glow) => { if (glow > 0.02) { const g = ctx.createRadialGradient(x, y, 4, x, y, 40); g.addColorStop(0, 'rgba(255,214,90,' + (0.75 * glow).toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.fill(); }
    circ(ctx, x, y, 17, glow > 0.02 ? 'rgba(255,236,160,' + (0.35 + 0.6 * glow).toFixed(2) + ')' : '#f4f6fb', DARK, 2.5);
    ctx.strokeStyle = glow > 0.5 ? '#d08a10' : DARK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 7, y + 17); ctx.lineTo(x - 5, y - 2); ctx.lineTo(x - 2, y + 3); ctx.lineTo(x + 2, y - 3); ctx.lineTo(x + 5, y + 2); ctx.lineTo(x + 7, y + 17); ctx.stroke(); };
  // a heater element (zigzag), glowing with heat 0…1, and gentle rising heat waves when hot
  const heater = (ctx, x0, x1, y, heat) => { const r = Math.round(110 + 145 * heat), g = Math.round(115 - 45 * heat), b = Math.round(125 - 95 * heat);
    if (heat > 0.05) { ctx.fillStyle = 'rgba(255,120,40,' + (0.25 * heat).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, y, (x1 - x0) / 2 + 6, 16, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalAlpha = heat * 0.7; ctx.strokeStyle = '#e8743a'; ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) { const xx = x0 + (k + 0.5) * (x1 - x0) / 3, q = (now() * 0.5 + k / 3) % 1; ctx.beginPath();
        for (let j = 0; j <= 12; j++) { const yy = y - 18 - q * 40 - j * 2.5, xw = xx + 4 * Math.sin(j * 0.8 + now() * 2); j ? ctx.lineTo(xw, yy) : ctx.moveTo(xw, yy); } ctx.stroke(); } ctx.restore(); }
    zig(ctx, x0, y, x1, y, 'rgb(' + r + ',' + g + ',' + b + ')', 7, 9, 4); };
  // a motor seen from the side: body, end bell, turning shaft mark; spin in rad/s
  const motor = (ctx, x, y, spin) => { ctx.fillStyle = '#7d8496'; U.rr(ctx, x - 60, y - 34, 96, 68, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = -2; k <= 2; k++) line(ctx, x - 50, y + k * 12, x + 26, y + k * 12, '#6a7183', 2);
    circ(ctx, x + 50, y, 26, '#c9cfdc', DARK, 2.5); const a = now() * spin; for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3; line(ctx, x + 50, y, x + 50 + 20 * Math.cos(b), y + 20 * Math.sin(b), DARK, 3); } circ(ctx, x + 50, y, 5, DARK); };

  /* ---- round pictures ---- */
  // R1: the relay with its coil circuit and a lamp on the NO contact. The slider (coil current) sets how fast the charges
  // move in the coil circuit and how strongly the flux is shown; the pull-in timing is fixed.
  const r1 = (ctx, v) => { const pull = pullIn(), on = coilOn(), k = clamp(Math.max(0, v) / 150, 0, 1);
    const R = relay(ctx, 150, 128, 1.3, pull, { field:fieldK() * (0.15 + 0.85 * k), cur:on ? 8 + 110 * k : 0 });
    // coil circuit with the 12 V battery
    const cl = [R.c1, [R.c1[0], 482], [R.c2[0], 482], R.c2]; poly(ctx, cl); battery(ctx, (R.c1[0] + R.c2[0]) / 2, 482);
    if (on) flow(ctx, [[R.c2[0], R.c2[1]], [R.c2[0], 482], [R.c1[0], 482], R.c1], 8 + 110 * k, ORG, 22, 3.2);
    // load circuit: COM → mains → lamp → NO; the NC pin is left free
    const ld = [R.no, [R.no[0], 458], [600, 458], [600, 352]], rt = [[600, 308], [600, 272], [662, 272], [662, 500], [R.com[0], 500], R.com];
    poly(ctx, ld); poly(ctx, rt); line(ctx, R.nc[0], R.nc[1], R.nc[0], R.nc[1] + 8, WIRE, 3); acSource(ctx, 662, 400);
    lamp(ctx, 600, 330, pull > 0.95 ? 1 : 0);
    if (pull > 0.95) flow(ctx, [...rt.slice().reverse(), [600, 308]], 26, '#e0a020', 26, 3);
    pinNames(ctx, R, 12);
    tag(ctx, 'spring', R.spring[0], R.spring[1] - 14, 22, 150); tag(ctx, 'armature', R.arm[0], R.arm[1], 22, 212); tag(ctx, 'iron core', R.core[0], R.core[1] + 30, 22, 280);
    tag(ctx, 'coil', R.coil[0] - 30, R.coil[1] + 50, 22, 360); tag(ctx, 'contacts', R.E[0] + 10, R.E[1], 545, 160, 'r', 120); tag(ctx, 'lamp', 617, 330, 545, 236, 'r', 120);
    data(ctx, ['V = 12 V', 'R = 240 Ω']); };

  // R2: the relay switching a heater on the mains (NO contact); a small battery works the coil
  const r2 = ctx => { const pull = pullIn(), on = coilOn();
    const R = relay(ctx, 60, 128, 1.0, pull, { field:fieldK(), cur:on ? 40 : 0 });
    poly(ctx, [R.c1, [R.c1[0], 392], [R.c2[0], 392], R.c2]); battery(ctx, (R.c1[0] + R.c2[0]) / 2, 392);
    poly(ctx, [R.no, [R.no[0], 420], [330, 420]]); poly(ctx, [[460, 420], [490, 420], [490, 476], [R.com[0], 476], R.com]); acSource(ctx, 490, 448, 15);
    heater(ctx, 330, 460, 420, pull);
    if (pull > 0.95) flow(ctx, [[R.com[0], R.com[1]], [R.com[0], 476], [490, 476], [490, 420], [460, 420], [330, 420], [R.no[0], 420], R.no], 40, '#e0a020', 26, 3);
    pinNames(ctx, R, 12); tag(ctx, 'heater', 340, 426, 250, 460, 'r', 120); tag(ctx, 'contacts', R.E[0] + 8, R.E[1], 330, 228, 'r', 120);
    data(ctx, ['P = 2 kW', 'V = 230 V'], 330, 150); };

  // R3: two jobs. 1: a heater switched on and off every second or so (its on/off trace scrolls); 2: a motor getting too hot
  const r3 = ctx => { panel(ctx, 24, 120, 228, 380); panel(ctx, 268, 120, 228, 380); num(ctx, 1, 48, 146); num(ctx, 2, 292, 146);
    const t = now(), sw = ((t % 2) + 2) % 2 < 1 ? 1 : 0;   // on for 1 s, off for 1 s
    heater(ctx, 70, 206, 330, sw);
    // trace of the on/off switching, scrolling left
    ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 1.5; ctx.strokeRect(46, 400, 184, 70); ctx.save(); ctx.beginPath(); ctx.rect(46, 400, 184, 70); ctx.clip();
    ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); const pxs = 46; // 46 px per second
    for (let x = 46; x <= 232; x += 2) { const tt = t - (230 - x) / pxs, s = ((tt % 2) + 2) % 2 < 1 ? 1 : 0, y = s ? 414 : 456; x === 46 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
    // the motor warms up and cools again; heat shimmer above it, thermometer beside it
    const h = osc(8); motor(ctx, 360, 330, 6);
    ctx.save(); ctx.globalAlpha = 0.25 + 0.6 * h; ctx.strokeStyle = '#e8743a'; ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) { const xx = 330 + k * 30, q = (t * 0.5 + k / 3) % 1; ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = 282 - q * 50 - j * 3, xw = xx + 4 * Math.sin(j * 0.8 + t * 2); j ? ctx.lineTo(xw, yy) : ctx.moveTo(xw, yy); } ctx.stroke(); } ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, 446, 176, 18, 130, 9); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, 455, 314, 13, RED, DARK, 2);
    const hh = 40 + 70 * h; ctx.fillStyle = RED; ctx.fillRect(451, 304 - hh, 8, hh);
    poly(ctx, [[300, 330], [280, 330], [280, 440], [470, 440]], WIRE, 4); flow(ctx, [[470, 440], [280, 440], [280, 330], [300, 330]], 30 + 30 * h, ORG, 24, 3);
    tag(ctx, 'heater', 138, 318, 60, 200, 'r', 160); tag(ctx, 'motor', 340, 300, 300, 200, 'r', 120); };

  // R4: two jobs. 1: a stairwell light that goes out by itself a while after the button is pressed; 2: a door with a magnet on its edge
  const r4 = ctx => { panel(ctx, 24, 120, 228, 380); panel(ctx, 268, 120, 228, 380); num(ctx, 1, 48, 146); num(ctx, 2, 292, 146);
    const t = now(), p = ((t % 7) + 7) % 7, glow = p < 4.5 ? 1 : p < 5 ? 1 - (p - 4.5) / 0.5 : 0;   // pressed at 0, goes out after a while
    // stairs
    ctx.fillStyle = '#d9dce6'; ctx.beginPath(); ctx.moveTo(40, 480); for (let k = 0; k < 6; k++) { ctx.lineTo(40 + k * 32, 480 - k * 36); ctx.lineTo(72 + k * 32, 480 - k * 36); } ctx.lineTo(236, 480); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; ctx.stroke();
    // ceiling lamp with its light cone
    line(ctx, 150, 168, 150, 188, DARK, 2); if (glow > 0.02) { ctx.fillStyle = 'rgba(255,224,120,' + (0.35 * glow).toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(140, 200); ctx.lineTo(60, 470); ctx.lineTo(240, 470); ctx.lineTo(160, 200); ctx.closePath(); ctx.fill(); }
    lamp(ctx, 150, 204, glow);
    // push button on the wall and the elapsed-time dial
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 44, 300, 26, 34, 5); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, 57, 317, 7, p < 0.4 ? '#f0b44a' : '#c9cfdc', DARK, 1.5);
    circ(ctx, 216, 196, 20, '#fff', DARK, 2); const ha = -Math.PI / 2 + Math.min(p, 4.5) / 4.5 * TAU; line(ctx, 216, 196, 216 + 15 * Math.cos(ha), 196 + 15 * Math.sin(ha), VIO, 2.5); dot(ctx, 216, 196, VIO, 3);
    // door seen from above: hinge, door swinging open and closed, magnet on its edge, sensor box on the frame
    const hx = 300, hy = 420, ang = -1.1 * osc(6); line(ctx, 284, 420, hx, 420, '#7d8496', 8); line(ctx, 470, 420, 486, 420, '#7d8496', 8);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.fillStyle = '#c99a62'; ctx.fillRect(0, -6, 166, 12); ctx.fillStyle = RED; ctx.fillRect(140, -16, 12, 10); ctx.fillStyle = BLU; ctx.fillRect(152, -16, 12, 10); ctx.restore();
    ctx.setLineDash([4, 5]); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, 160, -1.2, 0); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#8a8fa8'; U.rr(ctx, 436, 396, 30, 14, 3); ctx.fill(); poly(ctx, [[466, 403], [478, 403], [478, 250], [440, 250]], WIRE, 2.5);
    // the alarm bell rocks while the door is open
    const open = clamp((osc(6) - 0.25) / 0.2, 0, 1), rock = open * 0.18 * Math.sin(t * 9);
    ctx.save(); ctx.translate(420, 236); ctx.rotate(rock); ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.moveTo(-18, 14); ctx.quadraticCurveTo(-18, -16, 0, -16); ctx.quadraticCurveTo(18, -16, 18, 14); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, 0, 17, 4, DARK); ctx.restore();
    tag(ctx, 'magnet', hx + 152 * Math.cos(ang) + 11 * Math.sin(ang), hy + 152 * Math.sin(ang) - 11 * Math.cos(ang), 404, 476, 'r', 86); tag(ctx, 'door', hx + 40 * Math.cos(ang), hy + 40 * Math.sin(ang), 290, 476, 'r', 90);
    tag(ctx, 'alarm', 400, 236, 300, 200, 'r', 90); tag(ctx, 'button', 57, 300, 40, 270, 'r', 120); };

  // R5: a reed relay: a coil wound round a sealed glass tube with two springy iron blades inside (fixed timing loop),
  // and below it a bare reed switch whose blades close as a magnet slides past. The slider (coil power) sets how warm the coil looks.
  const reedTube = (ctx, cx, cy, len, close) => {   // glass tube with two overlapping blades; close 0…1
    ctx.fillStyle = 'rgba(200,225,245,.45)'; U.rr(ctx, cx - len / 2, cy - 20, len, 40, 20); ctx.fill(); ctx.strokeStyle = '#8fb3d6'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, cx - len / 2 - 40, cy - 3, cx - len / 2 + 6, cy - 3, '#9aa1b2', 3); line(ctx, cx + len / 2 - 6, cy + 3, cx + len / 2 + 40, cy + 3, '#9aa1b2', 3);
    const g = 4.5 * (1 - close);   // the tips are 1 px either side of the axis when closed (touching), further apart when open
    poly(ctx, [[cx - len / 2 + 6, cy - 3], [cx + 18, cy - 1 - g]], '#7b8194', 4.5); poly(ctx, [[cx + len / 2 - 6, cy + 3], [cx - 18, cy + 1 + g]], '#7b8194', 4.5); };
  const r5 = (ctx, v) => { const pull = pullIn(), on = coilOn(), k = clamp(Math.max(0, v) / 200, 0, 1), cx = 330, cy = 230;
    // warmth of the coil: a soft orange halo that grows with the power on the slider
    if (k > 0.01) { const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, 170); g.addColorStop(0, 'rgba(255,140,60,' + (0.35 * k).toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 190, cy - 120, 380, 240); }
    // field along the tube (dashed loops) while the coil is on
    const f = fieldK(); if (f > 0.02) { ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * f; ctx.strokeStyle = FLUX; ctx.lineWidth = 2; ctx.setLineDash([7, 7]); ctx.lineDashOffset = now() * 22;
      [70, 100].forEach(h => { ctx.beginPath(); ctx.ellipse(cx, cy, 175, h, 0, 0, TAU); ctx.stroke(); }); ctx.restore(); }
    // the coil: back half, tube, front half
    ctx.fillStyle = 'rgba(233,192,143,.45)'; U.rr(ctx, cx - 110, cy - 46, 220, 92, 10); ctx.fill();
    reedTube(ctx, cx, cy, 300, pull);
    ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = CU; ctx.lineWidth = 3; for (let x = cx - 104; x <= cx + 104; x += 10) { ctx.beginPath(); ctx.moveTo(x - 3, cy - 44); ctx.quadraticCurveTo(x + 2, cy, x + 3, cy + 44); ctx.stroke(); } ctx.restore();
    ctx.fillStyle = '#5a5f70'; ctx.fillRect(cx - 116, cy - 52, 8, 104); ctx.fillRect(cx + 108, cy - 52, 8, 104);
    // coil leads to a 5 V supply below, current dots while on
    const lead = [[cx - 100, cy + 46], [cx - 100, 330], [cx + 100, 330], [cx + 100, cy + 46]]; poly(ctx, lead, CU, 2.5); battery(ctx, cx, 330);
    if (on) flow(ctx, lead.slice().reverse(), 10 + 90 * k, ORG, 20, 3);
    // a bare reed switch with a bar magnet sliding past above it
    const sy = 440, mx = cx - 190 + 380 * osc(7), close = clamp(1 - (Math.abs(mx - cx) - 40) / 50, 0, 1);
    reedTube(ctx, cx, sy, 200, close);
    ctx.fillStyle = RED; ctx.fillRect(mx - 40, sy - 62, 40, 20); ctx.fillStyle = BLU; ctx.fillRect(mx, sy - 62, 40, 20); txt(ctx, 'N', mx - 20, sy - 46, '#fff', 14, 'center'); txt(ctx, 'S', mx + 20, sy - 46, '#fff', 14, 'center');
    tag(ctx, 'glass tube', cx - 140, cy - 14, 40, 150, 'r', 110); tag(ctx, 'coil', cx + 60, cy - 44, 560, 300, 'r', 120); tag(ctx, 'blades', cx - 60, sy - 3, 40, 400, 'r', 100); txt(ctx, T('magnet'), mx, sy - 72, '#4a4f63', 14, 'center');
    data(ctx, ['V = 5 V', 'I = 10 mA']); };

  // R6: two jobs. 1: a valve that must stay where it is through a power cut; 2: a machine guard that must stop the cutter for certain
  const r6 = ctx => { panel(ctx, 24, 120, 228, 380); panel(ctx, 268, 120, 228, 380); num(ctx, 1, 48, 146); num(ctx, 2, 292, 146);
    const t = now(), p = ((t % 6) + 6) % 6, power = p < 3 ? 1 : 0;   // power on for 3 s, then a 3 s power cut
    // pipe with the valve held open: water keeps flowing through the whole loop
    ctx.fillStyle = '#c9d6ea'; ctx.fillRect(36, 380, 204, 34); flow(ctx, [[36, 397], [240, 397]], 40, '#5b9be0', 22, 4);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 112, 340, 52, 40, 6); ctx.fill(); line(ctx, 138, 340, 138, 316, DARK, 4); line(ctx, 120, 316, 156, 316, DARK, 5);
    // power line from the wall socket with its indicator
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, 40, 190, 40, 50, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, 52, 212, 4, DARK); circ(ctx, 68, 212, 4, DARK);
    poly(ctx, [[80, 215], [138, 215], [138, 340]], WIRE, 3);
    circ(ctx, 200, 210, 14, power ? '#ffd65a' : '#e4e6ee', DARK, 2); if (!power) { line(ctx, 190, 200, 210, 220, RED, 3); line(ctx, 210, 200, 190, 220, RED, 3); }
    if (power) flow(ctx, [[80, 215], [138, 215], [138, 340]], 30, ORG, 22, 3);
    // machine with a cutter disc behind a sliding guard; the disc slows to rest while the guard is open
    const gp = ((t % 8) + 8) % 8, open = gp < 3 ? 0 : gp < 4 ? ease(gp - 3) : gp < 6 ? 1 : 1 - ease(gp - 6);
    // disc angle: integral of a speed that drops to 0 while open (precomputed shape so it is smooth and loops)
    const spd = u => u < 3.2 ? 8 : u < 4.4 ? 8 * (1 - ease((u - 3.2) / 1.2)) : u < 6.2 ? 0 : 8 * ease((u - 6.2) / 1.2);
    let ang = 0; for (let u = 0; u < gp; u += 0.05) ang += spd(u) * Math.min(0.05, gp - u);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 290, 400, 184, 80, 8); ctx.fill(); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(300, 380, 164, 20);
    const dx = 382, dy = 300; circ(ctx, dx, dy, 52, '#d6dae4', DARK, 3);
    for (let k = 0; k < 16; k++) { const a = ang + k * TAU / 16; ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(dx + 52 * Math.cos(a), dy + 52 * Math.sin(a)); ctx.lineTo(dx + 60 * Math.cos(a + 0.1), dy + 60 * Math.sin(a + 0.1)); ctx.lineTo(dx + 52 * Math.cos(a + 0.2), dy + 52 * Math.sin(a + 0.2)); ctx.fill(); }
    line(ctx, dx, dy, dx + 40 * Math.cos(ang), dy + 40 * Math.sin(ang), DARK, 3); circ(ctx, dx, dy, 8, DARK);
    // the clear guard slides up out of the way and back down
    const gy = 222 - 70 * open; ctx.fillStyle = 'rgba(170,205,235,.45)'; ctx.fillRect(306, gy, 152, 156); ctx.strokeStyle = '#6d8fbf'; ctx.lineWidth = 3; ctx.strokeRect(306, gy, 152, 156);
    line(ctx, 300, 150, 300, 380, '#9aa1b2', 4); line(ctx, 464, 150, 464, 380, '#9aa1b2', 4);
    tag(ctx, 'valve', 112, 352, 40, 290, 'r', 64); tag(ctx, 'power', 214, 210, 160, 170, 'r', 80); tag(ctx, 'guard', 458, gy + 40, 420, 146, 'r', 66); tag(ctx, 'cutter', dx - 30, dy + 30, 318, 146, 'r', 80); };

  // R7: a transistor switches the relay coil; a diode sits across the coil. The control signal scrolls; while it is high,
  // current flows down through the coil and its field builds; while it is low the transistor is off.
  const r7 = ctx => { const on = coilOn(), f = fieldK(), t = now();
    const top = 160, bot = 318, cx = 210, dx = 340;
    line(ctx, 120, top, 400, top, RED, 3); txt(ctx, '+12 V', 404, top + 6, RED, 16);
    // coil: four loops, with flux rings beside it
    poly(ctx, [[cx, top], [cx, 190]]); ctx.strokeStyle = CU; ctx.lineWidth = 3.5; ctx.beginPath(); for (let k = 0; k < 4; k++) ctx.arc(cx, 205 + k * 28, 14, -Math.PI / 2, Math.PI / 2); ctx.stroke(); poly(ctx, [[cx, 288], [cx, bot]]);
    if (f > 0.02) { ctx.save(); ctx.globalAlpha = 0.2 + 0.7 * f; ctx.strokeStyle = FLUX; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = t * 18; [38, 62].forEach(w => { ctx.beginPath(); ctx.ellipse(cx, 247, w * 0.7, 40 + w, 0, 0, TAU); ctx.stroke(); }); ctx.restore(); }
    // relay armature and contact, sketched beside the coil, moving with the timing loop
    const pull = pullIn(); ctx.setLineDash([4, 4]); line(ctx, cx - 62, 247, cx - 30, 247, '#9aa1b2', 2); ctx.setLineDash([]);
    ctx.save(); ctx.translate(cx - 70, 300); ctx.rotate(-0.25 * (1 - pull) - Math.PI / 2 + 0.08); ctx.fillStyle = '#7b8194'; ctx.fillRect(0, -4, 110, 8); ctx.restore(); circ(ctx, cx - 70, 300, 4, DARK);
    // diode across the coil, cathode (bar) to +12 V
    poly(ctx, [[cx, top], [dx, top], [dx, 220]]); poly(ctx, [[dx, 262], [dx, bot], [cx, bot]]);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(dx - 16, 262); ctx.lineTo(dx + 16, 262); ctx.lineTo(dx, 232); ctx.closePath(); ctx.fill(); line(ctx, dx - 16, 230, dx + 16, 230, INK, 3.5); line(ctx, dx, 220, dx, 230, WIRE, 3);
    // NPN transistor: collector up to the coil, emitter to 0 V
    poly(ctx, [[cx, bot], [cx, 350]]); circ(ctx, cx - 4, 372, 26, null, INK, 2); line(ctx, cx - 16, 356, cx - 16, 388, INK, 4);
    line(ctx, cx - 16, 364, cx, 350, INK, 2.5); line(ctx, cx - 16, 380, cx, 394, INK, 2.5); U.arrow(ctx, cx - 10, 386, cx + 2, 395, INK, 2);
    poly(ctx, [[cx, 394], [cx, 440]]); line(ctx, cx - 18, 440, cx + 18, 440, INK, 3); line(ctx, cx - 11, 447, cx + 11, 447, INK, 3); line(ctx, cx - 4, 454, cx + 4, 454, INK, 3); txt(ctx, '0 V', cx + 26, 448, SOFT, 14);
    // base resistor and the control signal
    poly(ctx, [[cx - 16, 372], [cx - 30, 372]]); zig(ctx, cx - 30, 372, cx - 80, 372, DARK, 4, 6); poly(ctx, [[cx - 80, 372], [cx - 96, 372]]);
    ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 1.5; ctx.strokeRect(30, 340, 84, 64); ctx.save(); ctx.beginPath(); ctx.rect(30, 340, 84, 64); ctx.clip(); ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath();
    for (let x = 30; x <= 116; x += 2) { const tt = t - (114 - x) / 34, pp = ((tt % PER) + PER) % PER, hi = pp < 2.5 || pp >= 4.75, y = hi ? 354 : 392; x === 30 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
    // current down through the coil and transistor while it is on
    if (on) flow(ctx, [[150, top], [cx, top], [cx, 190], [cx, 300], [cx, bot], [cx, 350], [cx, 394], [cx, 440]], 40, ORG, 24, 3.5);
    tag(ctx, 'coil', cx + 14, 230, 250, 200, 'r', 80); tag(ctx, 'diode', dx + 14, 246, 380, 300, 'r', 100); tag(ctx, 'transistor', cx + 22, 372, 300, 410, 'r', 150); tag(ctx, 'armature', cx - 70, 240, 40, 200, 'r', 80); };

  // R8: a relay with COM, NO and NC pins; a pump's two leads wait to be connected; the relay clicks in and out on its timing loop
  const r8 = ctx => { const pull = pullIn(), on = coilOn();
    const R = relay(ctx, 60, 128, 1.05, pull, { field:fieldK(), cur:on ? 40 : 0 });
    poly(ctx, [R.c1, [R.c1[0], 400], [R.c2[0], 400], R.c2]); battery(ctx, (R.c1[0] + R.c2[0]) / 2, 400);
    pinNames(ctx, R, 14);
    // pump with its mains supply; its two free leads wait to be connected
    const px = 400, py = 458; circ(ctx, px, py, 28, '#c9cfdc', DARK, 3); for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.4; line(ctx, px, py, px + 20 * Math.cos(a), py + 20 * Math.sin(a), DARK, 3); } circ(ctx, px, py, 6, DARK);
    ctx.fillStyle = '#7d8496'; ctx.fillRect(px - 64, py - 8, 38, 16);
    poly(ctx, [[px + 26, py + 6], [480, py + 6], [480, 437]]); acSource(ctx, 480, 422, 15);
    const ends = [[400, 330], [440, 330]];
    poly(ctx, [[px, py - 28], ends[0]], '#3f6db5', 3); poly(ctx, [[480, 407], [480, 372], [440, 372], ends[1]], '#3f6db5', 3);
    ends.forEach(([x, y]) => { ctx.fillStyle = '#3f6db5'; U.rr(ctx, x - 6, y - 14, 12, 14, 3); ctx.fill(); txt(ctx, '?', x, y - 22, VIO, 18, 'center'); });
    tag(ctx, 'pump', px - 20, py + 20, 300, 500, 'r', 80); };

  /* ================= H98 · Relays ================= */
  G('elec')('H98', 'hsrelay', '🔀', 'Relay Picker', 'Relays: Coil Current I = V ÷ R, Coil Power P = VI, Contact Ratings and Relay Types',
    'A <b>relay</b> is a switch worked by a small electrical signal. In an <b>electromagnetic relay</b> the coil current I = V ÷ R magnetises an iron core, which pulls an iron <b>armature</b>; the armature moves the common contact (COM) from the <b>normally closed</b> (NC) contact to the <b>normally open</b> (NO) one, and a spring pulls it back when the coil is switched off. The coil uses power P = VI. The contacts must be rated above the load current I = P ÷ V. A <b>solid-state relay</b> (SSR) switches with semiconductors, silently and without wear; a <b>thermal overload</b> relay trips a motor that draws too much current for too long; a <b>time-delay</b> relay switches after a set time; a <b>reed</b> switch closes when a magnet comes near; a <b>latching</b> relay keeps its position without power; a <b>safety relay</b> uses doubled, self-checking contacts for guards and emergency stops. Relays also come as miniature board relays, plug-in relays on sockets, automotive relays, heavy industrial relays and phase-monitoring relays that protect three-phase motors. A <b>diode</b> across the coil gives the coil current a path at switch-off, so the coil cannot make a damaging voltage spike.',
    'I = V ÷ R      P = VI      load current I = P ÷ V      contact rating > load current',
    'Change mA into A (÷ 1000) before multiplying. For a contact rating, work out the load current first, then pick the smallest rating above it.',
    'Listen to a car\'s indicator or a washing machine as it starts: the clicks are relays pulling in. With an adult, look at the side of a plug-in relay: it is printed with its coil voltage and its contact rating, such as 10 A 250 V AC.',
    [ pic('Coil current', 'A relay coil is rated <b>12 V</b> and has a resistance of <b>240 Ω</b>. Set the current through the coil in mA.', 50, [0, 150, 1, 'coil current (mA)'],
        'I = V ÷ R = 12 ÷ 240 = 0.05 A, and 0.05 × 1000 = 50 mA. This small current is enough to pull the armature in and switch a much larger load.', r1),
      chp('Contact rating', 'A relay will switch a <b>2 kW</b> heater on the <b>230 V</b> mains. Its contacts must be rated above the load current. Which is the smallest relay that is safe?',
        ['5 A contacts', '8 A contacts', '10 A contacts', '16 A contacts'], 3,
        'Load current I = P ÷ V = 2000 ÷ 230 ≈ 8.7 A. Contacts rated 5 A or 8 A are below 8.7 A and would overheat; 10 A is the smallest rating above it (16 A also works but is bigger than needed).', r2),
      chp('Pick the relay: heat', 'Pick a relay type for each job. <b>Job 1</b>: switch a heater on and off silently, many times a minute. <b>Job 2</b>: switch off a motor that keeps drawing too much current and is overheating.',
        ['SSR; thermal overload', 'Reed; time delay', 'Thermal overload; SSR', 'Latching; reed'], 1,
        'Job 1: a solid-state relay switches with a semiconductor, with no moving contacts, so it is silent, fast and does not wear out. Job 2: a thermal overload relay is heated by the motor current and trips when the current stays too high for too long.', r3),
      chp('Pick the relay: time and magnets', 'Pick a relay type for each job. <b>Job 1</b>: a stairwell light that switches itself off <b>2 minutes</b> after the button is pressed. <b>Job 2</b>: an alarm that senses when a door with a small magnet on its edge is opened.',
        ['Latching; SSR', 'Time delay; reed', 'Reed; time delay', 'Safety; latching'], 2,
        'Job 1: a time-delay relay holds the light on for a set time (here 2 minutes) and then switches off by itself. Job 2: a reed switch in the frame closes when the door\'s magnet is near; opening the door takes the magnet away and the reed opens.', r4),
      pic('Reed relay power', 'A small <b>reed relay</b> has a coil wound round a sealed glass tube. The coil is rated <b>5 V</b> and draws <b>10 mA</b>. Set the power the coil uses, in mW.', 50, [0, 200, 5, 'coil power (mW)'],
        '10 mA = 0.01 A, so P = VI = 5 × 0.01 = 0.05 W, and 0.05 × 1000 = 50 mW. The coil\'s field magnetises the two iron blades, which attract and touch.', r5),
      chp('Pick the relay: power cuts and guards', 'Pick a relay type for each job. <b>Job 1</b>: a garden valve must stay in its last position through a power cut, using no power to hold it. <b>Job 2</b>: a cutting machine must stop for certain whenever its guard is opened.',
        ['Time delay; latching', 'Safety; latching', 'Reed; SSR', 'Latching; safety'], 4,
        'Job 1: a latching relay is flipped by a short pulse and then stays where it is with no power, so a power cut does not change it. Job 2: a safety relay uses doubled, self-checking contacts, so a single fault cannot leave the machine running with the guard open.', r6),
      chp('Diode across the coil', 'A transistor switches a <b>12 V</b> relay coil on and off. A diode is connected across the coil, pointing towards <b>+12 V</b> so that it does not conduct while the coil is on. What is it for?',
        ['Turns AC into DC for the coil', 'Gives the coil current a path at switch-off', 'Makes the armature pull in faster', 'Limits the coil current while it is on'], 2,
        'A coil\'s magnetic field stores energy. When the transistor switches off, the coil tries to keep its current going and can make a spike of hundreds of volts that would destroy the transistor. The diode lets that current circulate through the coil and die away safely.', r7),
      chp('NO or NC?', 'A relay has <b>COM</b>, <b>NO</b> and <b>NC</b> terminals. A pump must <b>run while the coil is off</b> and stop when the coil is energised. Which two terminals should the pump be wired through?',
        ['COM and NC', 'COM and NO', 'NO and NC', 'The two coil pins'], 1,
        'NC (normally closed) touches COM while the coil is off, so the pump runs. Energising the coil pulls the armature, which moves COM away from NC to NO, breaking the pump\'s circuit and stopping it.', r8) ]);
})();

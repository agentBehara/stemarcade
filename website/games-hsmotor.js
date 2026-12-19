/* ================= HIGH SCHOOL · Physics · DC and AC motors (syllabus topic H62) =================
   Left: a DC motor cutaway (coil between magnets, split-ring commutator, two carbon brushes, current arrows
   that flip in the coil every half turn). Right: a three-phase induction motor seen end-on (stator coils U, V, W
   lighting in turn, a rotating field, a squirrel-cage rotor turning a little slower than the field).
   Six rounds: the commutator's job, F = BIL on one coil side, synchronous speed n = 120f/P, slip,
   three-phase input current, and line voltage in a star connection. Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 10–12 · Magnetic Effects of Current · Electric Motors';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, COPPER = '#c8742c', NRED = '#d9473f', SBLU = '#3a64c8', CARBON = '#3a3a48';
  const PH = ['#d9473f', '#e0b020', '#3a64c8'], PN = ['U', 'V', 'W'];
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const disc = (ctx, x, y, R, fill, stroke, lw = 2) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const caption = (ctx, s, x, y, align) => txt(ctx, T(s), x, y, SOFT, 14, align);
  // the DC coil turns at a steady, watchable 0.4 turns per second on screen
  const angle = () => now() * TAU * 0.4;

  /* ---- the DC motor, drawn in its own frame with the same oblique 3-D view as the Generator Lab ---- */
  // x: across the poles (N left, S right), y: up, z: along the axle (negative z comes towards the viewer, down-left)
  const P = (x, y, z) => [x + z * 0.5, -y - z * 0.3];
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x0, x1, y0, y1, z0, z1, front, top, side) => {
    poly(ctx, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], top, '#00000033', 1);
    poly(ctx, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], side, '#00000033', 1);
    poly(ctx, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], front, '#00000033', 1); };
  const L3 = (ctx, a, b, col, lw = 2, dash) => { const p = P(...a), q = P(...b); if (dash) ctx.setLineDash(dash); line(ctx, p[0], p[1], q[0], q[1], col, lw); ctx.setLineDash([]); };
  const A3 = (ctx, a, b, col, lw = 3) => { const p = P(...a), q = P(...b); arrow(ctx, p[0], p[1], q[0], q[1], col, lw); };
  // th: angle of the coil (side A at the top when th = 0, turning anticlockwise as seen from the front)
  // o.hi: highlight the commutator; o.F: length (px) of the force arrows on the two long sides
  const dcm = (ctx, ox, oy, s, th, o = {}) => {
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    poly(ctx, [[-175, -82, -175], [175, -82, -175], [175, -82, 95], [-175, -82, 95]], '#e8d6b0', '#b89a64', 2);
    poly(ctx, [[-175, -82, -175], [175, -82, -175], [175, -94, -175], [-175, -94, -175]], '#c9b086', '#b89a64', 1);
    box(ctx, -160, -100, -82, 72, -70, 70, NRED, '#e98078', '#b5372f'); box(ctx, 100, 160, -82, 72, -70, 70, SBLU, '#7f9ee6', '#2c4f9e');
    const nf = P(-130, 0, -70), sf = P(130, 0, -70); txt(ctx, 'N', nf[0], nf[1] + 8, '#fff', 26, 'center'); txt(ctx, 'S', sf[0], sf[1] + 8, '#fff', 26, 'center');
    [-45, 0, 45].forEach(y => [-40, 30].forEach(z => L3(ctx, [-100, y, z], [100, y, z], '#8a8fb5', 1.5, [6, 6])));
    const px = -Math.sin(th), py = Math.cos(th), w = 62, z0 = -55, z1 = 55;
    const A = [px * w, py * w], B = [-px * w, -py * w];
    poly(ctx, [[A[0], A[1], z0], [A[0], A[1], z1], [B[0], B[1], z1], [B[0], B[1], z0]], 'rgba(200,116,44,.18)', COPPER, 5);
    // current in each long side: the side on the left (N side) always carries it towards the viewer, so it flips in the coil every half turn
    const sn = Math.sin(th);
    if (Math.abs(sn) > 0.1) [[A, sn > 0], [B, sn < 0]].forEach(([S, left]) => { const zf = left ? 28 : -28; A3(ctx, [S[0], S[1], -zf], [S[0], S[1], zf], ORG, 3.5); });
    if (o.F != null) [[A, A[0] < 0], [B, B[0] < 0]].forEach(([S, left]) => { if (Math.abs(S[0]) < 6) return; const c = P(S[0], S[1], 0); arrow(ctx, c[0], c[1], c[0], c[1] + (left ? 1 : -1) * Math.max(o.F, 0), GRN, 4.5); });
    // axle and split-ring commutator in front; carbon brushes press on it from left and right
    L3(ctx, [0, 0, 80], [0, 0, -150], '#6b6f80', 6);
    const c = P(0, 0, -118);
    [0, 1].forEach(k => { ctx.fillStyle = k ? '#e9c86a' : '#b8902c'; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], 22, -th + k * Math.PI + 0.12, -th + (k + 1) * Math.PI - 0.12); ctx.closePath(); ctx.fill(); });
    disc(ctx, c[0], c[1], 7, '#6b6f80');
    L3(ctx, [A[0], A[1], z0], [0, 0, -118], COPPER, 2); L3(ctx, [B[0], B[1], z0], [0, 0, -118], COPPER, 2);
    const bp = [[c[0] - 30, c[1]], [c[0] + 30, c[1]]];
    bp.forEach(([x, y]) => { ctx.fillStyle = CARBON; U.rr(ctx, x - 9, y - 7, 18, 14, 3); ctx.fill(); });
    if (o.hi) { ctx.strokeStyle = VIO; ctx.lineWidth = 4; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.arc(c[0], c[1], 34, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      arrow(ctx, c[0] - 95, c[1] + 70, c[0] - 30, c[1] + 26, VIO, 4); txt(ctx, '?', c[0] - 112, c[1] + 92, VIO, 34, 'center'); }
    // battery below: long plate (+) left, wires up to the brushes
    const yb = 175, bx = c[0];
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(bp[0][0], bp[0][1] + 7); ctx.lineTo(bp[0][0] - 40, yb); ctx.lineTo(bx - 8, yb);
    ctx.moveTo(bx + 8, yb); ctx.lineTo(bp[1][0] + 40, yb); ctx.lineTo(bp[1][0], bp[1][1] + 7); ctx.stroke();
    line(ctx, bx - 8, yb - 22, bx - 8, yb + 22, INK, 3); line(ctx, bx + 8, yb - 12, bx + 8, yb + 12, INK, 6);
    txt(ctx, '+', bx - 22, yb - 20, INK, 20, 'center'); txt(ctx, '−', bx + 24, yb - 16, INK, 22, 'center');
    ctx.restore(); };

  /* ---- the same DC coil seen along the axle (from the front) ---- */
  const dcEnd = (ctx, x, y, R, th, F) => {
    ctx.fillStyle = NRED; U.rr(ctx, x - R - 46, y - R, 30, 2 * R, 4); ctx.fill(); ctx.fillStyle = SBLU; U.rr(ctx, x + R + 16, y - R, 30, 2 * R, 4); ctx.fill();
    txt(ctx, 'N', x - R - 31, y + 7, '#fff', 18, 'center'); txt(ctx, 'S', x + R + 31, y + 7, '#fff', 18, 'center');
    [-0.6, 0, 0.6].forEach(k => line(ctx, x - R - 14, y + k * R, x + R + 14, y + k * R, '#b0b4cc', 1.5));
    ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    const px = -Math.sin(th), py = Math.cos(th), ax = x + px * R, ay = y - py * R, bx = x - px * R, by = y + py * R;
    line(ctx, ax, ay, bx, by, COPPER, 5); dot(ctx, x, y, INK, 4);
    const mark = (cx, cy, out) => { disc(ctx, cx, cy, 9, '#fff', INK); if (out) dot(ctx, cx, cy, INK, 3); else { line(ctx, cx - 5, cy - 5, cx + 5, cy + 5, INK, 2); line(ctx, cx + 5, cy - 5, cx - 5, cy + 5, INK, 2); } };
    const sn = Math.sin(th);
    if (F != null) [[ax, ay], [bx, by]].forEach(([cx, cy]) => { if (Math.abs(cx - x) < 4) return; const d = cx < x ? 1 : -1; arrow(ctx, cx, cy + d * 10, cx, cy + d * (10 + Math.max(F, 0)), GRN, 4); });
    if (Math.abs(sn) > 0.1) { mark(ax, ay, sn > 0); mark(bx, by, sn < 0); } else { dot(ctx, ax, ay, COPPER, 7); dot(ctx, bx, by, COPPER, 7); } };

  /* ---- a three-phase induction motor seen end-on ----
     poles: 2 or 4; phi: electrical angle of the supply; rot: rotor angle. 3 × poles coils; coil j sits at
     electrical angle 60°·j and belongs to U+, W−, V+, U−, W+, V− in turn, so the field turns once per cycle ÷ (poles/2). */
  const acm = (ctx, x, y, R, poles, phi, rot) => {
    const pp = poles / 2, n = 3 * poles, cur = p => Math.cos(phi - p * TAU / 3);
    const seq = [[0, 1], [2, -1], [1, 1], [0, -1], [2, 1], [1, -1]];
    disc(ctx, x, y, R + 12, '#c9ccd8', '#8f93a8', 3); disc(ctx, x, y, R, '#e4e6ee', '#a4a8bc', 2);
    for (let j = 0; j < n; j++) { const a = j * TAU / n, [p] = seq[j % 6], g = Math.max(0, cur(p));
      ctx.save(); ctx.translate(x + Math.cos(a) * R * 0.8, y - Math.sin(a) * R * 0.8); ctx.rotate(-a);
      const w = R * 0.26, h = Math.min(R * 0.9 * TAU / n, R * 0.5);
      ctx.fillStyle = '#f6f2e6'; U.rr(ctx, -w / 2, -h / 2, w, h, 5); ctx.fill();
      ctx.globalAlpha = 0.2 + 0.8 * g; ctx.fillStyle = PH[p]; U.rr(ctx, -w / 2, -h / 2, w, h, 5); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = PH[p]; ctx.lineWidth = 2; U.rr(ctx, -w / 2, -h / 2, w, h, 5); ctx.stroke(); ctx.restore();
      txt(ctx, PN[p], x + Math.cos(a) * R * 0.8, y - Math.sin(a) * R * 0.8 + 5, g > 0.55 ? '#fff' : INK, Math.max(11, R * 0.11), 'center'); }
    // squirrel-cage rotor: bars shorted by end rings, no windings
    const rr = R * 0.58; disc(ctx, x, y, rr, '#b9bccb', '#7d8196', 3); disc(ctx, x, y, rr * 0.82, '#cfd2de', '#8f93a8', 1.5);
    for (let k = 0; k < 18; k++) { const a = rot + k * TAU / 18; disc(ctx, x + Math.cos(a) * rr * 0.9, y - Math.sin(a) * rr * 0.9, Math.max(3, R * 0.035), k ? '#b07a3a' : ORG); }
    line(ctx, x, y, x + Math.cos(rot) * rr * 0.9, y - Math.sin(rot) * rr * 0.9, ORG, 2.5); disc(ctx, x, y, rr * 0.2, '#6b6f80');
    // rotating field: one arrow towards each N pole of the stator field
    for (let k = 0; k < pp; k++) { const a = phi / pp + k * TAU / pp;
      arrow(ctx, x - Math.cos(a) * R * 0.12, y + Math.sin(a) * R * 0.12, x + Math.cos(a) * R * 0.62, y - Math.sin(a) * R * 0.62, VIO, Math.max(3, R * 0.035)); } };
  const phiNow = () => now() * TAU * 0.25; // the supply, slowed down a lot for the screen

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the DC motor with its commutator ringed; the end view below shows the current marks flipping
  const r1 = ctx => { const th = angle(); dcm(ctx, 255, 150, 0.6, th, { hi:true });
    caption(ctx, 'looking along the axle', 250, 380, 'center'); dcEnd(ctx, 250, 450, 48, th); };

  // R2: force on one side of the coil; green arrows follow the slider (0.1 N = 30 px)
  const r2 = (ctx, v) => { const th = angle(), F = Math.min(v * 300, 110); dcm(ctx, 250, 165, 0.68, th, { F:F * 0.9 });
    ['B = 0.5 T', 'I = 4 A', 'L = 0.1 m'].forEach((s, i) => txt(ctx, s, 520, 240 + i * 30, VIO, 20));
    caption(ctx, 'looking along the axle', 780, 250, 'center'); dcEnd(ctx, 780, 380, 70, th, F); };

  // R3: a 4-pole induction motor on 50 Hz, with a speed dial that follows the slider
  const dial = (ctx, x, y, R, v, max, lab) => { ctx.strokeStyle = '#a4a8bc'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 0); ctx.stroke();
    for (let i = 0; i <= 6; i++) { const a = Math.PI + i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); line(ctx, x + c * R, y + s * R, x + c * (R - 12), y + s * (R - 12), SOFT, 2);
      txt(ctx, String(max * i / 6), x + c * (R + 18), y + s * (R + 18) + 5, SOFT, 12, 'center'); }
    const a = Math.PI + Math.PI * Math.min(Math.max(v / max, 0), 1); line(ctx, x, y, x + Math.cos(a) * (R - 16), y + Math.sin(a) * (R - 16), RED, 3); dot(ctx, x, y, INK, 5);
    caption(ctx, lab, x, y + 26, 'center'); };
  const r3 = (ctx, v) => { const phi = phiNow(); acm(ctx, 260, 310, 170, 4, phi, phi / 2 * 0.9);
    ['f = 50 Hz', 'P = 4 ' + T('poles')].forEach((s, i) => txt(ctx, s, 520, 240 + i * 32, VIO, 22));
    dial(ctx, 790, 430, 110, v, 3000, 'field speed (rpm)'); };

  // R4: field at 1500 rpm, rotor at 1440 rpm; the rotor on screen lags the field by the slip set on the slider
  const r4 = (ctx, v) => { const phi = phiNow(), fa = phi / 2; acm(ctx, 260, 310, 170, 4, phi, fa * (1 - Math.min(Math.max(v, 0), 100) / 100));
    txt(ctx, T('field') + ': 1500 rpm', 520, 240, VIO, 22); txt(ctx, T('rotor') + ': 1440 rpm', 520, 276, ORG, 22);
    caption(ctx, 'animation slowed down', 520, 306);
    // legend
    arrow(ctx, 530, 380, 590, 380, VIO, 4); caption(ctx, 'rotating field', 604, 386); line(ctx, 530, 420, 590, 420, ORG, 3); dot(ctx, 590, 420, ORG, 6); caption(ctx, 'rotor bar', 604, 426); };

  // R5: three line wires feed the motor; a clamp meter on one line reads the slider value; the rating plate lists the data
  const r5 = (ctx, v) => { const phi = phiNow(), x = 250, y = 330;
    [0, 1, 2].forEach(p => { const yy = y - 60 + p * 60; line(ctx, 10, yy, x - 120, yy, PH[p], 5);
      const sp = Math.max(v, 0) * 4; for (let k = 0; k < 4; k++) { const xx = 14 + ((now() * sp + k * 32 + p * 9) % 116); dot(ctx, xx, yy, '#ffffffcc', 3); } });
    acm(ctx, x, y, 110, 4, phi, phi / 2 * 0.96);
    // clamp meter on line U
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(70, y - 60, 20, 0, 7); ctx.stroke();
    ctx.fillStyle = '#ffd166'; U.rr(ctx, 40, y - 180, 60, 100, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#e9f5e9'; U.rr(ctx, 46, y - 170, 48, 28, 4); ctx.fill(); txt(ctx, fmt(v), 70, y - 150, INK, 14, 'center'); txt(ctx, 'A', 70, y - 100, INK, 18, 'center');
    // rating plate (no brand)
    ctx.fillStyle = '#f4f4f8'; U.rr(ctx, 410, 300, 270, 200, 12); ctx.fill(); ctx.strokeStyle = '#8f93a8'; ctx.lineWidth = 2; ctx.stroke();
    caption(ctx, '3-phase induction motor', 545, 328, 'center');
    [T('output') + ': 10 HP = 7.46 kW', T('efficiency') + ': 0.85', T('line voltage') + ': 460 V', T('power factor') + ': 0.8'].forEach((s, i) => txt(ctx, s, 426, 364 + i * 34, INK, 17)); };

  // R6: a star connection: 230 V across each winding, a voltmeter between two lines
  const r6 = ctx => { const phi = phiNow(), cx = 230, cy = 280, L = 130;
    const ends = [90, 210, 330].map((d, p) => { const a = d * Math.PI / 180; return [cx + Math.cos(a) * L, cy - Math.sin(a) * L, p]; });
    ends.forEach(([ex, ey, p]) => { const g = Math.max(0, Math.cos(phi - p * TAU / 3));
      // the winding as a zigzag coil from the star point to its terminal
      const n = 8; ctx.strokeStyle = PH[p]; ctx.lineWidth = 3 + 3 * g; ctx.beginPath();
      for (let i = 0; i <= n; i++) { const t = 0.2 + 0.6 * i / n, bx = cx + (ex - cx) * t, by = cy + (ey - cy) * t, nx = -(ey - cy) / L, ny = (ex - cx) / L, o = i % 2 ? 9 : -9; i ? ctx.lineTo(bx + nx * o, by + ny * o) : ctx.moveTo(cx + (ex - cx) * 0.2, cy + (ey - cy) * 0.2); }
      ctx.stroke(); line(ctx, cx, cy, cx + (ex - cx) * 0.2, cy + (ey - cy) * 0.2, PH[p], 3); line(ctx, cx + (ex - cx) * 0.8, cy + (ey - cy) * 0.8, ex, ey, PH[p], 3);
      dot(ctx, ex, ey, INK, 7); txt(ctx, PN[p], ex + (ex - cx) * 0.18, ey + (ey - cy) * 0.18 + 6, PH[p], 20, 'center');
      txt(ctx, '230 V', cx + (ex - cx) * 0.5 + (p === 0 ? 18 : p === 1 ? -6 : 6), cy + (ey - cy) * 0.5 + (p === 0 ? 5 : -12), INK, 15, p === 1 ? 'right' : 'left'); });
    dot(ctx, cx, cy, INK, 7); caption(ctx, 'star point', cx, cy + 52, 'center');
    // voltmeter between lines V and W
    const [vx, vy] = ends[1], [wx, wy] = ends[2], my = 440;
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, my); ctx.lineTo(cx - 28, my); ctx.moveTo(cx + 28, my); ctx.lineTo(wx, my); ctx.lineTo(wx, wy); ctx.stroke(); ctx.setLineDash([]);
    disc(ctx, cx, my, 26, '#fff', INK); txt(ctx, 'V', cx, my + 8, INK, 22, 'center'); txt(ctx, '?', cx + 44, my - 18, VIO, 30, 'center');
    caption(ctx, 'line voltage', cx, my + 50, 'center'); };

  /* ================= H62 · DC and AC motors ================= */
  G('elec')('H62', 'hsmotor', '⚙️', 'Motor Workshop', 'DC and AC Motors: F = BIL, n = 120f/P',
    'A current-carrying wire in a magnetic field feels a force <b>F = BIL</b> (Fleming\'s left-hand rule gives its direction). In a <b>DC motor</b> the two long sides of the coil are pushed opposite ways, so the coil turns; a <b>split-ring commutator</b> with two carbon brushes <b>reverses the current in the coil every half turn</b>, so the turning effect keeps the same direction. In an <b>AC induction motor</b> three-phase currents in the stator coils (U, V, W) make a <b>rotating magnetic field</b> at the <b>synchronous speed n = 120f/P</b> rpm. The field induces currents in the bars of a <b>squirrel-cage rotor</b>, which is dragged round a little slower: the <b>slip s = (n_s − n_r)/n_s</b> is usually a few per cent. A three-phase motor draws <b>P_in = √3 V_L I_L × pf</b>, and in a <b>star (Y)</b> connection the line voltage is <b>√3 × the phase voltage</b>.',
    'F = BIL      n_s = 120 f / P (rpm)      s = (n_s − n_r) / n_s      P_in = P_out / η      P_in = √3 V_L I_L × pf      star: V_L = √3 V_ph',
    'For force, multiply B, I and L (in tesla, amperes and metres). For synchronous speed, use 120 × frequency ÷ number of poles. Slip is the speed the rotor falls behind, as a fraction of the field speed. For the current, first find the input power, then divide by √3 × V × pf.',
    'Look at a ceiling fan or a table fan nameplate: it lists the voltage, frequency, power and rpm. A fan rated at 50 Hz with a speed just under a round number like 1500 or 1000 rpm is an induction motor with some slip.',
    [ chp('The split ring', 'This DC motor\'s coil turns between the magnets. What is the job of the <b>ringed part</b> that the two carbon brushes slide on?', ['Carries current to the stator', 'Reverses the coil current each half turn', 'Cools the coil as it spins', 'Stores charge to start the motor'], 2,
        'The split-ring commutator swaps the coil\'s connections to the brushes every half turn, so the current in the coil reverses just as the sides change places. The force on the side near each pole then always points the same way, and the coil keeps turning one way.', r1),
      pic('Push on a wire', 'One long side of the coil is <b>0.1 m</b> long and carries <b>4 A</b> across a field of <b>0.5 T</b>. Set the force on it, <b>F = BIL</b>.', 0.2, [0, 0.6, 0.01, 'force (N)'],
        'F = BIL = 0.5 × 4 × 0.1 = 0.2 N. The other side carries the current the opposite way, so it is pushed the opposite way: the pair of forces turns the coil.', r2),
      pic('Field speed', 'An induction motor has <b>4</b> poles and runs on a <b>50 Hz</b> supply. Set the speed of its rotating magnetic field, <b>n = 120f/P</b>.', 1500, [0, 3000, 50, 'synchronous speed (rpm)'],
        'n = 120 × 50 ÷ 4 = 1500 rpm. The field turns once per cycle for each pair of poles: 50 cycles per second ÷ 2 pole pairs = 25 turns per second = 1500 rpm.', r3),
      pic('Slip', 'The field turns at <b>1500</b> rpm, but the squirrel-cage rotor turns at <b>1440</b> rpm. Set the <b>slip</b> as a percentage of the field speed.', 4, [0, 20, 0.5, 'slip (%)'],
        'Slip = (1500 − 1440) ÷ 1500 = 60 ÷ 1500 = 0.04 = 4 %. The rotor must lag the field: if it kept up, its bars would cut no field lines, no current would be induced and there would be no force.', r4),
      pic('Line current', 'A <b>3-phase</b> motor gives <b>7.46 kW</b> (10 HP) of output at an efficiency of <b>0.85</b>, on <b>460 V</b> lines with a power factor of <b>0.8</b>. Set the line current to the nearest <b>0.1 A</b>.', 13.8, [0, 30, 0.1, 'line current (A)'],
        'Input power = 7.46 kW ÷ 0.85 ≈ 8.78 kW. Then I = 8780 ÷ (√3 × 460 × 0.8) = 8780 ÷ 637 ≈ 13.8 A in each line.', r5),
      chp('Star connection', 'The three windings are joined in a <b>star (Y)</b>. Each winding has <b>230 V</b> across it. What voltage does the meter read <b>between two lines</b>?', ['230 V', '690 V', '400 V', '133 V'], 3,
        'Between two lines there are two windings whose voltages are 120° out of step, so they add to √3 × 230 ≈ 400 V, not 2 × 230. That is why 400 V three-phase mains gives 230 V per phase.', r6) ]);
})();

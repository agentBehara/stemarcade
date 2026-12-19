/* ================= HIGH SCHOOL · Real world · Car electrics: starting and charging (syllabus topic H90) =================
   An original schematic of a car's starting and charging systems: crankshaft and alternator pulleys turning at their true
   speed ratio with the belt moving at the rim speed, an alternator end view (rotor poles spinning inside the stator) with
   the three stator phases on a scope, a rectified and regulated output, and the starting circuit (battery, main fuse,
   ignition switch, starter relay 30/85/86/87, solenoid, starter motor whose pinion meshes with the flywheel ring gear)
   with current dots flowing from + to the motor.
   Eight rounds: alternator speed from the pulley ratio, why the diodes, why the regulator holds about 14 V, starter current
   I = P ÷ V, why a relay (terminals 85/86 and 30/87), fuse rating for a headlamp circuit, ideal charging time t = Q ÷ I,
   and the order of events when the key turns. Motion is driven by the given data only; the student's value moves a dial,
   a clock or the dot speed (I ∝ dot speed) and nothing marks the right value. Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · Car Electrics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', STEEL = '#c9cfdc', CU = '#c8742c', AMP = '#f0a020', WIRE = '#3f4456', RED2 = '#d9473f';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // current dots moving along a polyline from its first point to its last (conventional current, + towards the load)
  const flow = (ctx, pts, speed, col = AMP, gap = 26, R = 3.6) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    const off = ((now() * speed) % gap + gap) % gap;
    for (let s = off; s < L; s += gap) { let d = s, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const k = seg[i] ? d / seg[i] : 0;
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, col, R); } };
  // a part label with a leader line; wraps onto two lines if long
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => {
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const tw = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore();
    const x0 = side === 'r' ? lx : lx - tw, x1 = x0 + tw, ax = px < x0 ? x0 - 4 : px > x1 ? x1 + 4 : (x0 + x1) / 2, ay = px >= x0 - 4 && px <= x1 + 4 ? (py < ly ? ly - 16 : ly + 16 * rows.length - 10) : ly - 5;
    line(ctx, px, py, ax, ay, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));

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

  // a round dial: value v on a scale lo…hi (the student's value), with tick labels
  const dial = (ctx, x, y, R, lo, hi, ticks, v, unit) => { circ(ctx, x, y, R, '#fff', DARK, 3); const A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, ang = u => A0 + (A1 - A0) * (u - lo) / (hi - lo);
    ticks.forEach(u => { const a = ang(u); line(ctx, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); txt(ctx, String(u), x + (R - 26) * Math.cos(a), y + (R - 26) * Math.sin(a) + 5, SOFT, 13, 'center'); });
    const a = ang(Math.max(lo, Math.min(hi, v))); line(ctx, x, y, x + (R - 40) * Math.cos(a), y + (R - 40) * Math.sin(a), RED, 3.5); dot(ctx, x, y, DARK, 5); txt(ctx, unit, x, y + R * 0.55, SOFT, 14, 'center'); };

  /* ---- pulleys and belt (R1) ---- */
  const pulley = (ctx, x, y, R, ang, col, spokes) => { circ(ctx, x, y, R, col, DARK, 3); circ(ctx, x, y, R - 7, null, '#8a8fa8', 2);
    for (let k = 0; k < spokes; k++) { const a = ang + k * TAU / spokes; line(ctx, x + 8 * Math.cos(a), y + 8 * Math.sin(a), x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a), DARK, 3); } circ(ctx, x, y, 8, DARK); };
  const belt = (ctx, c1, r1, c2, r2, v) => { const dx = c2[0] - c1[0], dy = c2[1] - c1[1], d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos((r1 - r2) / d);
    const P = (c, r, th) => [c[0] + r * Math.cos(th), c[1] + r * Math.sin(th)];
    const path = () => { ctx.beginPath(); ctx.arc(c1[0], c1[1], r1 + 4, a + b, a - b + TAU); const q = P(c2, r2 + 4, a - b); ctx.lineTo(q[0], q[1]); ctx.arc(c2[0], c2[1], r2 + 4, a - b, a + b); ctx.closePath(); };
    ctx.strokeStyle = WIRE; ctx.lineWidth = 8; path(); ctx.stroke();
    ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 12]); ctx.lineDashOffset = -now() * v; path(); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  // the alternator seen from the front: body, cooling fan and its small pulley
  const altFront = (ctx, x, y, ang) => { circ(ctx, x, y, 64, '#dfe3ec', DARK, 3); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, x + 50 * Math.cos(a), y + 50 * Math.sin(a), x + 61 * Math.cos(a), y + 61 * Math.sin(a), '#9aa1b2', 3); }
    for (let k = 0; k < 8; k++) { const a = ang + k * TAU / 8; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#a7adbd'; ctx.beginPath(); ctx.moveTo(40, -5); ctx.lineTo(54, -9); ctx.lineTo(54, 5); ctx.lineTo(40, 5); ctx.closePath(); ctx.fill(); ctx.restore(); } };

  const r1 = (ctx, v) => { const t = now(), c1 = [200, 340], R1 = 105, c2 = [440, 196], R2 = 42, w1 = 0.9, w2 = w1 * R1 / R2;
    // engine block outline behind the crank pulley
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 60, 250, 280, 250, 18); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    altFront(ctx, c2[0], c2[1], t * w2); belt(ctx, c1, R1, c2, R2, w1 * R1);
    pulley(ctx, c1[0], c1[1], R1, t * w1, '#e3e6ee', 5); pulley(ctx, c2[0], c2[1], R2, t * w2, '#e3e6ee', 4);
    tag(ctx, 'crankshaft pulley', c1[0] + 60, c1[1] + 80, 320, 470, 'r', 130); tag(ctx, 'alternator', c2[0] + 48, c2[1] + 40, 520, 290, 'r'); { const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]), a = Math.atan2(c2[1] - c1[1], c2[0] - c1[0]), b = Math.acos((R1 - R2) / d), th = a - b, k = 0.5;
      tag(ctx, 'belt', c1[0] + (R1 + 4) * Math.cos(th) + (c2[0] - c1[0] + (R2 - R1) * Math.cos(th)) * k, c1[1] + (R1 + 4) * Math.sin(th) + (c2[1] - c1[1] + (R2 - R1) * Math.sin(th)) * k, 230, 170, 'r'); };
    data(ctx, ['d₁ = 150 mm', 'd₂ = 60 mm', 'N₁ = 800 rpm'], 520, 360);
    dial(ctx, 810, 360, 82, 0, 4000, [0, 1000, 2000, 3000, 4000], v, 'rpm'); txt(ctx, 'N₂', 810, 470, INK, 18, 'center'); };

  /* ---- alternator end view: stator ring with 3-phase windings, rotor with 6 poles turning ---- */
  const PH = ['#d9473f', '#3a9a5a', '#3a64c8'], W_ROT = 0.7;
  const altEnd = (ctx, x, y, R) => { const th = now() * W_ROT;
    circ(ctx, x, y, R, '#e6e9f0', DARK, 4); circ(ctx, x, y, R * 0.72, '#fff', '#9aa1b2', 2);
    for (let k = 0; k < 9; k++) { const a = k * TAU / 9 - Math.PI / 2; ctx.save(); ctx.translate(x + R * 0.84 * Math.cos(a), y + R * 0.84 * Math.sin(a)); ctx.rotate(a); ctx.fillStyle = PH[k % 3]; U.rr(ctx, -9, -9, 18, 18, 4); ctx.fill(); ctx.restore(); }
    for (let k = 0; k < 6; k++) { const a0 = th + k * TAU / 6; ctx.fillStyle = k % 2 ? '#7f9ee6' : '#e98078'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R * 0.62, a0 + 0.06, a0 + TAU / 6 - 0.06); ctx.closePath(); ctx.fill();
      const am = a0 + TAU / 12; txt(ctx, k % 2 ? 'S' : 'N', x + R * 0.42 * Math.cos(am), y + R * 0.42 * Math.sin(am) + 6, '#fff', 16, 'center'); }
    circ(ctx, x, y, R * 0.16, CU, DARK, 2); };
  // a scope screen: f(x) in −1…1 drawn across its width
  const scope = (ctx, x, y, w, h, fns) => { ctx.fillStyle = '#1f2433'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); const cy = y + h / 2;
    ctx.strokeStyle = '#3a4156'; ctx.lineWidth = 1; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + k * w / 4, y + 6); ctx.lineTo(x + k * w / 4, y + h - 6); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x + 6, cy); ctx.lineTo(x + w - 6, cy); ctx.stroke();
    fns.forEach(([f, col]) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80, py = cy - f(u) * (h / 2 - 8); i ? ctx.lineTo(x + 6 + u * (w - 12), py) : ctx.moveTo(x + 6, py); } ctx.stroke(); }); };
  // phase k voltage at screen fraction u: 3 pole pairs, scrolling with the rotor angle
  const phase = k => u => Math.sin(3 * now() * W_ROT - u * 4 * Math.PI - k * TAU / 3);
  const diodeSym = (ctx, x, y, s = 1) => { ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(x - 7 * s, y + 6 * s); ctx.lineTo(x + 7 * s, y + 6 * s); ctx.lineTo(x, y - 6 * s); ctx.closePath(); ctx.fill(); line(ctx, x - 8 * s, y - 7 * s, x + 8 * s, y - 7 * s, INK, 2.5); };
  const bridge = (ctx, x, y) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, 150, 74, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 3; k++) { diodeSym(ctx, x + 35 + k * 40, y + 22); diodeSym(ctx, x + 35 + k * 40, y + 54); } };
  const battery = (ctx, x, y, w, h, fill = 0.7) => { ctx.fillStyle = '#4a5064'; U.rr(ctx, x, y, w, h, 8); ctx.fill(); ctx.fillStyle = '#6b7184'; U.rr(ctx, x + 8, y + 8, w - 16, 14, 4); ctx.fill();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, x + 10, y + 30, w - 20, h - 40, 4); ctx.fill(); ctx.fillStyle = '#7dc27a'; const fh = (h - 44) * fill; ctx.fillRect(x + 12, y + h - 12 - fh, w - 24, fh);
    ctx.fillStyle = RED2; ctx.fillRect(x + 12, y - 8, 18, 9); ctx.fillStyle = '#222'; ctx.fillRect(x + w - 30, y - 8, 18, 9);
    txt(ctx, '+', x + 21, y - 12, RED2, 18, 'center'); txt(ctx, '−', x + w - 21, y - 12, INK, 18, 'center'); };

  const r2 = ctx => { altEnd(ctx, 130, 280, 100); tag(ctx, 'stator', 130 + 84 * Math.cos(-2.3), 280 + 84 * Math.sin(-2.3), 30, 150, 'r'); tag(ctx, 'rotor', 160, 300, 60, 420, 'r');
    scope(ctx, 260, 160, 230, 100, [0, 1, 2].map(k => [phase(k), PH[k]])); tag(ctx, 'stator', 375, 262, 300, 290, 'r');
    poly(ctx, [[232, 280], [300, 320]], WIRE, 3); bridge(ctx, 300, 320); tag(ctx, 'diodes', 450, 360, 470, 418, 'l');
    poly(ctx, [[375, 394], [375, 430]], WIRE, 3); ctx.fillStyle = '#1f2433'; U.rr(ctx, 300, 430, 150, 72, 10); ctx.fill(); txt(ctx, '?', 375, 478, '#fff', 34, 'center');
  };

  const r3 = ctx => { altEnd(ctx, 110, 220, 78);
    const rect = u => { const v = [0, 1, 2].map(k => phase(k)(u)); return (Math.max(...v) - Math.min(...v)) / 1.73 * 0.9 - 0.1; };
    scope(ctx, 230, 150, 260, 110, [[rect, '#e9c86a']]); ctx.setLineDash([7, 5]); line(ctx, 236, 205 - 0.75 * 47, 484, 205 - 0.75 * 47, '#7dd3a8', 2); ctx.setLineDash([]);
    txt(ctx, '14.4 V', 484, 145, VIO, 16, 'right');
    // regulator box feeding the rotor's field current; battery charging
    ctx.fillStyle = '#fff'; U.rr(ctx, 230, 300, 160, 60, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); tag(ctx, 'voltage regulator', 390, 330, 400, 320, 'r', 100);
    const fieldPath = [[230, 330], [150, 330], [110, 300], [110, 228]]; poly(ctx, fieldPath, CU, 2.5); flow(ctx, fieldPath, 20, AMP, 22, 3);
    for (let k = 0; k < 5; k++) line(ctx, 255 + k * 24, 318, 265 + k * 24, 342, '#9aa1b2', 3);
    const chg = [[310, 360], [310, 410], [210, 410], [210, 440]]; poly(ctx, chg, WIRE, 3.5); flow(ctx, chg, 30);
    battery(ctx, 160, 440, 110, 66, 0.55); tag(ctx, 'battery', 270, 470, 300, 480, 'r'); };

  /* ---- the starting circuit, in a 480 × 400 frame at (ox, oy); o.speed = dot speed in the starter cable ---- */
  const N_R = 60, N_P = 10, RP = 16, RR = RP * N_R / N_P, W_RING = 0.35;
  const gear = (ctx, x, y, R, n, ang, fill) => { circ(ctx, x, y, R - 2, fill, DARK, 2); ctx.fillStyle = fill; ctx.strokeStyle = DARK; ctx.lineWidth = 1.5;
    for (let k = 0; k < n; k++) { const a = ang + k * TAU / n; ctx.save(); ctx.translate(x + R * Math.cos(a), y + R * Math.sin(a)); ctx.rotate(a); ctx.beginPath(); ctx.rect(-3, -TAU * R / n * 0.24, 8, TAU * R / n * 0.48); ctx.fill(); ctx.stroke(); ctx.restore(); } };
  const ground = (ctx, x, y) => { line(ctx, x, y, x, y + 10, WIRE, 2.5); [14, 9, 4].forEach((w, i) => line(ctx, x - w, y + 10 + i * 5, x + w, y + 10 + i * 5, WIRE, 2.5)); };
  const circuit = (ctx, ox, oy, o = {}) => { const t = now(), sp = o.speed == null ? 60 : o.speed; ctx.save(); ctx.translate(ox, oy);
    // flywheel ring gear and the pinion meshed at its top
    const rc = [390, 400], pc = [390, 400 - RR - RP], fr = t * W_RING;
    ctx.save(); ctx.beginPath(); ctx.rect(240, 250, 260, 170); ctx.clip(); gear(ctx, rc[0], rc[1], RR, N_R, fr, '#d8dce6'); circ(ctx, rc[0], rc[1], RR - 22, null, '#b0b6c6', 3); ctx.restore();
    gear(ctx, pc[0], pc[1], RP, N_P, -fr * N_R / N_P + Math.PI / N_P + Math.PI / 2 * 0, '#b8a88c');
    // starter motor above the pinion, armature turning with the pinion, solenoid on top
    line(ctx, pc[0], pc[1], pc[0], 266, DARK, 6);
    ctx.fillStyle = '#9aa1b2'; U.rr(ctx, 340, 180, 100, 88, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    circ(ctx, 390, 224, 30, '#e3e6ee', DARK, 2); for (let k = 0; k < 6; k++) { const a = -fr * N_R / N_P + k * TAU / 6; line(ctx, 390, 224, 390 + 26 * Math.cos(a), 224 + 26 * Math.sin(a), CU, 3); } circ(ctx, 390, 224, 6, DARK);
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 350, 136, 84, 40, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); for (let k = 0; k < 6; k++) line(ctx, 362 + k * 12, 140, 362 + k * 12, 172, CU, 2);
    // battery, main fuse and the thick starter cable
    battery(ctx, 20, 250, 110, 76);
    const main = [[41, 242], [41, 40], [430, 40], [430, 136]]; poly(ctx, main, WIRE, 7); flow(ctx, main, sp, AMP, 28, 4);
    ctx.fillStyle = '#fff'; U.rr(ctx, 78, 30, 46, 20, 5); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); line(ctx, 84, 40, 118, 40, '#d0a030', 3);
    poly(ctx, [[109, 242], [109, 236], [150, 236], [150, 244]], WIRE, 4); ground(ctx, 150, 244); ground(ctx, 440, 268);
    // ignition switch → relay coil (86–85); relay contacts (30–87) → solenoid
    poly(ctx, [[190, 40], [190, 84]], WIRE, 2.5); line(ctx, 190, 84, 204, 108, WIRE, 2.5); dot(ctx, 190, 84, WIRE, 4); dot(ctx, 190, 112, WIRE, 4); poly(ctx, [[190, 112], [190, 150]], WIRE, 2.5);
    poly(ctx, [[240, 40], [240, 150]], WIRE, 2.5);
    ctx.fillStyle = '#fff'; U.rr(ctx, 172, 150, 86, 76, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = CU; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const yy = 162 + k * 6.5; k ? ctx.lineTo(190 + (k % 2 ? 7 : -7), yy) : ctx.moveTo(190, yy); } ctx.stroke();
    line(ctx, 240, 160, 240, 176, WIRE, 2.5); line(ctx, 240, 176, 233, 202, WIRE, 2.5); line(ctx, 240, 204, 240, 216, WIRE, 2.5);
    [['86', 178, 148], ['85', 178, 240], ['30', 246, 148], ['87', 246, 240]].forEach(([s, x, y]) => txt(ctx, s, x, y, SOFT, 12, s[0] === '8' && s !== '87' ? 'right' : 'left'));
    poly(ctx, [[190, 226], [190, 232]], WIRE, 2.5); ground(ctx, 190, 232);
    const sol = [[240, 226], [240, 262], [310, 262], [310, 156], [350, 156]]; poly(ctx, sol, WIRE, 2.5);
    flow(ctx, [[190, 40], [190, 84], [204, 108], [190, 112], [190, 226]], 24, AMP, 20, 2.6); flow(ctx, [[240, 40], [240, 226], [240, 262], [310, 262], [310, 156], [350, 156]], 24, AMP, 20, 2.6);
    ctx.restore(); };

  const r4 = (ctx, v) => { circuit(ctx, 20, 105, { speed:Math.max(0, v) * 0.9 });
    tag(ctx, 'starter motor', 460, 330, 530, 330, 'r', 130); tag(ctx, 'battery', 75, 435, 175, 470, 'r');
    data(ctx, ['P = 1.2 kW', 'V = 12 V'], 540, 240); dial(ctx, 820, 400, 78, 0, 300, [0, 100, 200, 300], v, 'A'); };
  const r5 = ctx => { circuit(ctx, 10, 100);
    tag(ctx, 'ignition switch', 202, 192, 182, 178, 'l', 100); tag(ctx, 'starter relay', 182, 300, 172, 292, 'l', 80); tag(ctx, 'solenoid', 362, 246, 340, 226, 'l'); tag(ctx, 'main fuse', 124, 132, 142, 122, 'r'); };
  const r8 = ctx => { circuit(ctx, 10, 100); tag(ctx, 'pinion', 414, 362, 505, 418, 'l'); tag(ctx, 'ring gear', 330, 470, 290, 490, 'l');
    tag(ctx, 'starter relay', 182, 300, 172, 292, 'l', 80); tag(ctx, 'solenoid', 362, 246, 340, 226, 'l'); };

  /* ---- R6: fuse box with an empty slot for the headlamp circuit ---- */
  const FC = ['#e9b46a', '#d9473f', '#f2d24e', '#3a9a5a', '#c9cfdc', '#e9b46a', '#d9473f', '#f2d24e'];
  const r6 = ctx => { const t = now();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 30, 140, 200, 150, 12); ctx.fill(); tag(ctx, 'fuse box', 130, 290, 40, 320, 'r');
    for (let k = 0; k < 9; k++) { const x = 46 + (k % 3) * 62, y = 156 + Math.floor(k / 3) * 44; if (k === 4) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.strokeRect(x, y, 44, 30); ctx.setLineDash([]); txt(ctx, '?', x + 22, y + 23, '#fff', 20, 'center'); continue; }
      ctx.fillStyle = FC[k > 4 ? k - 1 : k]; U.rr(ctx, x, y, 44, 30, 5); ctx.fill(); ctx.fillStyle = '#ffffff55'; ctx.fillRect(x + 8, y + 6, 28, 8); }
    // headlamp circuit: battery → fuse slot → switch → two lamps → ground
    battery(ctx, 40, 400, 100, 70);
    const path = [[61, 392], [61, 360], [140, 360], [140, 216], [178, 216]]; poly(ctx, path, WIRE, 3); flow(ctx, path, 40);
    const p2 = [[222, 216], [300, 216], [300, 300], [330, 300], [360, 300], [360, 330], [460, 330]]; poly(ctx, p2, WIRE, 3); flow(ctx, p2, 40);
    dot(ctx, 300, 300, WIRE, 4); dot(ctx, 330, 300, WIRE, 4);
    [[390, 290], [450, 290]].forEach(([x, y]) => { const g = 0.75 + 0.1 * Math.sin(t * 1.5); ctx.fillStyle = 'rgba(255,214,90,' + (0.35 * g).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.fill(); circ(ctx, x, y, 18, '#fff3c4', INK, 2); line(ctx, x - 9, y - 9, x + 9, y + 9, INK, 2); line(ctx, x + 9, y - 9, x - 9, y + 9, INK, 2); line(ctx, x, y + 18, x, 330, WIRE, 3); });
    poly(ctx, [[390, 270], [390, 250], [480, 250], [480, 360]], WIRE, 3); ground(ctx, 480, 360); poly(ctx, [[129, 392], [129, 384], [170, 384], [170, 392]], WIRE, 3); ground(ctx, 170, 392);
    tag(ctx, 'headlamps', 420, 268, 380, 210, 'r'); txt(ctx, 'I = 10 A', 330, 380, VIO, 18); tag(ctx, 'wire rated 20 A', 300, 260, 210, 440, 'r', 150); };

  /* ---- R7: charging; a clock shades the student's time ---- */
  const r7 = (ctx, v) => { const t = now(); altFront(ctx, 150, 220, t * 1.6); circ(ctx, 150, 220, 40, '#e3e6ee', DARK, 3); circ(ctx, 150, 220, 8, DARK); tag(ctx, 'alternator', 205, 260, 240, 300, 'r');
    const path = [[214, 220], [330, 220], [330, 352]]; poly(ctx, path, WIRE, 4); flow(ctx, path, 36);
    battery(ctx, 280, 360, 150, 110, 0.3 + 0.08 * Math.sin(t * 0.6));
    data(ctx, ['Q = 50 Ah', 'I = 25 A'], 470, 250);
    const x = 790, y = 370, R = 92; circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(6, v)) / 6 * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 6; k++) { const a = a0 + k / 6 * TAU; line(ctx, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); }
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'h', x, y + R + 24, SOFT, 15, 'center'); };

  /* ================= H90 · Car electrics: start & charge ================= */
  G('w-transport')('H90', 'hscar', '🚗', 'Car Electrics: Start & Charge', 'Starting and Charging: I = P ÷ V, N₁d₁ = N₂d₂, t = Q ÷ I',
    'A car\'s electrics have two big jobs: starting the engine and keeping the battery charged. Turning the key to START sends a small current through the <b>starter relay</b> coil (terminals 85 and 86); its contacts (30 and 87) power the <b>solenoid</b>, which pushes the <b>pinion</b> into the flywheel ring gear and connects the <b>starter motor</b> to the battery. The motor needs a huge current, <b>I = P ÷ V</b>, so it has thick cables and a big main fuse. Once the engine runs, a belt turns the <b>alternator</b> faster than the crankshaft: <b>N₁d₁ = N₂d₂</b>. Its spinning rotor makes AC in the stator, six <b>diodes</b> rectify it to DC, and the <b>voltage regulator</b> holds about 14.4 V so the 12 V battery charges without overcharging. Charging time is <b>t = Q ÷ I</b> (ampere-hours ÷ amperes). Every circuit has a <b>fuse</b> rated a little above its normal current but below what its wire can carry. The <b>ignition coil</b> is a step-up transformer: with 100 times as many secondary turns, 12 V would ideally become 1200 V, and the sudden collapse of its magnetic field pushes the spark to tens of thousands of volts. A car battery can deliver hundreds of amperes, so only trained people work on it.',
    'N₂ = N₁ × d₁ ÷ d₂      I = P ÷ V      t = Q ÷ I (Ah ÷ A = h)      fuse: normal current < fuse rating < wire rating',
    'A smaller pulley turns faster: multiply the engine speed by d₁ ÷ d₂. Change kW into W before dividing by the voltage. Ampere-hours ÷ amperes gives hours.',
    'In a car, watch the dashboard: the battery warning light glows with the key at ON and goes out once the engine runs and the alternator charges. Listen for the click of the starter relay just before the starter motor turns.',
    [ pic('Alternator speed', 'The crankshaft pulley is <b>150 mm</b> across and the alternator pulley is <b>60 mm</b>. The engine idles at <b>800 rpm</b>. With no belt slip, set the alternator speed.', 2000, [0, 4000, 50, 'alternator speed (rpm)'],
        'The belt moves both rims at the same speed, so N₁d₁ = N₂d₂: N₂ = 800 × 150 ÷ 60 = 800 × 2.5 = 2000 rpm. The small pulley turns the alternator 2.5 times as fast as the engine, so it charges even at idle.', r1),
      chp('Diodes in the alternator', 'The rotor\'s poles sweep past the <b>stator</b> windings, and the scope shows their output. The battery can only be charged by a one-way current. What do the alternator\'s <b>6 diodes</b> do?', ['Turn the stator\'s AC into DC', 'Step 12 V up to 14 V', 'Store charge for starting', 'Make the rotor magnetic'], 1,
        'The stator voltage reverses each time a north and then a south pole pass, so it is AC. A diode lets current through one way only, so the 6 diodes steer every half-cycle of the 3 phases the same way: a bumpy DC that charges the battery.', r2),
      chp('Voltage regulator', 'The <b>voltage regulator</b> changes the rotor\'s field current so the output stays at about <b>14.4 V</b> at any engine speed. Why about 14 V for a <b>12 V</b> battery?', ['It charges the 12 V battery without overcharging', 'It keeps the engine at one speed', 'All the bulbs are made for 14 V', 'A higher voltage stops the belt slipping'], 1,
        'Current flows into the battery only if the charging voltage is above the battery\'s own (about 12.6 V when full), so 14.4 V charges it. Much more would overcharge it and harm the lamps and electronics, so the regulator weakens the rotor field when the voltage rises.', r3),
      pic('Starter current', 'The starter motor needs <b>1.2 kW</b> of electrical power to crank the engine from a <b>12 V</b> battery. Set the current it draws.', 100, [0, 300, 5, 'current (A)'],
        'I = P ÷ V = 1200 ÷ 12 = 100 A (1.2 kW = 1200 W). A headlamp takes only about 5 A, so the starter needs thick cables and a big main fuse.', r4),
      chp('Why a relay?', 'The ignition switch only feeds the <b>starter relay</b> coil (terminals <b>85</b> and <b>86</b>). The relay\'s contacts (<b>30</b> and <b>87</b>) then switch the solenoid, which connects the motor to the battery. Why not send the motor current through the key switch?', ['A small key current controls a huge current', 'The relay raises the battery voltage', 'The relay turns DC into AC for the motor', 'The relay slows the motor down'], 1,
        'The starter takes about 100 A, which would burn a small key switch and need thick cables up to the dashboard. The key switch carries only a fraction of an ampere to the relay coil; the relay and solenoid close heavy contacts near the battery and motor.', r5),
      chp('Pick the fuse', 'A headlamp circuit normally draws <b>10 A</b>, and its wire can safely carry <b>20 A</b>. Which fuse belongs in its slot?', ['5 A', '10 A', '15 A', '30 A'], 3,
        'The fuse must not blow in normal use, so it is rated above 10 A with a margin for the switch-on surge, and it must blow before the wire overheats, so below 20 A. 15 A fits; 30 A would let the wire burn first, and 5 A or 10 A would blow too easily.', r6),
      pic('Charging time', 'After many short winter trips the battery is <b>50 Ah</b> short of full. The alternator puts an effective <b>25 A</b> into it. Ideally (no losses), how many hours of driving recharge it?', 2, [0, 6, 0.25, 'time (h)'],
        'Charge = current × time, so t = Q ÷ I = 50 Ah ÷ 25 A = 2 h. In real life some energy is lost as heat and the current falls as the battery fills, so it takes longer.', r7),
      chp('Turn the key', 'The driver turns the key to <b>START</b>. In what order do things happen?', ['Relay → pinion meshes → motor cranks → engine runs', 'Motor spins → pinion meshes → relay → engine runs', 'Relay → motor cranks → engine runs → pinion meshes', 'Alternator charges → relay → motor cranks → engine runs'], 1,
        'The relay clicks first and powers the solenoid, which pushes the pinion into the ring gear before connecting the motor, so the gears mesh without grinding. The motor cranks until the engine runs; then the key returns to ON, the pinion pulls back and the alternator charges.', r8) ]);
})();

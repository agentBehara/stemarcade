/* ================= HIGH SCHOOL · Real world · Drivetrains: differentials, FWD, RWD, AWD and 4WD (syllabus topic H159) =================
   Original top-view car diagrams (no makes, no logos): an "x-ray" car body showing the engine, gearbox, shafts and
   differentials, with torque drawn as dots running along the shafts and tyre treads rolling at their true relative speeds.
   Eight rounds: why a driven axle needs a differential, outer-wheel turns from the path radii, open-differential carrier
   speed = average of the wheel speeds, one wheel on ice with an open differential, AWD centre split 40 : 60, FWD grip
   F = μN on a wet road, the same car as AWD (F = μmg, a = F ÷ m), and part-time 4WD wind-up in a tight turn on dry pavement.
   Motion comes from the given data only; the student's value sets a bar, a band width, an arrow or a dial speed, and
   nothing marks the right value. Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · Drivetrains';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', STEEL = '#9aa1b2', TYRE = '#2f3445', SHAFT = '#4a4f63', AMP = '#f0a020', ROAD = '#e4e7ee';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const mod = (a, b) => ((a % b) + b) % b;
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // dots moving along a polyline from its first point to its last
  const flow = (ctx, pts, speed, col = AMP, gap = 22, R = 3.4) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    const off = mod(now() * speed, gap);
    for (let s = off; s < L; s += gap) { let d = s, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const k = seg[i] ? d / seg[i] : 0;
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, col, R); } };
  // a part label with a leader line; wraps onto two lines if long
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 130) => {
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const tw = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore();
    const x0 = side === 'r' ? lx : lx - tw, x1 = x0 + tw, ax = px < x0 ? x0 - 4 : px > x1 ? x1 + 4 : (x0 + x1) / 2, ay = px >= x0 - 4 && px <= x1 + 4 ? (py < ly ? ly - 16 : ly + 16 * rows.length - 10) : ly - 5;
    line(ctx, px, py, ax, ay, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  const data = (ctx, list, x, y, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));
  // a single word or phrase, shrunk to fit maxW
  const fitTxt = (ctx, s, x, y, col, size, align, maxW) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };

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

  /* ---- the car, seen from above ----
     Local frame: x forward, y to the car's right (so with heading 0 the car points right and its left side is up).
     Body x −80…80, y −33…33; wheels at x +46 (front) and −50 (rear), y ±40.
     o.drive: 'fwd' | 'rwd' | 'awd' | '4wd' (part-time, shafts locked); o.steer: front-wheel angle (+ = turning left);
     o.roll: [fl, fr, rl, rr] distance each tyre has rolled (local units); o.flow: dot speed along the shafts (0 = none);
     o.halfFlow: false stops the dots at the differentials; o.band: { rear: width } a torque band on the rear shafts. */
  const WF = 46, WR = -50, WY = 40;
  const toScreen = (x, y, ang, s, lx, ly) => [x + s * (lx * Math.cos(ang) - ly * Math.sin(ang)), y + s * (lx * Math.sin(ang) + ly * Math.cos(ang))];
  const wheel = (ctx, s, roll, steer) => { ctx.save(); if (steer) ctx.rotate(-steer); ctx.fillStyle = TYRE; U.rr(ctx, -14, -6.5, 28, 13, 3); ctx.fill();
    ctx.beginPath(); ctx.rect(-14, -6.5, 28, 13); ctx.clip(); ctx.strokeStyle = '#5a6074'; ctx.lineWidth = 1.6 / s;
    for (let k = 0; k < 6; k++) { const xx = mod(k * 6 - roll, 36) - 18; ctx.beginPath(); ctx.moveTo(xx, -6.5); ctx.lineTo(xx + 2.5, 6.5); ctx.stroke(); } ctx.restore(); };
  const car = (ctx, x, y, ang, s, o = {}) => { const roll = o.roll || [0, 0, 0, 0], st = o.steer || 0, d = o.drive || 'rwd', lw = px => px / s;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    // tyres
    [[WF, -WY, roll[0], st], [WF, WY, roll[1], st], [WR, -WY, roll[2], 0], [WR, WY, roll[3], 0]].forEach(([wx, wy, r, sa]) => { ctx.save(); ctx.translate(wx, wy); wheel(ctx, s, r, sa); ctx.restore(); });
    // body (light, so the drivetrain shows through), glass and lamps
    ctx.fillStyle = 'rgba(244,246,251,.92)'; U.rr(ctx, -80, -33, 160, 66, 16); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = lw(2.5); ctx.stroke();
    ctx.fillStyle = 'rgba(150,190,230,.35)'; ctx.beginPath(); ctx.moveTo(18, -27); ctx.lineTo(34, -22); ctx.lineTo(34, 22); ctx.lineTo(18, 27); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-46, -26); ctx.lineTo(-56, -22); ctx.lineTo(-56, 22); ctx.lineTo(-46, 26); ctx.closePath(); ctx.fill();
    ctx.setLineDash([4, 4]); ctx.strokeStyle = '#b8bdcb'; ctx.lineWidth = lw(1.5); U.rr(ctx, -46, -27, 64, 54, 8); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#f6d36b'; U.rr(ctx, 74, -27, 5, 10, 2); ctx.fill(); U.rr(ctx, 74, 17, 5, 10, 2); ctx.fill();
    ctx.fillStyle = '#e0605a'; U.rr(ctx, -80, -27, 4, 10, 2); ctx.fill(); U.rr(ctx, -80, 17, 4, 10, 2); ctx.fill();
    // drivetrain
    const box = (x0, y0, w, h, col) => { ctx.fillStyle = col; U.rr(ctx, x0, y0, w, h, 3); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = lw(1.5); ctx.stroke(); };
    const shaft = (pts, dash) => { ctx.strokeStyle = SHAFT; ctx.lineWidth = lw(3.5); if (dash) ctx.setLineDash([5, 4]); ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); ctx.setLineDash([]); };
    const diff = (cx, cy, r = 7) => { circ(ctx, cx, cy, r, '#c9cfdc', DARK, lw(1.8)); circ(ctx, cx, cy, r * 0.4, DARK); };
    const flows = [], band = o.band || {};
    if (d === 'fwd') { shaft([[WF, -WY + 6], [WF, WY - 6]]); box(52, -22, 22, 32, '#7d8496'); box(38, 8, 16, 14, '#a7adbd'); diff(WF, 0);
      flows.push([[54, 15], [WF, 0]]); if (o.halfFlow !== false) flows.push([[WF, 0], [WF, -WY + 7]], [[WF, 0], [WF, WY - 7]]); }
    else { const rearB = band.rear || 0;
      if (rearB > 0) { ctx.strokeStyle = 'rgba(240,160,32,.35)'; ctx.lineWidth = rearB / s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(WR, 0); ctx.moveTo(WR, -WY + 8); ctx.lineTo(WR, WY - 8); ctx.stroke(); ctx.lineCap = 'butt'; }
      shaft([[WR, -WY + 6], [WR, WY - 6]]);
      if (d === 'rwd') { shaft([[16, 0], [WR, 0]]); box(36, -14, 34, 28, '#7d8496'); box(16, -10, 20, 20, '#a7adbd'); diff(WR, 0, 8);
        flows.push([[16, 0], [WR, 0]]); if (o.halfFlow !== false) flows.push([[WR, 0], [WR, -WY + 7]], [[WR, 0], [WR, WY - 7]]); }
      else { shaft([[WF, -WY + 6], [WF, WY - 6]]); shaft([[6, 0], [WF, 0]], true); shaft([[6, 0], [WR, 0]]);
        box(52, -16, 24, 32, '#7d8496'); box(14, -10, 26, 20, '#a7adbd'); diff(WF, 0); diff(WR, 0, 8);
        if (d === 'awd') diff(6, 0, 8); else { box(-2, -8, 16, 16, '#c9cfdc'); ctx.strokeStyle = DARK; ctx.lineWidth = lw(1.6); ctx.beginPath(); ctx.arc(6, -1, 3, Math.PI, 0); ctx.stroke(); ctx.fillStyle = DARK; ctx.fillRect(2.5, -1, 7, 6); }
        flows.push([[6, 0], [WR, 0]], [[6, 0], [WF, 0]]); if (o.halfFlow !== false) flows.push([[WR, 0], [WR, -WY + 7]], [[WR, 0], [WR, WY - 7]], [[WF, 0], [WF, -WY + 7]], [[WF, 0], [WF, WY - 7]]); } }
    if (o.flow) flows.forEach(p => flow(ctx, p, o.flow, AMP, 12, 2.2));
    ctx.restore(); };

  // the road: a grey band with lane dashes moving left at speed sp (px/s); y0…y1
  const road = (ctx, x0, x1, y0, y1, sp, wet) => { ctx.fillStyle = wet ? '#d5dae4' : ROAD; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    line(ctx, x0, y0, x1, y0, '#b9bfcc', 3); line(ctx, x0, y1, x1, y1, '#b9bfcc', 3);
    const off = mod(now() * sp, 70); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    ctx.fillStyle = '#fff'; for (let xx = x0 - 70 - off + 70; xx < x1; xx += 70) { ctx.fillRect(xx, y0 + 12, 34, 5); ctx.fillRect(xx, y1 - 17, 34, 5); }
    if (wet) for (let k = 0; k < 26; k++) { const px = x0 + mod(k * 137.3 - now() * sp, x1 - x0), py = y0 + 25 + mod(k * 71.9, y1 - y0 - 50), ph = mod(now() * 0.7 + k * 0.37, 1);
      ctx.strokeStyle = 'rgba(70,120,190,' + (0.55 * (1 - ph)).toFixed(2) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(px, py, 2 + 9 * ph, 1.2 + 5 * ph, 0, 0, TAU); ctx.stroke(); }
    ctx.restore(); };

  /* ---- round pictures ---- */
  // R1: a rear-wheel-drive car driving straight; the rear axle and its differential are labelled (no turning here)
  const r1 = ctx => { const t = now(), sp = 60, X = 255, Y = 315, S = 1.75;
    road(ctx, 20, 500, 190, 440, sp); const roll = t * sp / S;
    car(ctx, X, Y, 0, S, { drive:'rwd', roll:[roll, roll, roll, roll], flow:26 });
    const P = (lx, ly) => toScreen(X, Y, 0, S, lx, ly);
    let p = P(53, 0); tag(ctx, 'engine', p[0], p[1], 330, 160, 'r');
    p = P(-20, 0); tag(ctx, 'driveshaft', p[0], p[1], 200, 160, 'r');
    p = P(WR, 0); tag(ctx, 'differential', p[0], p[1], 120, 476, 'r');
    p = P(WR, 24); tag(ctx, 'rear axle', p[0], p[1], 300, 476, 'r'); };

  // R2: the car going round a circle; inner and outer rear-wheel paths; bars compare the turns (inner given, outer = slider)
  const C2 = [290, 315], PX = 30, RIN = 5 * PX, ROUT = 6.5 * PX, RMID = (RIN + ROUT) / 2, S2 = (ROUT - RIN) / (2 * WY);
  const r2 = (ctx, v) => { const t = now(), w = TAU / 16, ph = Math.PI / 2 - w * t, [cx, cy] = C2;
    ctx.fillStyle = ROAD; ctx.beginPath(); ctx.arc(cx, cy, ROUT + 22, 0, TAU); ctx.arc(cx, cy, RIN - 22, 0, TAU, true); ctx.fill();
    ctx.setLineDash([8, 7]); circ(ctx, cx, cy, RIN, null, BLU, 2.5); circ(ctx, cx, cy, ROUT, null, ORG, 2.5); ctx.setLineDash([]);
    dot(ctx, cx, cy, DARK, 5); const a1 = -2.35, a2 = -0.8;
    line(ctx, cx, cy, cx + RIN * Math.cos(a1), cy + RIN * Math.sin(a1), BLU, 2); txt(ctx, '5 m', cx + 0.45 * RIN * Math.cos(a1) - 8, cy + 0.45 * RIN * Math.sin(a1) - 6, BLU, 17, 'right');
    line(ctx, cx, cy, cx + ROUT * Math.cos(a2), cy + ROUT * Math.sin(a2), ORG, 2); txt(ctx, '6.5 m', cx + 0.4 * ROUT * Math.cos(a2) + 12, cy + 0.4 * ROUT * Math.sin(a2) + 8, ORG, 17, 'left');
    // rear-axle centre on the mid circle; the car points along the tangent (anticlockwise on screen = a left turn)
    const hx = Math.sin(ph), hy = -Math.cos(ph), ang = Math.atan2(hy, hx), ax = cx + RMID * Math.cos(ph), ay = cy + RMID * Math.sin(ph);
    const X = ax - WR * S2 * hx, Y = ay - WR * S2 * hy, th = w * t, steer = Math.atan((WF - WR) * S2 / RMID);
    const rf = Math.hypot(RIN, (WF - WR) * S2), rfo = Math.hypot(ROUT, (WF - WR) * S2);
    car(ctx, X, Y, ang, S2, { drive:'rwd', steer, roll:[rf * th / S2, rfo * th / S2, RIN * th / S2, ROUT * th / S2], flow:24 });
    // legend and the turn-count bars
    line(ctx, 712, 228, 742, 228, BLU, 3); fitTxt(ctx, T('inner wheel path'), 752, 234, INK, 16, 'left', 180);
    line(ctx, 712, 262, 742, 262, ORG, 3); fitTxt(ctx, T('outer wheel path'), 752, 268, INK, 16, 'left', 180);
    const bx = 720, bs = 1;   // 1 px per turn, 0…200
    fitTxt(ctx, T('inner wheel'), bx, 330, BLU, 15, 'left', 200); ctx.fillStyle = 'rgba(58,100,200,.75)'; U.rr(ctx, bx, 338, 100 * bs, 22, 5); ctx.fill(); txt(ctx, '100', bx + 100 * bs + 8, 355, BLU, 15);
    fitTxt(ctx, T('outer wheel'), bx, 396, ORG, 15, 'left', 200); const ov = Math.max(0, Math.min(200, v)); ctx.fillStyle = 'rgba(240,140,40,.75)'; if (ov > 0) { U.rr(ctx, bx, 404, ov * bs, 22, 5); ctx.fill(); }
    ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; U.rr(ctx, bx, 404, 200 * bs, 22, 5); ctx.stroke(); U.rr(ctx, bx, 338, 200 * bs, 22, 5); ctx.stroke();
    [0, 50, 100, 150, 200].forEach(k => { line(ctx, bx + k * bs, 432, bx + k * bs, 440, DARK, 1.5); txt(ctx, String(k), bx + k * bs, 456, SOFT, 13, 'center'); }); };

  // R3: the open differential in a left turn (top view, front of the car up) and end-view dials of the wheels and carrier
  const r3 = (ctx, v) => { const t = now(), kR = 0.55, wl = 100 * kR, wr = 130 * kR, wc = Math.max(0, v) * kR, ws = (130 - 100) / 2 * kR, y0 = 232;
    const stripes = (x0, y0_, w, h, off, vert, col = '#5a6074', gap = 7) => { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0_, w, h); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 1.8;
      if (vert) for (let yy = y0_ - gap + mod(off, gap); yy < y0_ + h; yy += gap) line(ctx, x0, yy, x0 + w, yy, col, 1.8); else for (let xx = x0 - gap + mod(off, gap); xx < x0 + w; xx += gap) line(ctx, xx, y0_, xx, y0_ + h, col, 1.8); ctx.restore(); };
    // tyres (the tread on top of a tyre moves forward = up the screen)
    [[56, wl], [604, wr]].forEach(([x, w]) => { ctx.fillStyle = TYRE; U.rr(ctx, x, y0 - 62, 40, 124, 8); ctx.fill(); stripes(x + 2, y0 - 60, 36, 120, -t * w, true, '#5f667a', 12); });
    // half-shafts
    line(ctx, 96, y0, 312, y0, SHAFT, 7); line(ctx, 388, y0, 604, y0, SHAFT, 7);
    // carrier (case) with the cross pin, spider gears and side gears
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 300, y0 - 62, 100, 124, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, 350, y0 - 50, 350, y0 + 50, SHAFT, 5);
    [312, 376].forEach((x, i) => { ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.moveTo(x, y0 - 32); ctx.lineTo(x + 12, y0 - 22); ctx.lineTo(x + 12, y0 + 22); ctx.lineTo(x, y0 + 32); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); stripes(x + 1, y0 - 30, 10, 60, -t * (i ? wr : wl) * 0.6, true, '#7d8496', 7); });
    [[y0 - 46, 1], [y0 + 34, -1]].forEach(([yy, sgn]) => { ctx.fillStyle = '#d7dbe5'; U.rr(ctx, 334, yy, 32, 12, 3); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke(); stripes(335, yy + 1, 30, 10, t * ws * sgn, false, '#7d8496', 6); });
    // ring gear (edge on, bolted to the carrier) and the pinion on the driveshaft
    ctx.fillStyle = '#b8bfcd'; U.rr(ctx, 284, y0 - 78, 14, 156, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); stripes(285, y0 - 76, 12, 152, -t * wc, true, '#6b7184', 8);
    line(ctx, 270, 112, 270, y0 - 92, SHAFT, 8); ctx.fillStyle = '#a7adbd'; ctx.beginPath(); ctx.moveTo(262, y0 - 94); ctx.lineTo(278, y0 - 94); ctx.lineTo(284, y0 - 74); ctx.lineTo(256, y0 - 74); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; ctx.stroke();
    tag(ctx, 'ring gear', 291, y0 + 70, 150, y0 + 112, 'l'); tag(ctx, 'spider gears', 366, y0 - 40, 440, y0 - 92, 'r'); tag(ctx, 'driveshaft', 270, 128, 200, 134, 'l');
    // end-view dials: wheel, carrier, wheel (each spoke turns at its own speed)
    const dial = (x, y, w, lab, col) => { circ(ctx, x, y, 44, '#fff', col, 4); for (let k = 0; k < 4; k++) { const a = -t * w * 0.05 + k * TAU / 4; line(ctx, x + 8 * Math.cos(a), y + 8 * Math.sin(a), x + 38 * Math.cos(a), y + 38 * Math.sin(a), col, 4); } circ(ctx, x, y, 7, col);
      fitTxt(ctx, lab, x, y + 66, INK, 15, 'center', 190); };
    dial(130, 412, wl, T('left wheel') + ' · 100 rpm', BLU); dial(350, 412, wc, T('carrier'), VIO); dial(570, 412, wr, T('right wheel') + ' · 130 rpm', ORG);
    // a small car on a left-turn circle (which wheel is outside)
    const cx = 815, cy = 360, R = 62, w = TAU / 14, ph = Math.PI / 2 - w * t, hx = Math.sin(ph), hy = -Math.cos(ph);
    ctx.setLineDash([5, 5]); circ(ctx, cx, cy, R, null, '#b9bfcc', 2); ctx.setLineDash([]); dot(ctx, cx, cy, DARK, 3);
    car(ctx, cx + R * Math.cos(ph) + 16 * hx, cy + R * Math.sin(ph) + 16 * hy, Math.atan2(hy, hx), 0.32, { drive:'rwd', steer:0.3, roll:[t * 80, t * 104, t * 80, t * 104] }); };

  // R4: a stationary RWD car, left rear wheel on an ice patch; the engine turns the driveshaft (dots stop at the differential)
  const ICE = (() => { const p = []; for (let k = 0; k < 14; k++) p.push([mod(k * 53.7, 130) - 65, mod(k * 31.3, 70) - 35, k * 0.41]); return p; })();
  const r4 = ctx => { const t = now(), X = 268, Y = 318, S = 1.65;
    road(ctx, 20, 500, 180, 456, 0); const P = (lx, ly) => toScreen(X, Y, 0, S, lx, ly), [ix, iy] = P(WR, -WY);
    ctx.fillStyle = '#d6ecfa'; ctx.beginPath(); ctx.ellipse(ix - 6, iy - 2, 78, 44, -0.1, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a9d3ee'; ctx.lineWidth = 2.5; ctx.stroke();
    ICE.forEach(([dx, dy, p0]) => { const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.6 + p0 * 5)); ctx.strokeStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')'; ctx.lineWidth = 2;
      const x = ix + dx * 0.95, y = iy + dy * 0.9; line(ctx, x - 4, y, x + 4, y, ctx.strokeStyle, 2); line(ctx, x, y - 4, x, y + 4, ctx.strokeStyle, 2); });
    // exhaust puffs drifting back (engine running)
    for (let k = 0; k < 3; k++) { const q = mod(t * 0.5 + k / 3, 1), [ex, ey] = P(-84, 18); circ(ctx, ex - 60 * q, ey + 6 * q, 5 + 12 * q, 'rgba(150,155,170,' + (0.35 * (1 - q)).toFixed(2) + ')'); }
    car(ctx, X, Y, 0, S, { drive:'rwd', flow:26, halfFlow:false });
    tag(ctx, 'ice', ix - 50, iy - 28, 60, 160, 'r'); let p = P(WR, 0); tag(ctx, 'open differential', p[0], p[1], 160, 486, 'r');
    p = P(WR, WY + 9); tag(ctx, 'dry road', p[0] - 8, p[1] + 12, 70, 440, 'r'); };

  // R5: an AWD car; dots run from the centre differential to both axles; the orange band on the rear shafts widens with the slider
  const r5 = (ctx, v) => { const t = now(), sp = 50, X = 330, Y = 335, S = 2.15;
    road(ctx, 20, 680, 220, 450, sp); const roll = t * sp / S, b = Math.max(0, Math.min(2000, v)) / 2000 * 26;
    car(ctx, X, Y, 0, S, { drive:'awd', roll:[roll, roll, roll, roll], flow:22, band:{ rear:b } });
    const P = (lx, ly) => toScreen(X, Y, 0, S, lx, ly);
    let p = P(6, 0); tag(ctx, 'centre differential', p[0], p[1], 330, 168, 'r');
    p = P(WF, 0); tag(ctx, 'front differential', p[0], p[1], 520, 486, 'r');
    p = P(WR, 0); tag(ctx, 'rear differential', p[0], p[1], 150, 168, 'r');
    p = P(64, -12); tag(ctx, 'engine', p[0], p[1], 560, 168, 'r');
    data(ctx, [T('front : rear') + ' = 40 : 60', '2000 N·m'], 712, 240);
    fitTxt(ctx, T('torque at the wheels'), 712, 300, SOFT, 15, 'left', 220); };

  // R6: a FWD car on a wet road; weight shares on the axles; forward arrows at the front tyres set by the slider
  const r6 = (ctx, v) => { const t = now(), sp = 45, X = 310, Y = 335, S = 2.0;
    road(ctx, 20, 680, 215, 455, sp, true); const roll = t * sp / S;
    car(ctx, X, Y, 0, S, { drive:'fwd', roll:[roll, roll, roll, roll], flow:22 });
    const P = (lx, ly) => toScreen(X, Y, 0, S, lx, ly), L = Math.max(0, Math.min(8000, v)) / 8000 * 150;
    [-WY, WY].forEach(wy => { const [x, y] = P(WF, wy); if (L > 2) arrow(ctx, x + 30, y, x + 30 + L, y, GRN, 4); });
    let p = P(WF, -WY - 8); txt(ctx, '60 %', p[0], 196, VIO, 19, 'center'); line(ctx, p[0], 202, p[0], p[1] - 8, '#b3a6e6', 2);
    p = P(WR, -WY - 8); txt(ctx, '40 %', p[0], 196, VIO, 19, 'center'); line(ctx, p[0], 202, p[0], p[1] - 8, '#b3a6e6', 2);
    tag(ctx, 'wet road', 90, 440, 40, 486, 'r');
    data(ctx, ['m = 1500 kg', 'μ = 0.4', 'g = 10 m/s²'], 712, 240);
    const pa = P(WF, 0)[0], pb = P(WR, 0)[0]; fitTxt(ctx, T('share of the weight'), (pa + pb) / 2, 196, SOFT, 15, 'center', 150); };

  // R7: the same car as AWD; equal grip arrows at all four tyres (from the data) and the acceleration arrow set by the slider
  const r7 = (ctx, v) => { const t = now(), sp = 45, X = 300, Y = 345, S = 2.0;
    road(ctx, 20, 680, 230, 460, sp, true); const roll = t * sp / S;
    car(ctx, X, Y, 0, S, { drive:'awd', roll:[roll, roll, roll, roll], flow:22 });
    const P = (lx, ly) => toScreen(X, Y, 0, S, lx, ly);
    [[WF, -WY], [WF, WY], [WR, -WY], [WR, WY]].forEach(([lx, ly]) => { const [x, y] = P(lx, ly); arrow(ctx, x + 30, y, x + 72, y, GRN, 3.5); });
    const L = Math.max(0, Math.min(10, v)) / 10 * 330; txt(ctx, 'a', 150, 186, RED, 20, 'right'); if (L > 2) arrow(ctx, 160, 180, 160 + L, 180, RED, 5); line(ctx, 160, 170, 160, 190, RED, 2);
    tag(ctx, 'all four wheels driven', ...P(WR, 0), 220, 494, 'r', 200);
    data(ctx, ['m = 1500 kg', 'μ = 0.4', 'g = 10 m/s²'], 712, 240); };

  // R8: a part-time 4WD with the shafts locked, going slowly round a tight circle in a car park (no scrub drawn)
  const r8 = ctx => { const t = now(), cx = 262, cy = 318, R = 104, S = 0.95, w = TAU / 18, ph = Math.PI / 2 - w * t;
    ctx.fillStyle = '#eceef3'; ctx.fillRect(20, 112, 480, 400); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    for (let k = 0; k < 8; k++) { line(ctx, 40 + k * 60, 112, 40 + k * 60, 160, '#fff', 4); line(ctx, 40 + k * 60, 464, 40 + k * 60, 512, '#fff', 4); }
    const hx = Math.sin(ph), hy = -Math.cos(ph), ang = Math.atan2(hy, hx), ax = cx + R * Math.cos(ph), ay = cy + R * Math.sin(ph);
    const X = ax - WR * S * hx, Y = ay - WR * S * hy, th = w * t, rr = (r, lx) => Math.hypot(r, (lx - WR) * S) * th / S;
    car(ctx, X, Y, ang, S, { drive:'4wd', steer:Math.atan((WF - WR) * S / R), roll:[rr(R - WY * S, WF), rr(R + WY * S, WF), rr(R - WY * S, WR), rr(R + WY * S, WR)], flow:20 });
    dot(ctx, cx, cy, '#b9bfcc', 4);
    // legend: a padlock and the words, fixed in the corner
    ctx.fillStyle = '#fff'; U.rr(ctx, 280, 120, 210, 40, 10); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(302, 136, 6, Math.PI, 0); ctx.stroke(); ctx.fillStyle = DARK; ctx.fillRect(294, 136, 16, 13);
    fitTxt(ctx, T('4WD locked'), 320, 146, INK, 16, 'left', 160);
    fitTxt(ctx, T('dry pavement'), 480, 498, SOFT, 15, 'right', 200); };

  /* ================= H159 · Drivetrains ================= */
  G('w-transport')('H159', 'hsdrive', '🚙', 'Drivetrain Lab', 'Drivetrains: ω_carrier = (ω_L + ω_R) ÷ 2, F = μN, a = F ÷ m',
    'A drivetrain carries the engine\'s torque through the gearbox and shafts to the driven wheels. Front-wheel drive (FWD) drives the front wheels, rear-wheel drive (RWD) the rear wheels, and all-wheel drive (AWD) all four, with a centre differential that splits the torque between the axles. The most driving force the tyres can get from the road is the grip <b>F = μN</b>, where N is the weight pressing on the driven wheels. Dividing that force by the mass gives the largest acceleration, <b>a = F ÷ m</b>. In a turn every wheel follows its own circle and the outer wheels travel farther, so the two wheels of a driven axle are joined by a <b>differential</b> that lets them turn at different speeds. In an <b>open differential</b> the carrier (with the ring gear) turns at the average of the two wheel speeds and both wheels always get the same torque, so one wheel on ice spins while the car barely moves. <b>Part-time 4WD</b> locks the front and rear shafts together with no centre differential, so on dry pavement the axles fight in turns ("wind-up"): use it only on loose or slippery ground.',
    'turns ∝ path radius      ω_carrier = (ω_L + ω_R) ÷ 2      axle torque = share × total      F = μN      N = (share of weight) × mg      a = F ÷ m',
    'In a turn each wheel covers a distance in proportion to its path radius. The carrier turns at the average of the two wheel speeds. Only the weight on the driven wheels gives grip: F = μ × that weight, and a = F ÷ m.',
    'Walk round a lamp post side by side with a friend who stays on the outside: who has to take longer steps? Then push a toy car with a solid axle round a tight circle on paper and watch one wheel skid.',
    [ chp('Why a differential?', 'The engine drives the <b>rear axle</b> of this car through the driveshaft. In the middle of the driven axle sits a <b>differential</b>. Why does a driven axle need one?', ['To keep both wheels at exactly the same speed', 'In a turn the two wheels must turn at different speeds', 'To let the car drive in reverse', 'To make the steering wheel lighter'], 2,
        'In a turn the outer wheel follows a bigger circle than the inner wheel, so it must turn more times in the same time. A solid axle would force both wheels to one speed, so a tyre would scrub and the car would fight the turn; the differential lets the two wheels turn at different speeds.', r1),
      pic('Inner and outer wheels', 'The car drives round a circle. The <b>inner</b> rear wheel follows a path of radius <b>5 m</b> and the <b>outer</b> rear wheel a path of radius <b>6.5 m</b>. While the inner wheel turns <b>100</b> times, how many times does the outer wheel turn?', 130, [0, 200, 1, 'outer wheel turns'],
        'Both wheels go once round their circles in the same time, and each path is 2πr long, so the turns are in the ratio of the radii: 100 × 6.5 ÷ 5 = 100 × 1.3 = 130 turns, 30 more than the inner wheel.', r2),
      pic('Carrier speed', 'In a left turn the <b>left</b> wheel turns at <b>100 rpm</b> and the <b>right</b> wheel at <b>130 rpm</b>. The open differential\'s <b>carrier</b>, bolted to the ring gear, turns at the average of the two wheel speeds. Set the carrier speed.', 115, [0, 200, 1, 'carrier speed (rpm)'],
        'ω_carrier = (ω_L + ω_R) ÷ 2 = (100 + 130) ÷ 2 = 230 ÷ 2 = 115 rpm. The spider gears turn on their pin so that one wheel runs 15 rpm slower and the other 15 rpm faster than the carrier.', r3),
      chp('One wheel on ice', 'This rear-wheel-drive car has an <b>open differential</b>. Its left rear wheel stands on <b>ice</b> and its right rear wheel on dry road. The driver presses the accelerator. What happens?', ['The dry-road wheel gets all the torque and pulls away', 'Both wheels lock and the engine stalls', 'The ice wheel spins and the car barely moves', 'Both wheels turn slowly together and the car moves'], 3,
        'An open differential always gives both wheels the same torque. The ice can push back only a tiny force, so the torque stays small and the ice wheel spins fast; the dry wheel gets the same small torque, too little to move the car. A limited-slip or locking differential cures this.', r4),
      pic('AWD torque split', 'In an <b>AWD</b> car the centre differential splits the torque <b>40 : 60</b> between the front and rear axles. The wheels receive <b>2000 N·m</b> in total. Set the torque sent to the <b>rear</b> axle.', 1200, [0, 2000, 50, 'rear axle torque (N·m)'],
        'The rear gets 60 parts out of 40 + 60 = 100, so 60 % of 2000 = 0.6 × 2000 = 1200 N·m, and the front gets the other 800 N·m. More torque at the back suits the weight that shifts back as the car speeds up.', r5),
      pic('FWD on a wet road', 'A <b>front-wheel-drive</b> car has a mass of <b>1500 kg</b>, with <b>60 %</b> of its weight on the front wheels. On a wet road <b>μ = 0.4</b> (g = 10 m/s²). Set the largest driving force the front tyres can give before they spin.', 3600, [0, 8000, 100, 'max driving force (N)'],
        'Weight = mg = 1500 × 10 = 15 000 N, so the front wheels carry N = 0.6 × 15 000 = 9000 N. F = μN = 0.4 × 9000 = 3600 N. Only the weight on the driven wheels gives driving grip.', r6),
      pic('AWD on the same road', 'The same car as <b>AWD</b> drives all four wheels, so <b>all</b> of its weight presses on driven wheels (<b>μ = 0.4</b>, <b>m = 1500 kg</b>, g = 10 m/s²). Find the largest driving force, then set the largest acceleration it allows.', 4, [0, 10, 0.1, 'max acceleration (m/s²)'],
        'F = μmg = 0.4 × 1500 × 10 = 0.4 × 15 000 = 6000 N, so a = F ÷ m = 6000 ÷ 1500 = 4 m/s². As FWD the same car could reach only 3600 ÷ 1500 = 2.4 m/s².', r7),
      chp('Locked 4WD in a tight turn', 'A <b>part-time 4WD</b> has its front and rear shafts <b>locked</b> together, with no centre differential. The driver makes a <b>tight turn</b> on dry pavement in a car park. What happens, and what is the rule?', ['Axles fight ("wind-up"), tyres scrub: use only on loose ground', 'Nothing: locked 4WD is always best on any road', 'The centre differential gets hot and wears out', 'The front wheels lose all their steering'], 1,
        'In a turn the front axle follows a bigger arc than the rear, so it must turn faster. Locked shafts force the same speed, so the drivetrain twists up and the tyres scrub and hop to let it out, straining the parts. On loose or slippery ground the tyres slip easily, so no harm is done; AWD has a centre differential, so it is fine on dry roads.', r8) ]);
})();

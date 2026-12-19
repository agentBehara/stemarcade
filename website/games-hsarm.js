/* ================= HIGH SCHOOL · Real world · Robot arms (syllabus topic H163) =================
   An original two-link robot arm (shoulder, elbow, gripper) on a pedestal, wired to a small controller.
   Eight rounds: maximum reach L₁ + L₂, minimum reach L₁ − L₂ (the workspace ring), gripper height L sin θ for a
   straight arm, shoulder-to-gripper distance √(40² + 30²) with the elbow at 90°, holding torque τ = mgd, the gear
   ratio a weak motor needs, the tip step set by an encoder's counts per turn, and how cobots keep people safe.
   Motion comes from the round's given data only (the arm sweeping with a bent elbow, the jaws opening and closing,
   signals in the cable, shafts turning at the speeds the gearbox sets); the student's value only sets a circle,
   a gauge, a dial needle, a shaft speed or a tick spacing, and nothing marks the right value. Placed in Real World → AI & Robotics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · AI & Robotics · Robot Arms';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4a4f63', STEEL = '#9aa1b2', ARM = '#f0a43a', ARM2 = '#c97f1e', JOINT = '#3f4456', CABLE = '#6d8fbf';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const mod = (a, b) => ((a % b) + b) % b;
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // dots moving along a polyline from its first point to its last
  const flow = (ctx, pts, speed, col = '#ffd27a', gap = 18, R = 2.6) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    for (let s = mod(now() * speed, gap); s < L; s += gap) { let d = s, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const k = seg[i] ? d / seg[i] : 0;
      dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, col, R); } };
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

  /* ---- the arm ----
     Angles are measured anticlockwise from the horizontal (screen y points down, so a point at angle a is (cos a, −sin a)).
     L1, L2 in cm, S pixels per cm. o.open: jaw opening 0…1 (defaults to a slow loop); o.w: link width in px. */
  const L1 = 40, L2 = 30;
  const jawLoop = () => 0.5 + 0.5 * Math.sin(now() * 1.3);
  const link = (ctx, x0, y0, x1, y1, w) => { ctx.lineCap = 'round'; line(ctx, x0, y0, x1, y1, ARM2, w + 4); line(ctx, x0, y0, x1, y1, ARM, w); line(ctx, x0, y0, x1, y1, 'rgba(255,255,255,.35)', w * 0.25); ctx.lineCap = 'butt'; };
  const joint = (ctx, x, y, R) => { circ(ctx, x, y, R, JOINT); circ(ctx, x, y, R * 0.55, STEEL); circ(ctx, x, y, R * 0.18, JOINT); };
  const gripper = (ctx, x, y, a, open, sc = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-a); ctx.scale(sc, sc);
    ctx.fillStyle = JOINT; U.rr(ctx, -2, -13, 12, 26, 3); ctx.fill();
    const g = 4 + 8 * open; ctx.fillStyle = '#5d6475';
    [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(10, s * g); ctx.lineTo(30, s * g); ctx.lineTo(30, s * (g + 5)); ctx.lineTo(10, s * (g + 9)); ctx.closePath(); ctx.fill(); });
    ctx.restore(); };
  const pedestal = (ctx, x, y, floor) => { ctx.fillStyle = '#7d8496'; ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x + 16, y); ctx.lineTo(x + 30, floor - 10); ctx.lineTo(x - 30, floor - 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d6475'; U.rr(ctx, x - 44, floor - 12, 88, 12, 4); ctx.fill(); };
  const floorLine = (ctx, y, x0 = 20, x1 = 680) => { line(ctx, x0, y, x1, y, '#b8bdca', 3); for (let x = x0 + 6; x < x1; x += 18) line(ctx, x, y + 2, x - 8, y + 10, '#cfd3dd', 1.5); };
  // the controller box and the signal cable to the base (dots run towards the arm)
  const controller = (ctx, bx, floor) => { const cx = 46, cy = floor - 40; ctx.fillStyle = '#2f3445'; U.rr(ctx, cx - 22, cy - 16, 44, 40, 6); ctx.fill();
    ctx.fillStyle = '#7ed3a0'; U.rr(ctx, cx - 14, cy - 9, 28, 12, 2); ctx.fill(); dot(ctx, cx - 8, cy + 14, '#f2c14e', 3); dot(ctx, cx + 8, cy + 14, '#9aa1b2', 3);
    const pts = [[cx + 22, cy + 10], [cx + 40, floor - 4], [bx - 30, floor - 4]]; ctx.strokeStyle = CABLE; ctx.lineWidth = 4; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    flow(ctx, pts, 26); return [cx, cy]; };
  const arm = (ctx, sx, sy, a1, a2, S, o = {}) => { const w = o.w || 18;
    const ex = sx + L1 * S * Math.cos(a1), ey = sy - L1 * S * Math.sin(a1), tx = ex + L2 * S * Math.cos(a2), ty = ey - L2 * S * Math.sin(a2);
    link(ctx, sx, sy, ex, ey, w); link(ctx, ex, ey, tx, ty, w * 0.8);
    gripper(ctx, tx, ty, a2, o.open != null ? o.open : jawLoop(), o.gs || 1);
    joint(ctx, sx, sy, w * 0.95); joint(ctx, ex, ey, w * 0.8);
    return { ex, ey, tx, ty }; };
  // the jaws reach about 28 px beyond the wrist; the "gripper point" used in the maths is the wrist end of the forearm (between the jaws' base)
  // a length label beside a link, offset to one side of it
  // (with an `away` point, the label goes on the side of the link away from that point)
  const lenLab = (ctx, s, x0, y0, x1, y1, off = 22, col = DARK, away) => { const a = Math.atan2(y1 - y0, x1 - x0);
    if (away) { const sd = -Math.sin(a) * (away[0] - (x0 + x1) / 2) + Math.cos(a) * (away[1] - (y0 + y1) / 2); off = sd > 0 ? -Math.abs(off) : Math.abs(off); }
    off = Math.sign(off || 1) * (Math.abs(off) + 14 * Math.abs(Math.sin(a)));
    const mx = (x0 + x1) / 2 - Math.sin(a) * off, my = (y0 + y1) / 2 + Math.cos(a) * off;
    txt(ctx, s, mx, my + 6, col, 17, 'center'); };
  // a vertical gauge for the student's value: ticks every `tick`, bar up to v (its own scale, never the arm's)
  const gauge = (ctx, x, yb, ppu, max, tick, v, unit) => { const h = max * ppu, vv = Math.max(0, Math.min(max, v));
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 12, yb - h - 8, 24, h + 16, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, x - 7, yb - vv * ppu, 14, vv * ppu, 5); ctx.fill();
    for (let k = 0; k <= max + 1e-9; k += tick) { const y = yb - k * ppu; line(ctx, x + 12, y, x + 20, y, DARK, 2); txt(ctx, String(k), x + 24, y + 5, SOFT, 13); }
    txt(ctx, unit, x, yb + 28, SOFT, 14, 'center'); };

  /* ---- round pictures ---- */
  const SX = 330, SY = 410, FL = 470, S1 = 3.5;
  // the gripper's recent path, as fading dots (the same smooth loop sampled a little earlier)
  const trail = (ctx, f, n = 16, dt = 0.12) => { const t = now(); for (let i = n; i >= 1; i--) { const [x, y] = f(t - i * dt); dot(ctx, x, y, 'rgba(123,92,255,' + (0.45 * (1 - i / (n + 1))).toFixed(2) + ')', 3); } };
  const tipAt = (sx, sy, a1, a2, S) => [sx + L1 * S * Math.cos(a1) + L2 * S * Math.cos(a2), sy - L1 * S * Math.sin(a1) - L2 * S * Math.sin(a2)];
  // R1/R2: the arm sweeps with its elbow bent; bend ranges keep the gripper well inside the ring edges (never straight, never folded flat)
  const pose = (t, b0, b1) => { const a1 = 1.35 + 0.5 * Math.sin(t * 0.42), bend = b0 + (b1 - b0) * (0.5 + 0.5 * Math.sin(t * 0.6 + 1)); return [a1, a1 - bend]; };
  const sweepRound = (inner) => (ctx, v) => { const t = now(), [a1, a2] = pose(t, inner ? 1.75 : 0.75, inner ? 2.45 : 1.45), R = Math.max(0, v) * S1;
    // the student's circle (outer reach) or no-reach disc (inner), clipped above the floor
    ctx.save(); ctx.beginPath(); ctx.rect(20, 112, 664, FL - 112); ctx.clip();
    if (inner) { circ(ctx, SX, SY, R, 'rgba(120,128,152,.20)'); }
    else { circ(ctx, SX, SY, R, 'rgba(123,92,255,.07)'); }
    if (R > 1) { ctx.setLineDash([8, 6]); circ(ctx, SX, SY, R, null, VIO, 2.5); ctx.setLineDash([]); }
    ctx.restore();
    floorLine(ctx, FL); controller(ctx, SX, FL); pedestal(ctx, SX, SY, FL);
    trail(ctx, s => { const [b1, b2] = pose(s, inner ? 1.75 : 0.75, inner ? 2.45 : 1.45); return tipAt(SX, SY, b1, b2, S1); });
    const p = arm(ctx, SX, SY, a1, a2, S1);
    lenLab(ctx, '40 cm', SX, SY, p.ex, p.ey, 22, DARK, [p.tx, p.ty]); lenLab(ctx, '30 cm', p.ex, p.ey, p.tx, p.ty, 22, DARK, [SX, SY]);
    tag(ctx, 'shoulder', SX + 14, SY + 10, 420, 448, 'r'); tag(ctx, 'controller', 46, FL - 58, 26, 384, 'r');
    data(ctx, ['L₁ = 40 cm', 'L₂ = 30 cm']); };
  const r1 = sweepRound(false), r2 = sweepRound(true);

  // R3: straight arm lifted 30°; the height is shown on a separate gauge
  const r3 = (ctx, v) => { const sx = 150, sy = 420, a = Math.PI / 6, S = 4;
    floorLine(ctx, FL); controller(ctx, sx, FL); pedestal(ctx, sx, sy, FL);
    dash(ctx, sx, sy, sx + 330, sy, '#9aa0b5');
    const p = arm(ctx, sx, sy, a, a, S, { w:16 });
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sx, sy, 70, -a, 0); ctx.stroke(); txt(ctx, '30°', sx + 82, sy - 12, ORG, 17);
    dash(ctx, p.tx, p.ty, p.tx, sy, RED, 2.5); txt(ctx, '?', p.tx + 12, (p.ty + sy) / 2 + 6, RED, 22);
    lenLab(ctx, '40 cm', sx, sy, p.ex, p.ey, -24); lenLab(ctx, '30 cm', p.ex, p.ey, p.tx, p.ty, -22);
    tag(ctx, 'gripper', p.tx + 20, p.ty - 8, 520, 200, 'r');
    gauge(ctx, 620, 440, 4, 70, 10, v, 'cm'); data(ctx, ['sin 30° = 0.5']); };

  // R4: upper arm level, elbow bent 90°, forearm straight up; the distance goes on a gauge
  const r4 = (ctx, v) => { const sx = 140, sy = 420, S = 4.5;
    floorLine(ctx, FL); controller(ctx, sx, FL); pedestal(ctx, sx, sy, FL);
    const ex = sx + L1 * S, ty = sy - L2 * S;
    dash(ctx, sx, sy, ex, ty, RED, 2.5); txt(ctx, '?', (sx + ex) / 2 - 16, (sy + ty) / 2 - 8, RED, 22);
    const p = arm(ctx, sx, sy, 0, Math.PI / 2, S, { w:16 });
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(ex - 24, sy - 24, 14, 14); txt(ctx, '90°', ex - 58, sy - 30, ORG, 17);
    lenLab(ctx, '40 cm', sx, sy, p.ex, p.ey, 30); lenLab(ctx, '30 cm', p.ex, p.ey, p.tx, p.ty, -26);
    tag(ctx, 'elbow', ex + 12, sy + 6, 420, 446, 'r'); tag(ctx, 'gripper', p.tx + 10, p.ty - 22, 420, 150, 'r');
    gauge(ctx, 610, 450, 3.4, 80, 10, v, 'cm'); };

  // R5: arm held out level with a 2 kg load hanging from the gripper (a gentle sway); the student's torque sets a dial
  const r5 = (ctx, v) => { const sx = 110, sy = 260, S = 3.5, t = now();
    floorLine(ctx, FL); controller(ctx, sx, FL); pedestal(ctx, sx, sy, FL);
    const p = arm(ctx, sx, sy, 0, 0, S, { w:16, open:0.15 });
    // the hook hangs from the jaws; the load swings a few degrees
    const hx = p.tx + 16, hy = p.ty + 8, sw = 0.06 * Math.sin(t * 1.6), rl = 86, bx = hx + rl * Math.sin(sw), by = hy + rl * Math.cos(sw);
    line(ctx, hx, hy, bx, by, DARK, 2.5); ctx.save(); ctx.translate(bx, by); ctx.rotate(-sw); ctx.fillStyle = '#6b7184'; U.rr(ctx, -26, 0, 52, 42, 7); ctx.fill(); txt(ctx, '2 kg', 0, 28, '#fff', 17, 'center'); ctx.restore();
    arrow(ctx, bx, by + 50, bx, by + 104, RED, 3.5); txt(ctx, 'mg', bx + 12, by + 92, RED, 17);
    // the horizontal distance from the shoulder to the load's line of action
    const dy = sy + 46; line(ctx, sx, sy + 26, sx, dy + 8, '#9aa0b5', 1.5); line(ctx, hx, hy + 20, hx, dy + 8, '#9aa0b5', 1.5);
    arrow(ctx, (sx + hx) / 2, dy, sx + 2, dy, DARK, 2); arrow(ctx, (sx + hx) / 2, dy, hx - 2, dy, DARK, 2);
    ctx.fillStyle = '#fff'; U.rr(ctx, (sx + hx) / 2 - 18, dy - 13, 36, 24, 6); ctx.fill(); txt(ctx, 'd', (sx + hx) / 2, dy + 6, DARK, 17, 'center');
    lenLab(ctx, '40 cm', sx, sy, p.ex, p.ey, -26); lenLab(ctx, '30 cm', p.ex, p.ey, p.tx, p.ty, -26);
    // curved torque arrow at the shoulder (anticlockwise, holding the arm up), and the dial
    ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, sy, 34, 0.5, -1.9, true); ctx.stroke(); const ea = -1.9; arrow(ctx, sx + 34 * Math.cos(ea + 0.3), sy + 34 * Math.sin(ea + 0.3), sx + 34 * Math.cos(ea), sy + 34 * Math.sin(ea), VIO, 3);
    txt(ctx, 'τ', sx - 52, sy - 22, VIO, 20);
    const cx = 590, cy = 420, R = 70; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R + 8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    const dA = k => Math.PI + 0.3 + Math.max(0, Math.min(40, k)) / 40 * (Math.PI - 0.6);
    for (let k = 0; k <= 40; k += 5) { const a = dA(k), r0 = k % 10 ? R - 8 : R - 14; line(ctx, cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), DARK, 2);
      if (!(k % 10)) txt(ctx, String(k), cx + (R - 28) * Math.cos(a), cy + (R - 28) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const na = dA(v); line(ctx, cx, cy, cx + (R - 10) * Math.cos(na), cy + (R - 10) * Math.sin(na), VIO, 4); dot(ctx, cx, cy, VIO, 6);
    txt(ctx, 'N·m', cx, cy + 28, SOFT, 15, 'center');
    data(ctx, ['m = 2 kg', 'g = 10 m/s²']); };

  // R6: motor → gearbox → shoulder joint; the input shaft turns at a steady speed, the output at (input ÷ ratio)
  const r6 = (ctx, v) => { const t = now(), w = 3.2, ratio = Math.max(1, v), y = 330;
    floorLine(ctx, FL);
    // motor
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 40, y - 45, 120, 90, 12); ctx.fill(); for (let k = 0; k < 6; k++) line(ctx, 56 + k * 18, y - 40, 56 + k * 18, y + 40, '#6b7184', 3);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 60, y + 45, 80, 14, 4); ctx.fill(); ctx.strokeStyle = CABLE; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(60, y - 45); ctx.quadraticCurveTo(40, y - 90, 20, y - 92); ctx.stroke();
    flow(ctx, [[20, y - 92], [44, y - 82], [60, y - 45]], 22);
    // input shaft and a disc showing its turning
    line(ctx, 160, y, 250, y, STEEL, 10); const ai = -t * w;
    circ(ctx, 205, y, 26, '#e8ebf3', DARK, 2.5); line(ctx, 205, y, 205 + 22 * Math.cos(ai), y + 22 * Math.sin(ai), RED, 3.5); dot(ctx, 205, y, DARK, 4);
    // gearbox casing with a cut-away hint of gears inside (drawn still: the box hides the stages)
    ctx.fillStyle = '#dfe3ec'; U.rr(ctx, 250, y - 90, 170, 180, 16); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 268, y - 72, 134, 144, 10); ctx.fill();
    const gear = (x, yy, r, n, col) => { ctx.fillStyle = col; ctx.beginPath(); for (let k = 0; k < n * 2; k++) { const a = k / (n * 2) * TAU, rr = k % 2 ? r : r + 5; ctx.lineTo(x + rr * Math.cos(a), yy + rr * Math.sin(a)); } ctx.closePath(); ctx.fill(); circ(ctx, x, yy, 4, DARK); };
    gear(300, y + 22, 14, 8, '#9aa1b2'); gear(345, y - 8, 36, 20, '#b5bccb'); gear(345, y - 8, 12, 7, '#8a91a3'); gear(372, y + 36, 26, 14, '#a3aabb');
    fitTxt(ctx, T('gearbox'), 335, y - 98, DARK, 16, 'center', 170); txt(ctx, '? : 1', 335, y + 112, RED, 20, 'center');
    // output shaft to the shoulder joint, turning ratio times slower
    line(ctx, 420, y, 500, y, STEEL, 16); const ao = -t * w / ratio;
    circ(ctx, 520, y, 46, JOINT); circ(ctx, 520, y, 34, STEEL); line(ctx, 520, y, 520 + 40 * Math.cos(ao), y + 40 * Math.sin(ao), ARM, 7); dot(ctx, 520, y, JOINT, 6);
    fitTxt(ctx, T('motor'), 100, y + 84, DARK, 16, 'center', 120); fitTxt(ctx, T('shoulder'), 520, y + 72, DARK, 16, 'center', 140);
    // torques: small in, large needed out
    txt(ctx, '0.5 N·m', 205, y - 46, VIO, 17, 'center'); txt(ctx, '14 N·m', 520, y - 62, VIO, 17, 'center');
    data(ctx, [T('motor') + ': 0.5 N·m', T('needed') + ': 14 N·m'], 706, 236, VIO, 18); };

  // R7: the encoder on the shoulder joint, and a zoomed view of the tip moving one count at a time (tick spacing = the student's step)
  const r7 = (ctx, v) => { const t = now(), sx = 110, sy = 250, S = 3.5, a = 0.05 * Math.sin(t * 0.5);
    floorLine(ctx, FL); controller(ctx, sx, FL); pedestal(ctx, sx, sy, FL);
    const p = arm(ctx, sx, sy, a, a, S, { w:16 });
    lenLab(ctx, '0.7 m', sx, sy, p.tx, p.ty, 34, DARK);
    // encoder disc (enlarged) beside the shoulder: slits turn with the joint
    const ex = 470, ey = 190, R = 54; dash(ctx, sx, sy, ex - R - 6, ey + 12, '#9aa0b5', 1.5, [4, 4]);
    circ(ctx, ex, ey, R + 6, '#2f3445'); circ(ctx, ex, ey, R, '#e9edf5');
    for (let k = 0; k < 64; k++) { const q = -a * 20 + k / 64 * TAU; line(ctx, ex + (R - 14) * Math.cos(q), ey + (R - 14) * Math.sin(q), ex + (R - 3) * Math.cos(q), ey + (R - 3) * Math.sin(q), '#2f3445', 2); }
    circ(ctx, ex, ey, R - 18, '#cfd5e2'); dot(ctx, ex, ey, JOINT, 6);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, ex - 9, ey - R - 18, 18, 26, 4); ctx.fill(); dot(ctx, ex, ey - R + 6, 'rgba(255,90,60,.8)', 3);
    tag(ctx, 'encoder', ex + R + 4, ey - 10, 560, 150, 'r');
    // zoom on the tip: the tip steps from tick to tick, one count every 0.8 s
    const zx = 330, zy = 330, zw = 330, zh = 110, ppm = 60, gap = Math.max(4, Math.max(0, v) * ppm);
    dash(ctx, p.tx + 26, p.ty + 10, zx + 40, zy, '#9aa0b5', 1.5, [4, 4]);
    ctx.fillStyle = '#fff'; U.rr(ctx, zx, zy, zw, zh, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(zx + 4, zy + 4, zw - 8, zh - 8); ctx.clip();
    const by = zy + 62; line(ctx, zx, by, zx + zw, by, '#b8bdca', 2);
    const n = Math.floor(zw / gap) + 2; for (let k = 0; k < n; k++) line(ctx, zx + 20 + k * gap, by - 12, zx + 20 + k * gap, by + 12, DARK, 2);
    const m = Math.max(1, Math.min(4, Math.floor((zw - 40) / gap) + 1)), step = Math.floor(t / 0.8), f = Math.min(1, (t / 0.8 - step) * 3), sm = f * f * (3 - 2 * f), cnt = mod(step, m);
    dot(ctx, zx + 20 + (cnt < m - 1 ? cnt + sm : cnt) * gap, by, VIO, 8);
    if (gap > 24) { arrow(ctx, zx + 20 + gap / 2, by + 28, zx + 22, by + 28, SOFT, 1.5); arrow(ctx, zx + 20 + gap / 2, by + 28, zx + 18 + gap, by + 28, SOFT, 1.5); }
    ctx.restore();
    fitTxt(ctx, T('one count'), zx + 16, zy + 24, SOFT, 14, 'left', 200);
    data(ctx, ['4096 ' + T('counts per turn')]); };

  // R8: a cobot moving parts between two trays on a bench, a worker beside it and a light curtain at the cell edge
  const r8 = ctx => { const t = now(), sx = 400, sy = 290, S = 3.2, bench = 380;
    ctx.fillStyle = '#d8c4a0'; U.rr(ctx, 30, bench, 470, 16, 4); ctx.fill(); ctx.fillStyle = '#b89a64'; ctx.fillRect(50, bench + 16, 12, 84); ctx.fillRect(468, bench + 16, 12, 84); floorLine(ctx, FL, 20, 510);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, sx - 20, sy, 40, bench - sy, 6); ctx.fill();
    // trays
    [[200, '#5fa8e0'], [320, '#7dc27a']].forEach(([x, c]) => { ctx.fillStyle = '#9aa1b2'; U.rr(ctx, x - 34, bench - 14, 68, 14, 3); ctx.fill(); for (let k = 0; k < 3; k++) { ctx.fillStyle = c; U.rr(ctx, x - 26 + k * 19, bench - 24, 14, 10, 2); ctx.fill(); } });
    // the tip glides between the trays along an arch (slow, smooth); inverse kinematics with the elbow up (targets are all left of the base)
    const ph = 0.5 - 0.5 * Math.cos(t * 0.7), tx = 210 + 110 * ph, ty = bench - 40 - 60 * Math.sin(Math.PI * ph);
    const dx = (tx - sx) / S, dy = (sy - ty) / S, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy)), c = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2), q = Math.acos(Math.max(-1, Math.min(1, c)));
    const a1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(q), L1 + L2 * Math.cos(q)), a2 = a1 + q;
    arm(ctx, sx, sy, a1, a2, S, { w:13, gs:0.7, open:0.35 });
    // worker (simple figure) at the left end of the bench
    const wx = 92; circ(ctx, wx, 232, 20, '#e7b58f'); ctx.fillStyle = '#3d74b8'; U.rr(ctx, wx - 26, 256, 52, 120, 16); ctx.fill();
    ctx.fillStyle = '#f2c14e'; U.rr(ctx, wx - 24, 210, 48, 14, 6); ctx.fill(); line(ctx, wx + 18, 280, wx + 64, bench - 8, '#3d74b8', 12); circ(ctx, wx + 66, bench - 8, 7, '#e7b58f');
    // light curtain: two posts with beams across the open side of the cell
    const lx0 = 448, lx1 = 494; [lx0, lx1].forEach(x => { ctx.fillStyle = '#2f3445'; U.rr(ctx, x - 5, 170, 10, bench - 170, 3); ctx.fill(); });
    ctx.strokeStyle = 'rgba(230,70,60,.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -now() * 12;
    for (let y = 186; y < bench - 6; y += 18) { ctx.beginPath(); ctx.moveTo(lx0 + 5, y); ctx.lineTo(lx1 - 5, y); ctx.stroke(); } ctx.setLineDash([]); ctx.lineDashOffset = 0;
    tag(ctx, 'cobot', sx - 6, sy + 60, 300, 506, 'r'); tag(ctx, 'worker', wx, 210, 64, 184, 'r'); tag(ctx, 'light curtain', lx0, 172, 410, 136, 'l', 140); };

  /* ================= H163 · Robot arms ================= */
  G('w-ai')('H163', 'hsarm', '🦾', 'Robot Arm Reach', 'Robot Arms: reach = L₁ + L₂, τ = F × d, step = 2πr ÷ counts',
    'A robot arm is a chain of stiff links joined by motor-driven joints. <b>Forward kinematics</b> works out where the gripper is from the link lengths and the joint angles, using right-angled triangles: a link of length L tilted at angle θ rises L sin θ and reaches out L cos θ. Turning both joints sweeps the gripper over a <b>workspace</b> shaped like a ring around the shoulder. To hold a load still, the shoulder must give a <b>torque</b> τ = F × d, where d is the horizontal distance from the joint to the load. Small electric motors spin fast but are weak, so a <b>gearbox</b> trades speed for torque: a ratio of n : 1 gives about n times the torque at n times less speed. An <b>encoder</b> counts tiny steps of each joint, and the farther the tip is from the joint, the bigger each step becomes at the tip. Robots that work beside people, called <b>cobots</b>, are designed to move gently and to stop when they touch something.',
    'max reach = L₁ + L₂      min reach = L₁ − L₂      height = L sin θ      d = √(x² + y²)      τ = mgd      ratio = τ needed ÷ τ motor      tip step = 2πr ÷ counts',
    'Draw the arm as straight lines and look for a straight line or a right-angled triangle. For torque use the horizontal distance from the joint to the load, in metres, and g = 10 m/s².',
    'Hold a full water bottle close to your shoulder, then at arm\'s length: the same weight feels much heavier far out, because the torque at your shoulder grows with the distance. Stand by a wall and mark the farthest and the closest points your fist can reach with your shoulder fixed.',
    [ pic('Full reach', 'A robot arm has an upper arm (shoulder to elbow) of <b>40 cm</b> and a forearm (elbow to gripper) of <b>30 cm</b>. Both joints can turn freely. What is the <b>farthest</b> the gripper can reach from the shoulder?', 70, [0, 100, 1, 'arm reach (cm)'],
        'The gripper is farthest when the arm is straight and the two links point the same way: 40 + 30 = 70 cm. The outer edge of the workspace is a circle of radius 70 cm around the shoulder.', r1),
      pic('Folded back', 'The same arm (links <b>40 cm</b> and <b>30 cm</b>) bends its elbow all the way back, so the forearm lies along the upper arm. What is the <b>closest</b> the gripper can get to the shoulder?', 10, [0, 70, 1, 'closest reach (cm)'],
        'Folded back, the forearm points the opposite way: 40 − 30 = 10 cm. The gripper can never come closer than 10 cm, so the workspace is a ring from 10 cm to 70 cm around the shoulder.', r2),
      pic('Lift the arm', 'The arm is held <b>straight</b> (links 40 cm and 30 cm in one line) and the shoulder lifts it <b>30°</b> above the horizontal. How high is the gripper above the shoulder? (sin 30° = 0.5)', 35, [0, 70, 1, 'gripper height (cm)'],
        'The straight arm is 40 + 30 = 70 cm long. Height = 70 × sin 30° = 70 × 0.5 = 35 cm above the shoulder.', r3),
      pic('Elbow at 90°', 'Now the upper arm (<b>40 cm</b>) points straight out level and the elbow is bent <b>90°</b>, so the forearm (<b>30 cm</b>) points straight up. How far is the gripper from the shoulder?', 50, [0, 80, 1, 'gripper distance (cm)'],
        'The links make a right angle at the elbow, so by Pythagoras d = √(40² + 30²) = √(1600 + 900) = √2500 = 50 cm.', r4),
      pic('Hold the load', 'The straight arm (links 40 cm and 30 cm) is held out <b>level</b> with a <b>2 kg</b> load hanging from the gripper. Ignoring the arm\'s own weight, what torque must the shoulder give to hold it still? (g = 10 m/s²)', 14, [0, 40, 0.5, 'shoulder torque (N·m)'],
        'Weight F = mg = 2 × 10 = 20 N. Its horizontal distance from the shoulder is d = 0.4 + 0.3 = 0.7 m. Torque τ = F × d = 20 × 0.7 = 14 N·m.', r5),
      pic('Pick a gearbox', 'The shoulder must give <b>14 N·m</b>, but its motor gives only <b>0.5 N·m</b>. A gearbox multiplies the torque by its gear ratio. What gear ratio is needed? (ignore friction losses)', 28, [1, 60, 1, 'gear ratio (: 1)'],
        'Ratio = torque needed ÷ motor torque = 14 ÷ 0.5 = 28, a 28 : 1 gearbox. The price is speed: the shoulder turns 28 times slower than the motor.', r6),
      pic('Smallest step', 'An encoder on the shoulder joint counts <b>4096</b> steps in one full turn. The gripper tip is <b>0.7 m</b> from the shoulder. How far does the tip move for <b>one count</b>, in mm, to 2 decimal places?', 1.07, [0, 3, 0.01, 'tip step (mm)'],
        'In one turn the tip goes round a circle of 2π × 700 ≈ 4398 mm. One count moves it 4398 ÷ 4096 ≈ 1.07 mm. A tip farther out, or fewer counts, would make each step bigger.', r7),
      chp('Working beside people', 'A <b>cobot</b> (collaborative robot) works at a bench right next to a person, with no cage around it. Which design idea keeps the person safe?', ['Run at full speed to finish sooner', 'Grip harder so parts never drop', 'Limit speed and force; stop on contact', 'Trust the worker to keep clear'], 3,
        'Cobots move slowly, limit the force they can push with, sense a bump and stop at once, and a light curtain stops the arm when someone reaches into its space. Speed, grip or trust alone protects no one.', r8) ]);
})();

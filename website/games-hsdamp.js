/* ================= HIGH SCHOOL · Physics · Oscillations (syllabus topic H161) =================
   Damping & resonance: a mass on a vertical spring with its reference circle (speed and acceleration at a point),
   the same mass swinging in a pot of oil (the amplitude dies away), a swing, a motor-driven spring with its
   resonance curve, and a car's spring and shock absorber. Diagrams only.
   Eight rounds: ω = √(k/m), v_max = ωA, v = ω√(A² − x²), a_max = ω²A, amplitude halving, pushing a swing,
   how damping changes the resonance peak, and why shock absorbers are set near critical damping.
   (Basic SHM is taught by the shm and hsshm games.) Placed in Physics → Oscillations. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Grade 11 · Oscillations';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#5b6378', OIL = 'rgba(214,170,60,.42)', MASS = '#e0873a';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const dash = (ctx, x0, y0, x1, y1, col = SOFT, lw = 1.5) => { ctx.setLineDash([6, 5]); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a vertical zig-zag spring from y1 down to y2
  const spring = (ctx, x, y1, y2, col = STEEL, n = 11, wid = 13) => { const L = y2 - y1, e = Math.min(12, Math.abs(L) * 0.12);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y1 + e);
    for (let i = 0; i < n; i++) ctx.lineTo(x + (i % 2 ? -wid : wid), y1 + e + (L - 2 * e) * (i + 0.5) / n);
    ctx.lineTo(x, y2 - e); ctx.lineTo(x, y2); ctx.stroke(); };
  const ceiling = (ctx, x0, x1, y) => { ctx.fillStyle = '#d9d2ee'; ctx.fillRect(x0, y - 14, x1 - x0, 14); for (let x = x0; x < x1; x += 12) line(ctx, x, y, x + 10, y - 13, '#7b6aa8', 1.5); line(ctx, x0, y, x1, y, INK, 3); };
  const block = (ctx, x, y, w, h, s, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = MASS; U.rr(ctx, x - w / 2, y - h / 2, w, h, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    if (s) txt(ctx, s, x, y + 6, '#fff', 15, 'center'); ctx.restore(); };
  const data = (ctx, list, x = 720, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the spring oscillator of rounds 1–4 (scale 450 px per metre: A = 0.2 m is 90 px) ----
     the animation runs at a slow, fixed rate for every slider value (it never matches the real ω). */
  const OX = 160, TOP = 128, MID = 300, PX = 450, AP = 0.2 * PX, SLOW = TAU / 3.2;
  const phase = () => now() * SLOW;                    // angle on the reference circle
  const yAt = th => MID + AP * Math.sin(th);            // the mass (downward is +x)
  const rig = (ctx, ym, lab = '0.5 kg', alpha = 1) => { if (alpha === 1) { ceiling(ctx, OX - 70, OX + 70, TOP); spring(ctx, OX, TOP, ym - 25); } block(ctx, OX, ym, 70, 50, lab, alpha); };
  const ruler = (ctx, marks) => { const x = 240; line(ctx, x, MID - AP - 8, x, MID + AP + 8, SOFT, 2);
    marks.forEach(([m, s, col]) => { const y = MID + m * PX; line(ctx, x - 7, y, x + 7, y, col || SOFT, 2); txt(ctx, s, x + 12, y + 5, col || SOFT, 14); });
    dash(ctx, OX - 70, MID, x - 8, MID, '#a7b0c4'); };
  // reference circle: a point going round at the same (slowed) rate; the mass is its projection
  const RCX = 500;
  const refc = (ctx, th, solidLink = true) => { circ(ctx, RCX, MID, AP, null, '#b8bfd2', 2); dot(ctx, RCX, MID, SOFT, 3);
    const px = RCX - AP * Math.cos(th), py = yAt(th); if (solidLink) dash(ctx, OX + 36, py, px, py, '#c3a3e8', 1.5); circ(ctx, px, py, 7, BLU, '#fff', 2); return [px, py]; };
  const slowNote = (ctx, y = 500) => txt(ctx, T('animation slowed down'), 20, y, SOFT, 14);

  /* R1: ω from k and m. The mass bobs (slowed); the x–t graph is drawn for the ω on the slider */
  const r1 = (ctx, v) => { const ym = yAt(phase()); rig(ctx, ym); txt(ctx, 'k', OX + 20, (TOP + ym - 25) / 2 + 5, STEEL, 18); slowNote(ctx);
    data(ctx, ['m = 0.5 kg', 'k = 50 N/m']);
    const gx = 330, gy = 380, gw = 560, amp = 55; line(ctx, gx, gy, gx + gw + 12, gy, SOFT, 2); line(ctx, gx, gy - amp - 14, gx, gy + amp + 14, SOFT, 2);
    [0, 1, 2].forEach(s => { const X = gx + s / 2 * gw; line(ctx, X, gy - 5, X, gy + 5, SOFT, 2); txt(ctx, String(s), X, gy + amp + 26, SOFT, 14, 'center'); });
    txt(ctx, 't (s)', gx + gw + 16, gy + 5, SOFT, 15); txt(ctx, 'x', gx - 18, gy - amp, SOFT, 16);
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 500; i++) { const t = i / 500 * 2, X = gx + t / 2 * gw, Y = gy - amp * Math.cos(Math.max(0, v) * t); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
    txt(ctx, 'x = A cos ωt', gx + 10, gy - amp - 22, BLU, 16); };

  /* R2: v_max. The point on the reference circle carries a velocity arrow of the slider's length;
     the mass carries the vertical part of it (its own velocity), honest for every slider value */
  const r2 = (ctx, v) => { const th = phase(), ym = yAt(th); rig(ctx, ym); ruler(ctx, [[-0.2, '0.2 m'], [0, '0'], [0.2, '0.2 m']]); slowNote(ctx);
    const [px, py] = refc(ctx, th), L = Math.max(0, v) * 40;
    // circle point moves clockwise on screen as drawn here: velocity = d/dth of (−AP cos, AP sin) → (sin, cos)
    const ux = Math.sin(th), uy = Math.cos(th); if (L > 2) arrow(ctx, px, py, px + ux * L, py + uy * L, RED, 3.5);
    if (Math.abs(uy) * L > 3) arrow(ctx, OX + 48, ym, OX + 48, ym + uy * L, RED, 3.5);
    txt(ctx, 'v', OX + 58, ym + uy * L / 2 + 5, RED, 16);
    data(ctx, ['A = 0.2 m', 'ω = 10 rad/s']); };

  /* R3: speed at x = 0.12 m. The mass is shown passing x = 0.12 m with a speed arrow of the slider's length;
     a faint copy keeps bobbing (slowed) and the reference-circle point keeps turning */
  const r3 = (ctx, v) => { const th = phase(), yg = yAt(th), y0 = MID + 0.12 * PX; ceiling(ctx, OX - 70, OX + 70, TOP); spring(ctx, OX, TOP, y0 - 25);
    block(ctx, OX, yg, 70, 50, '', 0.22); block(ctx, OX, y0, 70, 50, '0.5 kg');
    ruler(ctx, [[-0.2, '0.2 m'], [0, '0'], [0.12, '0.12 m', VIO], [0.2, '0.2 m']]); slowNote(ctx);
    refc(ctx, th, false); dash(ctx, RCX - AP - 20, y0, RCX + AP + 20, y0, '#c3a3e8', 1.5);
    const L = Math.max(0, v) * 40; if (L > 2) arrow(ctx, OX + 48, y0, OX + 48, y0 - L, RED, 3.5); txt(ctx, 'v', OX + 58, y0 - L / 2 + 5, RED, 16);
    data(ctx, ['A = 0.2 m', 'ω = 10 rad/s', 'x = 0.12 m']); };

  /* R4: a_max at the turning point. The frozen mass at x = +A has an upward arrow of the slider's length;
     the reference-circle point carries the centripetal arrow of the same length, the faint mass its vertical part */
  const r4 = (ctx, v) => { const th = phase(), yg = yAt(th), y0 = MID + AP; ceiling(ctx, OX - 70, OX + 70, TOP); spring(ctx, OX, TOP, y0 - 25);
    block(ctx, OX, yg, 70, 50, '', 0.22); block(ctx, OX, y0, 70, 50, '0.5 kg');
    ruler(ctx, [[-0.2, '0.2 m'], [0, '0'], [0.2, '0.2 m', VIO]]); slowNote(ctx);
    const [px, py] = refc(ctx, th, false), L = Math.max(0, v) * 4.5, ux = (RCX - px) / AP, uy = (MID - py) / AP;
    if (L > 2) arrow(ctx, px, py, px + ux * L, py + uy * L, GRN, 3.5);
    if (L > 2) arrow(ctx, OX + 48, y0, OX + 48, y0 - L, GRN, 3.5); txt(ctx, 'a', OX + 58, y0 - L / 2 + 5, GRN, 16);
    data(ctx, ['A = 0.2 m', 'ω = 10 rad/s']); };

  /* R5: the mass swings in a pot of oil; the graph shows the first 3 s (20 cm halving to 10 cm), then a gap to 9 s.
     A dot runs along the drawn 3 s and the mass follows it (a fresh pull every loop); the slider sets the bar at 9 s */
  const DP = 0.75, xd = t => 20 * Math.pow(0.5, t / 3) * Math.cos(TAU * t / DP);
  const r5 = (ctx, v) => { const t = (now() / 2) % 3, MY = 230, S = 2.5, e = Math.min(1, Math.max(0, (t - 2.75) / 0.25)), q = e * e * (3 - 2 * e);
    const ym = MY - S * (xd(t) * (1 - q) + 20 * q);   // in the last moment of each loop the mass is pulled smoothly back to 20 cm
    ceiling(ctx, 100, 240, TOP); spring(ctx, 170, TOP, ym - 22);
    // pot of oil and the paddle on a rod under the mass
    ctx.fillStyle = OIL; ctx.fillRect(104, 312, 132, 166); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(100, 298); ctx.lineTo(100, 480); ctx.lineTo(240, 480); ctx.lineTo(240, 298); ctx.stroke();
    line(ctx, 104, 312, 236, 312, '#b58a2a', 2); line(ctx, 170, ym, 170, ym + 142, STEEL, 4); ctx.fillStyle = STEEL; U.rr(ctx, 136, ym + 138, 68, 9, 3); ctx.fill();
    block(ctx, 170, ym, 64, 44, '');
    txt(ctx, T('oil'), 228, 470, '#8a6a1a', 14, 'right');
    // the x–t graph
    const gx = 300, gy = 380, sx = 64, sy = 4.5; line(ctx, gx, gy, gx + 9 * sx + 20, gy, SOFT, 2); line(ctx, gx, gy - 20 * sy - 14, gx, gy + 20 * sy + 10, SOFT, 2);
    [0, 3, 6, 9].forEach(s => { const X = gx + s * sx; line(ctx, X, gy - 5, X, gy + 5, SOFT, 2); txt(ctx, String(s), X, gy + 22, SOFT, 14, 'center'); });
    [[20, '20'], [10, '10'], [-10, '−10'], [-20, '−20']].forEach(([c, s]) => { line(ctx, gx - 5, gy - c * sy, gx + 5, gy - c * sy, SOFT, 2); txt(ctx, s, gx - 9, gy - c * sy + 5, SOFT, 13, 'right'); });
    txt(ctx, 't (s)', gx + 9 * sx + 4, gy + 42, SOFT, 15, 'center'); txt(ctx, 'x (cm)', gx + 8, gy - 20 * sy - 18, SOFT, 15);
    ctx.setLineDash([5, 5]); ctx.strokeStyle = '#c3a3e8'; ctx.lineWidth = 2; [1, -1].forEach(sg => { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const tt = i / 20; const Y = gy - sg * sy * 20 * Math.pow(0.5, tt / 3); i ? ctx.lineTo(gx + tt * sx, Y) : ctx.moveTo(gx + tt * sx, Y); } ctx.stroke(); }); ctx.setLineDash([]);
    ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 300; i++) { const tt = i / 100, X = gx + tt * sx, Y = gy - sy * xd(tt); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
    circ(ctx, gx + t * sx, gy - sy * xd(t), 6, ORG, '#fff', 2);
    txt(ctx, '?', gx + 6 * sx, gy - 40, SOFT, 26, 'center');
    // the slider's amplitude at t = 9 s
    const X9 = gx + 9 * sx, h = Math.max(0, v) * sy; if (h > 1) { line(ctx, X9, gy, X9, gy - h, VIO, 4); line(ctx, X9 - 10, gy - h, X9 + 10, gy - h, VIO, 3); } dot(ctx, X9, gy, VIO, 4); };

  /* ---- choice rounds: picture on the left, options on the right ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    // one font size for all four boxes (from the longest option), so no option stands out
    r._d = (ctx, v, rr, p) => { draw(ctx); const n = Math.max(...opts.map(o => T(o).length)), size = n > 40 ? 15 : n > 30 ? 17 : 20; opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size, color:on ? '#fff' : INK }); }); };
    return r; };

  /* R6: a swing on its frame, swinging freely at its own rate; one push arrow (static) */
  const r6 = ctx => { const px = 260, py = 140, L = 240, th = 0.36 * Math.sin(TAU * now() / 2.8);
    // frame
    line(ctx, 110, 140, 410, 140, '#7b6aa8', 8); line(ctx, 130, 140, 80, 480, '#7b6aa8', 7); line(ctx, 130, 140, 180, 480, '#7b6aa8', 7); line(ctx, 390, 140, 340, 480, '#7b6aa8', 7); line(ctx, 390, 140, 440, 480, '#7b6aa8', 7);
    line(ctx, 40, 482, 480, 482, SOFT, 3);
    // path of the seat
    ctx.setLineDash([6, 6]); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, L, Math.PI / 2 - 0.42, Math.PI / 2 + 0.42); ctx.stroke(); ctx.setLineDash([]);
    const sx = px + L * Math.sin(th), sy = py + L * Math.cos(th), ex = Math.cos(th), ey = -Math.sin(th);
    line(ctx, px - 30, py, sx - 30 * ex, sy - 30 * ey, STEEL, 3); line(ctx, px + 30, py, sx + 30 * ex, sy + 30 * ey, STEEL, 3); dot(ctx, px - 30, py, INK, 5); dot(ctx, px + 30, py, INK, 5);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(-th); ctx.fillStyle = '#a8742a'; U.rr(ctx, -40, -6, 80, 14, 4); ctx.fill(); ctx.restore();
    // a push, shown once beside the seat's left turning point
    const lx = px + L * Math.sin(-0.36), ly = py + L * Math.cos(-0.36); arrow(ctx, lx - 110, ly - 2, lx - 52, ly - 2, RED, 4); txt(ctx, 'F', lx - 92, ly - 14, RED, 18, 'center'); };

  /* R7: a motor shakes the top of a spring while its frequency sweeps slowly up and down;
     the mass swings with the amplitude the light-damping curve gives (the heavy-damping curve is not drawn) */
  const Z = 0.1, gain = r => 1 / Math.sqrt((1 - r * r) * (1 - r * r) + (2 * Z * r) * (2 * Z * r));
  const F0 = 0.7, SW = 16;   // on-screen natural frequency (Hz) and sweep period (s)
  const r7 = ctx => { const t = now(), r = 1.05 + 0.75 * Math.sin(TAU * t / SW);
    const ph = TAU * F0 * (1.05 * t - 0.75 * SW / TAU * Math.cos(TAU * t / SW)), lag = Math.atan2(2 * Z * r, 1 - r * r);
    // motor and crank
    const mx = 100, my = 160, cr = 9, cy = 205 + cr * Math.sin(ph); // a slotted yoke turns the crank's turning into up-and-down motion
    ctx.fillStyle = '#7d8496'; U.rr(ctx, mx - 36, my - 30, 72, 60, 8); ctx.fill(); circ(ctx, mx, my, 20, '#c9cfdc', INK, 2);
    const kx = mx + cr * Math.cos(ph), ky = my + cr * Math.sin(ph); line(ctx, mx, my, kx, ky, INK, 3); dot(ctx, kx, ky, RED, 5);
    line(ctx, mx - 16, ky, mx + 16, ky, '#3f4456', 4); line(ctx, mx, ky, mx, cy, INK, 3);
    txt(ctx, T('motor'), mx, my - 40, SOFT, 14, 'center');
    ctx.fillStyle = INK; ctx.fillRect(mx - 22, cy - 3, 44, 6);
    const ym = 350 + 8 * gain(r) * Math.sin(ph - lag); spring(ctx, mx, cy, ym - 20, STEEL, 10, 11); block(ctx, mx, ym, 56, 40, '');
    // amplitude–frequency graph
    const gx = 200, gy = 460, gw = 280, gh = 270, sxp = gw / 2, syp = (gh - 20) / gain(Math.sqrt(1 - 2 * Z * Z));
    line(ctx, gx, gy, gx + gw + 10, gy, SOFT, 2); line(ctx, gx, gy, gx, gy - gh - 10, SOFT, 2); txt(ctx, 'f', gx + gw + 16, gy + 5, SOFT, 17); txt(ctx, 'A', gx - 18, gy - gh, SOFT, 17);
    line(ctx, gx + sxp, gy - 5, gx + sxp, gy + 5, SOFT, 2); txt(ctx, 'f₀', gx + sxp, gy + 24, INK, 16, 'center'); dash(ctx, gx + sxp, gy, gx + sxp, gy - gh, '#c3c8d6');
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const q = i / 100, X = gx + q * sxp, Y = gy - syp * gain(q); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
    txt(ctx, T('light damping'), gx + sxp + 28, gy - gh + 28, BLU, 14);
    const X = gx + r * sxp, Y = gy - syp * gain(r); dash(ctx, X, gy, X, Y, ORG, 2); circ(ctx, X, Y, 6, ORG, '#fff', 2); };

  /* R8: a quarter-car: body, spring, shock absorber (cut open: piston with holes in oil), wheel on a bumpy road.
     The road scrolls; the wheel follows it and the shock absorber's cylinder slides along the piston */
  const bump = u => { const s = ((u % 340) + 340) % 340; return s < 90 ? 20 * (1 - Math.cos(TAU * s / 90)) / 2 : 0; };
  const r8 = ctx => { const t = now(), off = t * 70, wx = 260, h = bump(wx + off), wy = 412 - h;
    // road
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 30; x <= 490; x += 5) { const y = 460 - bump(x + off); x > 30 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    ctx.fillStyle = '#e8e4f2'; ctx.beginPath(); for (let x = 30; x <= 490; x += 5) ctx.lineTo(x, 460 - bump(x + off)); ctx.lineTo(490, 500); ctx.lineTo(30, 500); ctx.closePath(); ctx.fill();
    // car body (held level in this diagram)
    ctx.fillStyle = '#cfd8ef'; U.rr(ctx, 90, 170, 340, 70, 16); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#f4f6fb'; U.rr(ctx, 150, 128, 200, 46, 12); ctx.fill(); ctx.stroke(); line(ctx, 250, 130, 250, 172, INK, 2);
    // wheel and axle arm
    circ(ctx, wx, wy, 46, '#3f4456'); circ(ctx, wx, wy, 20, '#c9cfdc', INK, 2); const sp = off / 46; for (let k = 0; k < 4; k++) { const a = sp + k * TAU / 4; line(ctx, wx, wy, wx + 18 * Math.cos(a), wy + 18 * Math.sin(a), INK, 2); }
    ctx.fillStyle = STEEL; ctx.fillRect(150, wy - 46 - 10, 220, 10); line(ctx, wx, wy, wx, wy - 50, STEEL, 6);
    const base = wy - 56;
    // spring (left)
    spring(ctx, 190, 240, base, STEEL, 9, 14); txt(ctx, T('spring'), 168, 300, SOFT, 14, 'right');
    // shock absorber (right): rod and piston fixed to the body, cylinder of oil fixed to the axle
    const cx = 330, top = base - 120, pis = 300; line(ctx, cx, 240, cx, pis, '#8a8fa8', 5);
    ctx.fillStyle = OIL; ctx.fillRect(cx - 17, top, 34, base - top); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.strokeRect(cx - 17, top, 34, base - top);
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 16, top + 1, 32, base - top - 2); ctx.clip();
    for (let k = 0; k < 14; k++) { const ox = cx - 9 + (k % 3) * 9, oy = top + ((k * 23 + h * 3.2) % (base - top)); dot(ctx, ox, oy, '#a8801e', 2.4); }
    ctx.restore();
    ctx.fillStyle = '#3f4456'; ctx.fillRect(cx - 15, pis - 4, 30, 8); dot(ctx, cx - 7, pis, '#f2d98a', 2); dot(ctx, cx + 7, pis, '#f2d98a', 2);
    txt(ctx, T('shock absorber'), cx + 26, 290, SOFT, 14); txt(ctx, T('oil'), cx + 26, base - 20, '#8a6a1a', 14); };

  /* ================= H161 · Damping and resonance ================= */
  G('osc')('H161', 'hsdamp', '🌉', 'Damping & Resonance', 'Speed, Damping & Resonance: v = ω√(A² − x²), a = −ω²x',
    'For a mass on a spring <b>ω = √(k/m)</b>: this is the <b>natural frequency</b> at which the system oscillates when it is left alone. The speed at displacement x is <b>v = ω√(A² − x²)</b>, largest at the rest position, and the acceleration <b>a = −ω²x</b> is largest at the turning points. Real oscillators lose energy to friction, air or oil: this <b>damping</b> makes the amplitude die away, often by the same fraction in equal times. A <b>driving force</b> that pushes again and again makes the system oscillate at the driving frequency instead. When the driving frequency is close to the natural frequency, every push adds energy and the amplitude grows large: <b>resonance</b>. More damping makes the resonance peak lower and wider, and moves it a little below the natural frequency. Car suspensions are set near <b>critical damping</b>, the amount that brings the body back to rest fastest without bouncing.',
    'ω = √(k/m)      v = ω√(A² − x²)      v_max = ωA      a = −ω²x      a_max = ω²A      A after n halvings = A₀ ÷ 2ⁿ      resonance: f_drive ≈ f₀',
    'Find ω = √(k/m) first, with k in N/m and m in kg, and keep lengths in metres. For damping, count how many halving times fit into the time, then halve that many times.',
    'Hang a small mass from a rubber band and move your hand up and down, slowly and then faster: at one rate the mass swings much more. Then let the mass hang in a cup of water and try again.',
    [ pic('Natural frequency', 'A <b>0.5 kg</b> mass hangs on a spring of stiffness <b>k = 50 N/m</b>. Set its natural angular frequency <b>ω = √(k/m)</b>.', 10, [0, 20, 0.5, 'angular frequency ω (rad/s)'],
        'ω = √(k/m) = √(50 ÷ 0.5) = √100 = 10 rad/s. That is f = ω ÷ 2π ≈ 1.6 oscillations every second, whatever the amplitude.', r1),
      pic('Top speed', 'The mass is pulled <b>0.2 m</b> below its rest position and let go, so A = 0.2 m and <b>ω = 10 rad/s</b>. Set its greatest speed <b>v_max = ωA</b>.', 2, [0, 4, 0.1, 'greatest speed v_max (m/s)'],
        'v_max = ωA = 10 × 0.2 = 2 m/s, reached each time the mass passes the rest position, where the net force on it is zero.', r2),
      pic('Speed at a point', 'With <b>A = 0.2 m</b> and <b>ω = 10 rad/s</b>, how fast is the mass moving as it passes <b>x = 0.12 m</b> from the rest position?', 1.6, [0, 4, 0.1, 'speed at x = 0.12 m (m/s)'],
        'v = ω√(A² − x²) = 10 × √(0.04 − 0.0144) = 10 × √0.0256 = 10 × 0.16 = 1.6 m/s, slower than at the rest position.', r3),
      pic('Greatest acceleration', 'The same mass (<b>A = 0.2 m</b>, <b>ω = 10 rad/s</b>) stops for an instant at the bottom of its swing. Set its greatest acceleration <b>a_max = ω²A</b>.', 20, [0, 40, 1, 'acceleration a_max (m/s²)'],
        'a_max = ω²A = 10² × 0.2 = 100 × 0.2 = 20 m/s², about 2 g, at the turning points, where the net force is largest. At the rest position a = 0.', r4),
      pic('Dying away', 'The mass now swings in a pot of <b>oil</b>. Its amplitude starts at <b>20 cm</b> and <b>halves every 3 s</b>. Set the amplitude after <b>9 s</b>.', 2.5, [0, 20, 0.5, 'amplitude after 9 s (cm)'],
        '9 s is 9 ÷ 3 = 3 halvings: 20 → 10 → 5 → 2.5 cm, so A = 20 ÷ 2³ = 20 ÷ 8 = 2.5 cm. The oil turns the energy into heat; the period stays almost the same.', r5),
      chp('Pushing a swing', 'You push a child on a swing, with pushes of the <b>same size</b> each time. How often should you push to make the swing go <b>highest</b>?', ['As often as you can, many times a swing', 'At its natural frequency, in step with it', 'At random moments, whenever ready', 'Any rate: only the push size matters'], 2,
        'Pushing once a swing, in step with its natural frequency, adds energy every cycle, so the amplitude keeps building: resonance. Pushes at other rates often meet the swing coming the wrong way and take energy out again.', r6),
      chp('Damping and the peak', 'A motor shakes the top of a spring at frequency f. The graph shows the amplitude with <b>light damping</b>: a tall peak near the natural frequency <b>f₀</b>. With <b>heavier damping</b>, how does the peak change?', ['Higher and narrower, still at f₀', 'Same height, moved well above f₀', 'Lower and wider, a little below f₀', 'No change: damping only slows free swings'], 3,
        'Damping takes energy out every cycle, so the amplitude cannot build as high: the peak is lower. The response is spread over a wider band of frequencies, and the peak moves a little below f₀. Dampers tame resonance in bridges, buildings and machines.', r7),
      chp('Shock absorbers', 'Each wheel of a car has a spring and a <b>shock absorber</b>, a piston pushed through oil. Engineers set the damping close to <b>critical damping</b>. Why?', ['The body keeps bouncing, for a softer ride', 'It makes the natural frequency match the bumps', 'The oil stores bump energy to give back later', 'The body settles fastest without bouncing'], 4,
        'With light damping the car would bounce up and down several times after each bump; with very heavy damping it would creep back slowly and pass the jolts on. Near critical damping it returns to rest in the shortest time without overshooting, and the oil turns the energy into heat.', r8) ]);
})();

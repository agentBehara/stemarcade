/* ================= HIGH SCHOOL · Real world · Radar scope (syllabus topic H89) =================
   Civil and air-traffic radar: a turning antenna on a lattice mast, a round scope (PPI) with a sweep line and fading
   phosphor, blips that light up as the sweep passes fixed scenario targets, and pulses that travel out and echo back.
   Eight rounds: range from a radio echo d = c·t/2, an ultrasonic hobby sensor, why radar uses radio but a classroom
   model uses ultrasound, x = r cos θ on the scope, sweep time from rpm, maximum unambiguous range c/(2·PRF),
   the Doppler shift of an approaching aircraft, and speed from a blip that moves between sweeps.
   Placed in Real World → Transport & Logistics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · Radar';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4a5163', SCR = '#0c2a1e', PH = '#5dff9a', RING = 'rgba(93,255,154,.33)', PTXT = 'rgba(170,255,205,.85)';
  const OUT = '#e3772c', ECHO = '#2f9f6b';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the sweep: one turn every SP seconds on screen, clockwise from north (screen angle) ---- */
  const SP = 4;
  const sweepA = () => -Math.PI / 2 + 0.9 + now() * TAU / SP;

  /* ---- the round scope (PPI). Blips are [fx, fy, size, base] in fractions of R, x to the right (east), y up (north).
     A blip is brightest just after the sweep has passed it and fades to `base` (it never disappears). ---- */
  const blipGlow = (cx, cy, bx, by, base = 0.3) => { let d = (sweepA() - Math.atan2(by - cy, bx - cx)) % TAU; if (d < 0) d += TAU; return base + (1 - base) * Math.exp(-d * 1.3); };
  const scope = (ctx, cx, cy, R, o = {}) => { const a = sweepA();
    circ(ctx, cx, cy, R + 11, '#3b4254', '#262b38', 3); circ(ctx, cx, cy, R, SCR);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    // fading phosphor behind the sweep line
    for (let i = 0; i < 26; i++) { const a1 = a - i * 0.06, a0 = a1 - 0.064; ctx.fillStyle = 'rgba(93,255,154,' + (0.28 * (1 - i / 26)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath(); ctx.fill(); }
    (o.rings || []).forEach(([f, s]) => { circ(ctx, cx, cy, R * f, null, RING, 1.5); if (s) txt(ctx, s, cx + 5, cy - R * f + 15, PTXT, 12); });
    for (let k = 0; k < 36; k++) { const b = k * TAU / 36, r0 = k % 3 ? R * 0.97 : R * 0.93; line(ctx, cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), cx + R * Math.cos(b), cy + R * Math.sin(b), RING, 2); }
    if (o.axes) { ctx.setLineDash([6, 6]); line(ctx, cx - R, cy, cx + R, cy, 'rgba(93,255,154,.45)', 1.5); line(ctx, cx, cy + R, cx, cy - R, 'rgba(93,255,154,.45)', 1.5); ctx.setLineDash([]); }
    if (o.ring != null) { ctx.setLineDash([8, 6]); circ(ctx, cx, cy, R * o.ring, null, OUT, 3); ctx.setLineDash([]); }
    (o.blips || []).forEach(([fx, fy, s = 6, base = 0.3]) => { const bx = cx + fx * R, by = cy - fy * R, g = blipGlow(cx, cy, bx, by, base);
      circ(ctx, bx, by, s * 2.3, 'rgba(120,255,170,' + (0.22 * g).toFixed(3) + ')'); circ(ctx, bx, by, s, 'rgba(205,255,220,' + g.toFixed(3) + ')'); });
    line(ctx, cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), PH, 2.5);
    ctx.restore(); dot(ctx, cx, cy, PH, 3); };

  /* ---- a radar antenna on a lattice mast; (x, y) is the top of the mast, H its height. The reflector turns with the sweep. ---- */
  const antenna = (ctx, x, y, s = 1, H = 100) => { const a = sweepA(), c = Math.cos(a), f = Math.sin(a);
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 5 * s, y); ctx.lineTo(x - 18 * s, y + H); ctx.moveTo(x + 5 * s, y); ctx.lineTo(x + 18 * s, y + H); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.beginPath(); for (let k = 0; k < 4; k++) { const y0 = y + H * k / 4, y1 = y + H * (k + 1) / 4, w0 = 5 * s + 13 * s * k / 4, w1 = 5 * s + 13 * s * (k + 1) / 4;
      ctx.moveTo(x - w0, y0); ctx.lineTo(x + w1, y1); ctx.moveTo(x + w0, y0); ctx.lineTo(x - w1, y1); } ctx.stroke();
    line(ctx, x - 26 * s, y + H, x + 26 * s, y + H, DARK, 4);
    ctx.fillStyle = DARK; U.rr(ctx, x - 6 * s, y - 9 * s, 12 * s, 11 * s, 2); ctx.fill();
    const w = 36 * s * Math.max(0.07, Math.abs(c)); ctx.fillStyle = f > 0 ? '#d3dbea' : '#8f98ab'; U.rr(ctx, x - w, y - 30 * s, 2 * w, 20 * s, 5 * s); ctx.fill();
    ctx.strokeStyle = '#3a4152'; ctx.lineWidth = 2; ctx.stroke(); line(ctx, x, y - 10 * s, x, y - 2 * s, DARK, 3 * s); };

  /* ---- a small airliner seen from the side; dir −1 points the nose left ---- */
  const plane = (ctx, x, y, s = 1, dir = -1) => { ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
    ctx.fillStyle = '#eef1f7'; ctx.strokeStyle = '#59607a'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(30, -3); ctx.quadraticCurveTo(38, 0, 30, 5); ctx.lineTo(-26, 5); ctx.lineTo(-34, -2); ctx.lineTo(-28, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b9c2d6'; ctx.beginPath(); ctx.moveTo(-22, -3); ctx.lineTo(-34, -18); ctx.lineTo(-27, -18); ctx.lineTo(-12, -3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, 2); ctx.lineTo(-10, 14); ctx.lineTo(-3, 14); ctx.lineTo(14, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#59607a'; for (let k = 0; k < 6; k++) ctx.fillRect(18 - k * 7, -1, 3, 2); ctx.restore(); };

  /* ---- a short burst of waves (a pulse) centred at x moving along y; dir +1 right, −1 left ---- */
  const burst = (ctx, x, y, dir, col, amp = 9, len = 34) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let i = 0; i <= len; i++) { const u = i / len, e = Math.sin(Math.PI * u), px = x + dir * (u - 0.5) * len; const py = y - amp * e * Math.sin(i * 1.1); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
  // a pulse going out from x0 to x1 and its echo coming back, one trip each per `per` seconds
  const trip = (ctx, x0, x1, y, per = 3, amp = 9) => { const p = (now() / per + 0.18) % 1;
    if (p < 0.5) burst(ctx, x0 + (x1 - x0) * (p / 0.5), y, 1, OUT, amp); else burst(ctx, x1 - (x1 - x0) * ((p - 0.5) / 0.5), y + 6, -1, ECHO, amp * 0.7); };

  /* ---- a ruler with numbered ticks from 0 to max ---- */
  const ruler = (ctx, x0, x1, y, max, step, unit, minor = 0) => { line(ctx, x0, y, x1, y, DARK, 2.5); const X = v => x0 + (x1 - x0) * v / max;
    if (minor) for (let v = 0; v <= max + 1e-9; v += minor) line(ctx, X(v), y, X(v), y + 6, '#9aa0b5', 1.5);
    for (let v = 0; v <= max + 1e-9; v += step) { line(ctx, X(v), y, X(v), y + 12, DARK, 2); txt(ctx, fmt(v), X(v), y + 30, SOFT, 13, 'center'); }
    txt(ctx, unit, x1 + 10, y + 5, SOFT, 14); return X; };

  /* ---- an A-scope style timing strip: a trace with spikes at the given times, and a moving time-base dot ---- */
  const strip = (ctx, x, y, w, h, tmax, step, unit, spikes) => { ctx.fillStyle = SCR; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = '#3b4254'; ctx.lineWidth = 3; ctx.stroke();
    const X = t => x + 16 + (w - 32) * t / tmax, base = y + h - 22, sh = (t, a) => { let s = 0; spikes.forEach(([ts, A]) => { s += A * Math.exp(-Math.pow((t - ts) / (tmax * 0.012), 2)); }); return s * a; };
    for (let t = 0; t <= tmax + 1e-9; t += step) { line(ctx, X(t), y + 10, X(t), base + 6, 'rgba(93,255,154,.18)', 1); txt(ctx, fmt(t), X(t), y + h + 20, SOFT, 13, 'center'); }
    txt(ctx, unit, x + w + 8, y + h + 20, SOFT, 13);
    ctx.strokeStyle = PH; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 200; i++) { const t = tmax * i / 200, py = base - sh(t, h - 40); i ? ctx.lineTo(X(t), py) : ctx.moveTo(X(t), py); } ctx.stroke();
    const u = ((now() / 2.5) % 1) * tmax; circ(ctx, X(u), base - sh(u, h - 40), 9, 'rgba(120,255,170,.25)'); dot(ctx, X(u), base - sh(u, h - 40), '#d8ffe6', 4); };

  // option text that always fits its box (W px wide): one line if it fits at 20 or 17 px, otherwise two lines, shrinking if needed
  const tw = (ctx, s, size) => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const optText = (ctx, s, x, y, col, W = 340) => {
    for (const size of [20, 17]) if (tw(ctx, s, size) <= W) { U.text(ctx, s, x, y + 45, { size, color:col }); return; }
    const ws = s.split(' '); let best = null;
    for (let k = 1; k < ws.length; k++) { const a = ws.slice(0, k).join(' '), b = ws.slice(k).join(' '), m = Math.max(tw(ctx, a, 16), tw(ctx, b, 16)); if (!best || m < best[2]) best = [a, b, m]; }
    if (!best) best = [s, '', tw(ctx, s, 16)];
    const size = best[2] > W ? Math.max(10, Math.floor(16 * W / best[2])) : 16;
    U.text(ctx, best[0], x, y + 32, { size, color:col }); U.text(ctx, best[1], x, y + 56, { size, color:col }); };
  // chp: a four-way choice with the picture on the left and option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col }); optText(ctx, s, 572, y, col); }); };
    return r; };

  const ground = (ctx, x0, x1, y) => { ctx.fillStyle = '#e4ead9'; ctx.fillRect(x0, y, x1 - x0, 8); line(ctx, x0, y, x1, y, '#9aa58a', 2); };
  const cloud = (ctx, x, y, s = 1) => { ctx.fillStyle = 'rgba(214,222,236,.92)'; [[-26, 4, 18], [-6, -8, 24], [18, -2, 20], [34, 8, 14], [4, 10, 18]].forEach(([dx, dy, r]) => circ(ctx, x + dx * s, y + dy * s, r * s, 'rgba(214,222,236,.92)')); };
  // the hobby ultrasonic sensor: a small board with two silver transducers, facing right; (x, y) is the board's centre
  const sensor = (ctx, x, y, s = 1) => { ctx.fillStyle = '#2f6fb3'; U.rr(ctx, x - 10 * s, y - 34 * s, 20 * s, 68 * s, 4); ctx.fill();
    [-17, 17].forEach(dy => { ctx.fillStyle = '#c9cfdc'; U.rr(ctx, x + 8 * s, y + (dy - 12) * s, 14 * s, 24 * s, 4); ctx.fill(); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#5d6475'; ctx.fillRect(x + 20 * s, y + (dy - 9) * s, 3 * s, 18 * s); });
    ctx.fillStyle = '#c9a227'; for (let k = 0; k < 4; k++) ctx.fillRect(x - 16 * s, y + (-12 + k * 8) * s, 6 * s, 3 * s); };
  // sound wavefronts (arcs) leaving the sensor's top transducer, reflecting off a wall at xw, and returning to the bottom one
  const sound = (ctx, xs, ys, xw, per = 2.4, s = 1) => { const p = (now() / per + 0.2) % 1, d = Math.max(4, xw - xs);
    for (let j = 0; j < 3; j++) { const q = p - j * 0.05; if (q < 0) continue;
      if (q < 0.5) { const r = d * (q / 0.5); ctx.strokeStyle = 'rgba(227,119,44,' + (0.9 - j * 0.25) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(xs, ys - 17 * s, Math.max(1, r), -0.45, 0.45); ctx.stroke(); }
      else { const r = d * ((q - 0.5) / 0.5); ctx.strokeStyle = 'rgba(47,159,107,' + (0.9 - j * 0.25) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(xw, ys + 17 * s, Math.max(1, r), Math.PI - 0.45, Math.PI + 0.45); ctx.stroke(); } } };
  const wall = (ctx, x, y0, y1) => { ctx.fillStyle = '#c98b64'; ctx.fillRect(x, y0, 26, y1 - y0); ctx.strokeStyle = '#8f5c3f'; ctx.lineWidth = 1.5;
    for (let y = y0, k = 0; y < y1; y += 14, k++) { line(ctx, x, y, x + 26, y, '#8f5c3f', 1.2); line(ctx, x + (k % 2 ? 8 : 18), y, x + (k % 2 ? 8 : 18), Math.min(y1, y + 14), '#8f5c3f', 1.2); } ctx.strokeRect(x, y0, 26, y1 - y0); };

  /* ---- round pictures ---- */
  // R1: an airport radar and an airliner; the slider places the airliner on a km scale; the echo-time strip shows 200 μs
  const r1 = (ctx, v) => { ground(ctx, 30, 500, 372); const X = ruler(ctx, 70, 470, 400, 100, 20, 'km', 10);
    antenna(ctx, 70, 262, 1, 110); const px = Math.max(122, X(Math.max(0, Math.min(100, v))));   // never drawn on top of the mast
    trip(ctx, 92, Math.max(96, px - 30), 240, 3); plane(ctx, px, 238, 1.1, -1); line(ctx, px, 252, px, 394, 'rgba(91,99,120,.35)', 1.5);
    data(ctx, ['c = 3 × 10⁸ m/s', 't = 200 μs']);
    strip(ctx, 530, 310, 380, 130, 400, 100, 'μs', [[0, 1], [200, 0.55]]); };
  // R2: a hobby ultrasonic sensor and a wall; the slider moves the wall along a tape measure in cm
  const r2 = (ctx, v) => { ground(ctx, 30, 500, 372); const X = ruler(ctx, 104, 474, 400, 300, 50, 'cm', 10);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 40, 316, 64, 40, 8); ctx.fill(); circ(ctx, 56, 362, 10, '#3f4456'); circ(ctx, 90, 362, 10, '#3f4456');
    sensor(ctx, 92, 280, 1); const xw = Math.max(126, X(Math.max(0, Math.min(300, v))));   // never drawn on top of the robot
    wall(ctx, xw, 160, 372); sound(ctx, 114, 280, xw, 2.4);
    data(ctx, ['v = 343 m/s', 't = 10 ms']);
    strip(ctx, 530, 310, 380, 130, 20, 5, 'ms', [[0, 1], [10, 0.55]]); };
  // R3: long-range radio radar through cloud (top) and a classroom ultrasound model (bottom)
  const r3 = ctx => { ground(ctx, 20, 500, 300); antenna(ctx, 60, 200, 0.9, 100); cloud(ctx, 260, 170, 1.2); plane(ctx, 450, 160, 0.9, -1);
    trip(ctx, 84, 420, 172, 3.2);
    ctx.fillStyle = '#efe6d6'; ctx.fillRect(20, 470, 480, 12); line(ctx, 20, 470, 500, 470, '#b7a68a', 2);
    sensor(ctx, 70, 420, 0.8); ctx.fillStyle = '#9fb7d8'; U.rr(ctx, 300, 370, 70, 100, 6); ctx.fill(); ctx.strokeStyle = '#5d7aa6'; ctx.lineWidth = 2; ctx.stroke();
    sound(ctx, 86, 420, 300, 2, 0.8); };
  // R4: the scope with axes; one blip at r = 10 km, θ = 30°; the slider moves a pointer along a separate x number line
  const R4S = 180, BL4 = [10 / 12 * Math.cos(Math.PI / 6), 10 / 12 * Math.sin(Math.PI / 6)];
  const r4 = (ctx, v) => { const cx = 250, cy = 318, R = R4S;
    scope(ctx, cx, cy, R, { rings:[[5 / 12, '5 km'], [10 / 12, '10 km']], axes:true, blips:[[BL4[0], BL4[1], 7, 0.35], [-0.5, 0.32, 5], [0.18, -0.62, 5], [-0.3, -0.4, 4]] });
    const bx = cx + BL4[0] * R, by = cy - BL4[1] * R; ctx.setLineDash([4, 5]); line(ctx, cx, cy, bx, by, 'rgba(255,214,150,.8)', 2); ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(255,214,150,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 46, -Math.PI / 6, 0); ctx.stroke(); txt(ctx, '30°', cx + 52, cy - 10, '#ffd696', 15);
    ctx.strokeStyle = 'rgba(255,214,150,.9)'; ctx.strokeRect(bx - 12, by - 12, 24, 24);
    txt(ctx, 'x', cx + R - 16, cy + 22, PTXT, 17); txt(ctx, 'y', cx + 10, cy - R + 26, PTXT, 17);
    data(ctx, ['r = 10 km', 'θ = 30°']);
    const Xn = ruler(ctx, 545, 885, 400, 12, 2, 'km', 1), xp = Xn(Math.max(0, Math.min(12, v)));
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(xp, 396); ctx.lineTo(xp - 11, 374); ctx.lineTo(xp + 11, 374); ctx.closePath(); ctx.fill(); txt(ctx, 'x', 545, 360, SOFT, 17); };
  // R5: the turning antenna and its scope; a stopwatch face shades the time set on the slider
  const r5 = (ctx, v) => { ground(ctx, 20, 160, 420); antenna(ctx, 90, 280, 1.2, 140);
    scope(ctx, 335, 318, 150, { rings:[[0.33], [0.66]], blips:[[0.4, 0.5, 5], [-0.55, 0.2, 5], [0.1, -0.7, 5], [-0.2, -0.3, 4]] });
    txt(ctx, T('animation sped up'), 30, 505, SOFT, 14); data(ctx, ['12 rpm']);
    const x = 805, y = 370, R = 86; circ(ctx, x, y - R - 12, 9, '#dfe3ec', DARK, 2); circ(ctx, x, y, R, '#fff', DARK, 3);
    const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(20, v)) / 20 * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 20; k++) { const a = a0 + k / 20 * TAU, L = k % 5 ? 8 : 14; line(ctx, x + (R - L) * Math.cos(a), y + (R - L) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 5, 10, 15].forEach(k => { const a = a0 + k / 20 * TAU; txt(ctx, String(k), x + (R - 30) * Math.cos(a), y + (R - 30) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 's', x + R + 10, y + R - 4, SOFT, 16); };
  // R6: a train of pulses leaving the antenna, the time strip with one pulse every 1 ms, and a scope whose dashed ring is the slider's range
  const r6 = (ctx, v) => { ground(ctx, 20, 500, 290); antenna(ctx, 60, 200, 0.9, 90);
    const sp = 150, ph = (now() * 60) % sp; for (let k = 0; k < 3; k++) { const x = 100 + ph + k * sp; if (x < 490) burst(ctx, x, 180, 1, OUT, 9); }
    strip(ctx, 30, 320, 440, 110, 3, 1, 'ms', [[0, 1], [1, 1], [2, 1], [3, 1]]);
    txt(ctx, 'PRF = 1000 Hz', 40, 485, VIO, 19); txt(ctx, 'c = 3 × 10⁸ m/s', 250, 485, VIO, 19);
    scope(ctx, 750, 368, 122, { rings:[[0.25], [0.5, '200 km'], [0.75], [1]], ring:Math.max(0, Math.min(400, v)) / 400, blips:[[0.1, 0.12, 5], [-0.18, -0.16, 5], [0.2, -0.13, 4]] }); };
  // R7: an airliner flying towards the radar; pulses go out and come back (drawn as neutral blobs, not as waves)
  const r7 = ctx => { ground(ctx, 20, 500, 420); antenna(ctx, 70, 300, 1.1, 120);
    const per = 8, q = (now() / per + 0.3) % 1, px = 470 - 190 * q, py = 220; plane(ctx, px, py, 1.2, -1); arrow(ctx, px + 10, py + 34, px - 50, py + 34, SOFT, 3);
    const p = (now() / 2.4) % 1, x0 = 96, y0 = 268; let bx, by, col;
    if (p < 0.5) { const u = p / 0.5; bx = x0 + (px - 40 - x0) * u; by = y0 + (py - y0) * u; col = 'rgba(227,119,44,'; } else { const u = (p - 0.5) / 0.5; bx = px - 40 + (x0 - px + 40) * u; by = py + (y0 - py) * u; col = 'rgba(47,159,107,'; }
    circ(ctx, bx, by, 15, col + '.25)'); circ(ctx, bx, by, 7, col + '.9)'); };
  // R8: the scope with an aircraft's track, and a zoomed grid of the two blips one sweep apart
  const TR = [[13.2, 14.4], [12.6, 15.2], [12.0, 16.0], [11.4, 16.8]];
  const r8 = (ctx, v) => { const cx = 250, cy = 318, R = 180, S = 30;
    scope(ctx, cx, cy, R, { rings:[[1 / 3, '10 km'], [2 / 3, '20 km'], [1]], axes:true, blips:TR.map(([x, y], i) => [x / S, y / S, 3 + i, 0.12 + 0.08 * i]).concat([[-0.45, 0.5, 5], [-0.3, -0.55, 5], [0.55, -0.2, 4]]) });
    const zx = cx + 11.0 / S * R, zy = cy - 17.0 / S * R, zw = 1.4 / S * R, zh = 1.2 / S * R; ctx.strokeStyle = '#ffd696'; ctx.lineWidth = 1.5; ctx.strokeRect(zx - 4, zy - 4, zw + 8, zh + 8);
    // the zoomed inset: 0.2 km grid squares
    const ix = 555, iy = 205, iw = 350, ih = 300, P = (x, y) => [ix + (x - 11.0) * 250, iy + ih - (y - 15.8) * 250];
    line(ctx, zx + zw + 4, zy - 4, ix, iy, 'rgba(180,150,90,.6)', 1.2); line(ctx, zx + zw + 4, zy + zh + 4, ix, iy + ih, 'rgba(180,150,90,.6)', 1.2);
    ctx.fillStyle = SCR; ctx.fillRect(ix, iy, iw, ih); ctx.strokeStyle = '#ffd696'; ctx.lineWidth = 2; ctx.strokeRect(ix, iy, iw, ih);
    for (let k = 1; k < 7; k++) line(ctx, ix + k * 50, iy, ix + k * 50, iy + ih, 'rgba(93,255,154,.2)', 1);
    for (let k = 1; k < 6; k++) line(ctx, ix, iy + k * 50, ix + iw, iy + k * 50, 'rgba(93,255,154,.2)', 1);
    const [ax, ay] = P(12.0, 16.0), [bx, by] = P(11.4, 16.8);
    ctx.setLineDash([6, 5]); line(ctx, ax, ay, bx, ay, 'rgba(255,214,150,.7)', 1.5); line(ctx, bx, ay, bx, by, 'rgba(255,214,150,.7)', 1.5); ctx.setLineDash([]);
    arrow(ctx, ax, ay, bx + (ax - bx) * 0.1, by + (ay - by) * 0.1, '#ffd696', 2.5);
    [[12.0, 16.0, 0.5], [11.4, 16.8, 1]].forEach(([x, y, k]) => { const [qx, qy] = P(x, y), g = blipGlow(cx, cy, cx + x / S * R, cy - y / S * R, 0.3) * k;
      circ(ctx, qx, qy, 18, 'rgba(120,255,170,' + (0.22 * g).toFixed(3) + ')'); circ(ctx, qx, qy, 8, 'rgba(205,255,220,' + Math.max(0.25, g).toFixed(3) + ')'); });
    txt(ctx, '(12.0, 16.0)', ax - 14, ay + 26, PTXT, 14, 'right'); txt(ctx, '(11.4, 16.8)', bx + 16, by - 12, PTXT, 14, 'left');
    line(ctx, ix + iw - 66, iy + ih - 16, ix + iw - 16, iy + ih - 16, PTXT, 2); txt(ctx, '0.2 km', ix + iw - 41, iy + ih - 24, PTXT, 12, 'center'); };

  /* ================= H89 · Radar scope ================= */
  G('w-transport')('H89', 'hsradar', '📡', 'Radar Scope', 'Radar Ranging: d = c·t/2',
    'A radar finds things by timing echoes. It sends a short pulse of <b>radio waves</b>, which travel at c = 3 × 10⁸ m/s, and listens for the echo; the pulse goes there and back, so the range is <b>d = c·t/2</b>. A classroom model does the same with <b>ultrasound</b> at 343 m/s. The antenna turns, and the scope draws each echo as a <b>blip</b> at its range r and angle θ, at <b>x = r cos θ, y = r sin θ</b>. The sweep comes round once per turn, so <b>time per turn = 60 ÷ rpm</b>. Pulses leave at a <b>pulse repetition frequency</b> (PRF); each echo must be back before the next pulse, so the <b>maximum unambiguous range is R = c/(2·PRF)</b>. An aircraft flying towards the radar sends back a slightly <b>higher frequency</b> (the Doppler effect), and a blip that moves between sweeps gives the <b>speed = distance ÷ time</b>.',
    'd = c·t/2      x = r cos θ      y = r sin θ      T = 60 ÷ rpm      R = c/(2·PRF)      speed = √(Δx² + Δy²) ÷ Δt',
    'The echo time covers the trip out and back, so halve the path. Turn μs and ms into seconds first (1 μs = 10⁻⁶ s, 1 ms = 10⁻³ s), and change metres into km at the end.',
    'Clap your hands about 50 m from a large wall and listen: the echo takes about 0.3 s to come back. A cheap ultrasonic distance-sensor module and a microcontroller can print the echo time it measures.',
    [ pic('Echo time', 'An airport radar sends a short radio pulse. The echo from an airliner comes back after <b>200 μs</b>. Radio waves travel at <b>c = 3 × 10⁸ m/s</b>. Set the airliner\'s distance <b>d = c·t/2</b>, in km.', 30, [0, 100, 1, 'distance (km)'],
        'd = c·t/2 = 3 × 10⁸ × 200 × 10⁻⁶ ÷ 2 = 60 000 ÷ 2 = 30 000 m = 30 km. The pulse goes there and back, so the path is halved; forgetting the ÷ 2 gives 60 km.', r1),
      pic('Ultrasonic sensor', 'A hobby ultrasonic sensor on a robot sends a ping and hears the echo from a wall after <b>10 ms</b>. Sound travels at <b>343 m/s</b>. Set the distance to the wall, in cm.', 171.5, [0, 300, 0.5, 'distance (cm)'],
        'd = v·t/2 = 343 × 0.010 ÷ 2 = 3.43 ÷ 2 = 1.715 m = 171.5 cm. The sound crosses the gap twice, out and back.', r2),
      chp('Radio or sound?', 'Air-traffic radar uses <b>radio waves</b>, but a classroom model of a radar uses <b>ultrasound</b>. Which reason explains both choices?', ['Radio waves cannot reflect off metal', 'Radio goes far; slow sound is easy to time', 'Ultrasound travels faster than radio', 'Radio waves need air to travel in'], 2,
        'Radio waves travel at 3 × 10⁸ m/s through air, cloud and even space, and reach aircraft far away. Over 1 m, sound at 343 m/s returns after about 6 ms, easy for a cheap timer, while a radio echo would return after only about 7 ns.', r3),
      pic('Plot the blip', 'The scope shows a blip at range <b>r = 10 km</b> and angle <b>θ = 30°</b>, measured anticlockwise from the x-axis (east). Set its x-coordinate <b>x = r cos θ</b>, in km.', 8.66, [0, 12, 0.01, 'x-coordinate (km)'],
        'x = r cos θ = 10 × cos 30° = 10 × 0.866 = 8.66 km. In the same way y = r sin θ = 10 × 0.5 = 5 km, so the blip sits at (8.66, 5) km.', r4),
      pic('Sweep time', 'The radar antenna turns at a steady <b>12 rpm</b> (turns per minute). How many seconds does the sweep take to go once round the scope?', 5, [0, 20, 0.5, 'time per turn (s)'],
        'One minute is 60 s, so the time per turn = 60 ÷ 12 = 5 s. Each target is lit once every 5 s, so its blip is updated every 5 s.', r5),
      pic('Pulse rate limit', 'The radar sends <b>1000</b> pulses every second (PRF = 1000 Hz). Each echo must return before the next pulse leaves, or the radar cannot tell which pulse it belongs to. Set the maximum unambiguous range <b>R = c/(2·PRF)</b>, in km (c = 3 × 10⁸ m/s).', 150, [0, 400, 5, 'maximum range (km)'],
        'The time between pulses is 1 ÷ 1000 = 0.001 s. In that time radio travels 3 × 10⁸ × 0.001 = 300 000 m out and back, so R = 300 000 ÷ 2 = 150 000 m = 150 km.', r6),
      chp('Doppler echo', 'An airliner is flying <b>towards</b> the radar. Compared with the frequency the radar sent, what is the frequency of the echo it receives?', ['Lower than the sent frequency', 'Higher than the sent frequency', 'Exactly the same as sent', 'Zero: a moving plane gives no echo'], 2,
        'An aircraft flying towards the radar meets the wave crests more often than they were sent and sends them back squeezed together, so the echo has a higher frequency (the Doppler effect). The size of the shift gives the closing speed; a plane flying away gives a lower frequency.', r7),
      pic('Track the speed', 'On one sweep a blip is at <b>(12.0, 16.0) km</b>. One sweep later, <b>4 s</b> later, it is at <b>(11.4, 16.8) km</b>. Set the aircraft\'s speed in m/s.', 250, [0, 500, 5, 'speed (m/s)'],
        'It moved Δx = 11.4 − 12.0 = −0.6 km and Δy = 16.8 − 16.0 = 0.8 km, so the distance is √(0.6² + 0.8²) = √1.00 = 1.0 km = 1000 m. Speed = 1000 ÷ 4 = 250 m/s, about 900 km/h, a typical airliner speed.', r8) ]);
})();

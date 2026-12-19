/* ================= HIGH SCHOOL · Real world · Sound direction finder (syllabus topic H109) =================
   Four microphones in a cross (N, E, S, W) on a small board. A sound reaches the nearer mic first; the arrival-time
   difference of a pair d apart is Δt = d·sinθ ÷ v (v = 343 m/s at 20 °C), so the array can work out where a sound came from.
   Eight rounds: Δt for a 30° arrival, θ from a measured Δt, the largest possible Δt, the delay counted in 48 kHz samples,
   why a cross of four mics beats a pair (front/back), the compass bearing from the east and north parts (atan2),
   reading a 72° bearing on a compass, and the speed of sound at 35 °C (v ≈ 331 + 0.6T). Placed in Real World → Sound. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sound, Light & Screens · Sound Direction Finder';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DEG = Math.PI / 180, DARK = '#4a4f63', BOARD = '#2f6b55', RING = '#5b8fd0', NEUT = '#8a8fa8';
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const data = (ctx, list, x = 530, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a word on the canvas, shrunk if a translation is long
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'center', maxW = 150) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };

  /* ---- the array seen from above: a cross-shaped board with a mic at the end of each arm ----
     mics: { N, E, S, W } positions for centre (cx, cy) and arm a (px). d = 2a = 0.2 m on screen. */
  const mics = (cx, cy, a) => ({ N:[cx, cy - a], E:[cx + a, cy], S:[cx, cy + a], W:[cx - a, cy] });
  const board = (ctx, cx, cy, a, glow = {}, only, noLab) => { const M = mics(cx, cy, a);
    ctx.lineCap = 'round'; line(ctx, cx - a, cy, cx + a, cy, BOARD, 12); line(ctx, cx, cy - a, cx, cy + a, BOARD, 12); ctx.lineCap = 'butt';
    ctx.fillStyle = '#1f4a3b'; U.rr(ctx, cx - 16, cy - 16, 32, 32, 6); ctx.fill(); for (let k = 0; k < 4; k++) { line(ctx, cx - 10 + k * 6.7, cy - 20, cx - 10 + k * 6.7, cy - 16, '#c9cfdc', 2); line(ctx, cx - 10 + k * 6.7, cy + 16, cx - 10 + k * 6.7, cy + 20, '#c9cfdc', 2); }
    Object.keys(M).forEach(k => { const [x, y] = M[k], g = glow[k] || 0, dim = only && !only.includes(k);
      if (g > 0.02) circ(ctx, x, y, 13 + 9 * g, 'rgba(255,150,40,' + (0.45 * g).toFixed(2) + ')');
      circ(ctx, x, y, 11, dim ? '#9aa1b2' : '#3a3f52', '#1d2030', 2); for (let j = -1; j <= 1; j++) line(ctx, x - 6, y + j * 4, x + 6, y + j * 4, dim ? '#c9cfdc' : '#8a90a2', 1.5);
      if (noLab) return; const lx = x + (k === 'E' ? 22 : k === 'W' ? -22 : 0), ly = y + (k === 'N' ? -18 : k === 'S' ? 30 : 6); txt(ctx, k, lx, ly, DARK, 16, 'center'); });
    return M; };

  /* ---- sound rings: circles spreading at c px/s from a source, one every P/3 s; src(te) gives the source at the time te
     the ring left it. Returns how strongly each mic is being hit right now (0…1, a soft bump as a ring passes). */
  const rings = (ctx, src, M, o = {}) => { const t = now(), c = o.c || 110, P = o.P || 3.3, glow = {};
    ctx.save(); if (o.clip) { ctx.beginPath(); ctx.rect(...o.clip); ctx.clip(); }
    for (let k = 0; k < 3; k++) { const age = ((t + k * P / 3) % P + P) % P, [sx, sy] = src(t - age), r = c * age, al = 0.75 * (1 - age / P);
      if (r > 3) circ(ctx, sx, sy, r, null, 'rgba(91,143,208,' + al.toFixed(2) + ')', 3);
      Object.keys(M).forEach(m => { const dd = Math.hypot(M[m][0] - sx, M[m][1] - sy) - r; glow[m] = Math.max(glow[m] || 0, Math.exp(-dd * dd / 120)); }); }
    ctx.restore(); return glow; };
  const speaker = (ctx, x, y, ang) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#5d6475'; ctx.fillRect(-14, -8, 10, 16);
    ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(10, -16); ctx.lineTo(10, 16); ctx.lineTo(-4, 8); ctx.closePath(); ctx.fill(); ctx.restore(); };

  /* ---- a two-track recording: blips where each mic hears the sound; a playhead sweeps across (neutral motion) ---- */
  const blip = (ctx, x, y, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, xx = x + u * 44, yy = y - 16 * Math.sin(u * 5 * TAU) * Math.exp(-3.5 * u) * Math.min(1, u * 12);
    i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); };
  const tracks = (ctx, rows, x = 520, y = 306, w = 410, opt = {}) => { const h = 40 + rows.length * 50;
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    const x0 = x + 50, sc = opt.sc || 300;
    rows.forEach(([lab, at], i) => { const yy = y + 42 + i * 50; txt(ctx, lab, x + 22, yy + 6, DARK, 17, 'center'); line(ctx, x0, yy, x + w - 16, yy, '#dde1ea', 1.5);
      if (at != null) blip(ctx, x0 + 10 + at * sc, yy, i % 2 ? '#3d74b8' : DARK); });
    arrow(ctx, x0, y + h - 16, x + w - 18, y + h - 16, NEUT, 1.5); word(ctx, 'time', x + w - 22, y + h - 24, SOFT, 13, 'right', 90);
    const ph = x0 + ((now() * 0.25) % 1) * (w - 66); ctx.fillStyle = 'rgba(123,92,255,.12)'; ctx.fillRect(ph - 2, y + 18, 4, h - 40);
    return { x0: x0 + 10, sc, y }; };
  const bracket = (ctx, xa, xb, y, lab, col = VIO) => { if (xb - xa < 1) { line(ctx, xa, y - 8, xa, y + 8, col, 2.5); txt(ctx, lab, xa + 8, y + 6, col, 16); return; }
    line(ctx, xa, y - 8, xa, y + 8, col, 2.5); line(ctx, xb, y - 8, xb, y + 8, col, 2.5); line(ctx, xa, y, xb, y, col, 2.5); txt(ctx, lab, (xa + xb) / 2, y - 10, col, 16, 'center'); };

  /* ---- the array with a sound source in direction th (radians from straight ahead, + towards east) ---- */
  const AX = 255, AY = 330, AA = 85, SR = 190, CLIP = [8, 112, 500, 404];
  const dirSrc = th => [AX + SR * Math.sin(th), AY - SR * Math.cos(th)];
  const dbar = (ctx, M) => { const y = AY + AA + 52; line(ctx, M.W[0], y, M.E[0], y, DARK, 2); line(ctx, M.W[0], y - 8, M.W[0], y + 8, DARK, 2); line(ctx, M.E[0], y - 8, M.E[0], y + 8, DARK, 2); txt(ctx, 'd', AX, y + 24, DARK, 17, 'center'); };
  const pairScene = (ctx, th, o = {}) => { const M = mics(AX, AY, AA), [sx, sy] = dirSrc(th);
    // "straight ahead" (north) and the direction of the sound, with the angle between them
    dash(ctx, AX, AY, AX, AY - 200, NEUT, 1.5); word(ctx, 'straight ahead', AX - 30, 132, SOFT, 14, 'right', 150);
    dash(ctx, AX, AY, sx, sy, ORG, 2); if (Math.abs(th) > 0.03) { ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(AX, AY, 58, -Math.PI / 2, -Math.PI / 2 + th, th < 0); ctx.stroke(); }
    txt(ctx, o.thLab || 'θ', AX + 72 * Math.sin(th / 2) + 4, AY - 72 * Math.cos(th / 2), ORG, 18, 'left');
    const g = rings(ctx, () => [sx, sy], M, { clip:CLIP }); board(ctx, AX, AY, AA, g, ['E', 'W']); speaker(ctx, sx, sy, Math.atan2(AY - sy, AX - sx));
    // extra path for the far mic: from W along the sound direction to the wavefront through E
    const ux = Math.sin(th), uy = -Math.cos(th), ex = M.E[0], ey = M.E[1], wx = M.W[0], wy = M.W[1], L = (ex - wx) * ux + (ey - wy) * uy;
    if (L > 2) { const fx = wx + ux * L, fy = wy + uy * L; const q = Math.hypot(ex - fx, ey - fy) + 16; dash(ctx, ex + uy * q, ey - ux * q, ex - uy * 40, ey + ux * 40, RING, 2, [3, 4]); line(ctx, wx, wy, fx, fy, ORG, 4); txt(ctx, 'd·sinθ', (wx + fx) / 2 - 12, (wy + fy) / 2 - 10, ORG, 16, 'right'); }
    // d between W and E
    dbar(ctx, M);
    return M; };

  // choice round: picture on the left, four boxes on the right; long options shrink to 17px, then wrap onto two lines
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let size = 20, rows = [s];
    const fits = (str, sz) => { ctx.font = FONT(sz); return ctx.measureText(str).width <= w; };
    while (size > 17 && !fits(s, size)) size--;
    if (!fits(s, size)) { const ws = s.split(' '); let best = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '); ctx.font = FONT(17); const m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best[0]) best = [m, a, b]; }
      size = 17; if (best) { rows = [best[1], best[2]]; while (size > 11 && best[0] * size / 17 > w) size--; } else while (size > 11 && !fits(s, size)) size--; }
    ctx.restore();
    if (rows.length === 1) txt(ctx, rows[0], x, y + 44, col, size); else rows.forEach((r, i) => txt(ctx, r, x, y + 33 + i * (size + 5), col, size)); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 44, on ? '#fff' : INK, 20); optText(ctx, T(o), 572, y, 342, on ? '#fff' : INK); }); };
    return r; };

  /* ---- compass rose: letters inside, 30° ticks; the magnetic needle points north with a gentle sway ---- */
  const compass = (ctx, cx, cy, R) => { const t = now();
    circ(ctx, cx, cy, R, '#fbfcff', '#6b7184', 3);
    for (let b = 0; b < 360; b += 10) { const a = (b - 90) * DEG, l = b % 90 === 0 ? 16 : b % 30 === 0 ? 11 : 5; line(ctx, cx + (R - l) * Math.cos(a), cy + (R - l) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), '#6b7184', b % 30 ? 1.2 : 2); }
    [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([s, b]) => { const a = (b - 90) * DEG; txt(ctx, s, cx + (R - 32) * Math.cos(a), cy + (R - 32) * Math.sin(a) + 7, b ? DARK : RED, 20, 'center'); });
    const sw = 3 * DEG * Math.sin(t * 1.1), a = -Math.PI / 2 + sw, px = Math.cos(a + Math.PI / 2), py = Math.sin(a + Math.PI / 2), L = R * 0.42;
    ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(cx + L * Math.cos(a), cy + L * Math.sin(a)); ctx.lineTo(cx + 7 * px, cy + 7 * py); ctx.lineTo(cx - 7 * px, cy - 7 * py); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.moveTo(cx - L * Math.cos(a), cy - L * Math.sin(a)); ctx.lineTo(cx + 7 * px, cy + 7 * py); ctx.lineTo(cx - 7 * px, cy - 7 * py); ctx.closePath(); ctx.fill(); circ(ctx, cx, cy, 5, DARK); };

  /* ---- round pictures ---- */
  // R1: a clap at 30°; rings reach E before W. The recording shows the student's Δt between the two blips
  const r1 = (ctx, v) => { pairScene(ctx, 30 * DEG); data(ctx, ['d = 0.2 m', 'θ = 30°', 'v = 343 m/s']);
    const tr = tracks(ctx, [['E', 0], ['W', clamp(v, 0, 1)]]); bracket(ctx, tr.x0, tr.x0 + clamp(v, 0, 1) * tr.sc, tr.y + 67, 'Δt'); };
  // R2: the measured Δt is given; the student turns the source direction with the slider
  const r2 = (ctx, v) => { pairScene(ctx, clamp(v, 0, 90) * DEG); data(ctx, ['Δt = 0.50 ms', 'd = 0.2 m', 'v = 343 m/s']); tracks(ctx, [['E', 0], ['W', 0.5]]); };
  // R3: the source travels slowly all the way round the array; the recording shows the student's Δt
  const r3 = (ctx, v) => { const M = mics(AX, AY, AA), at = te => { const a = 0.2 + te * 0.22; return [AX + SR * Math.sin(a), AY - SR * Math.cos(a)]; };
    dash(ctx, AX, AY, AX, AY - 200, NEUT, 1.5); word(ctx, 'straight ahead', AX - 30, 132, SOFT, 14, 'right', 150);
    ctx.setLineDash([3, 6]); circ(ctx, AX, AY, SR, null, '#c3c8d6', 1.5); ctx.setLineDash([]);
    const g = rings(ctx, at, M, { clip:CLIP }); board(ctx, AX, AY, AA, g, ['E', 'W']); const [sx, sy] = at(now()); speaker(ctx, sx, sy, Math.atan2(AY - sy, AX - sx));
    dbar(ctx, M);
    data(ctx, ['d = 0.2 m', 'v = 343 m/s']); const tr = tracks(ctx, [['E', 0], ['W', clamp(v, 0, 1)]]); bracket(ctx, tr.x0, tr.x0 + clamp(v, 0, 1) * tr.sc, tr.y + 67, 'Δt'); };
  // R4: the sound arrives from the west side (it reaches W 0.25 ms before E); below, the wave is sampled 48 000 times a second
  const r4 = (ctx, v) => { const cx = 250, cy = 232, a = 62, M = mics(cx, cy, a), th = -Math.asin(343 * 0.00025 / 0.2), sx = cx + 150 * Math.sin(th), sy = cy - 150 * Math.cos(th) + 30;
    const g = rings(ctx, () => [sx, sy], M, { clip:[8, 112, 500, 220], c:90 }); board(ctx, cx, cy, a, g, ['E', 'W']); speaker(ctx, sx, sy, Math.atan2(cy - sy, cx - sx));
    data(ctx, ['48 kHz', 'Δt = 0.25 ms']);
    const x0 = 60, y0 = 430, sp = 18, n = Math.round(clamp(v, 0, 40)), t = now();
    ctx.fillStyle = '#fff'; U.rr(ctx, 30, 345, 900, 160, 14); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0 - 10, y0, 910, y0, '#dde1ea', 1.5);
    const wave = x => y0 - 44 * Math.sin((x - x0) * 0.021 - t * 1.6) * (0.75 + 0.25 * Math.sin((x - x0) * 0.004));
    ctx.strokeStyle = 'rgba(91,143,208,.55)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = x0 - 10; x <= 910; x += 6) x > x0 - 10 ? ctx.lineTo(x, wave(x)) : ctx.moveTo(x, wave(x)); ctx.stroke();
    if (n > 0) { ctx.fillStyle = 'rgba(123,92,255,.10)'; ctx.fillRect(x0 - sp / 2, 360, n * sp, 118); }
    for (let i = 0; i < 47; i++) { const x = x0 + i * sp, y = wave(x), on = i < n; line(ctx, x, y0, x, y, on ? VIO : '#b8bdcc', on ? 2 : 1.2); dot(ctx, x, y, on ? VIO : DARK, on ? 4.5 : 3.2); }
    if (n > 0) bracket(ctx, x0 - sp / 2, x0 - sp / 2 + n * sp, 492, 'n', VIO);
    line(ctx, x0 + 40 * sp, 372, x0 + 41 * sp, 372, ORG, 2.5); line(ctx, x0 + 40 * sp, 366, x0 + 40 * sp, 378, ORG, 2); line(ctx, x0 + 41 * sp, 366, x0 + 41 * sp, 378, ORG, 2);
    word(ctx, 'one sample', x0 + 40.5 * sp - 14, 366, ORG, 14, 'right', 170); };
  // R5: a pair and a cross side by side, the same sound spreading over both
  const r5 = ctx => { const t = now();
    [[135, 300, 2], [375, 300, 4]].forEach(([cx, cy, n], i) => { const box = [cx - 118, 120, 236, 330];
      ctx.fillStyle = '#f7f8fc'; U.rr(ctx, ...box, 14); ctx.fill(); ctx.strokeStyle = '#d6dae4'; ctx.lineWidth = 1.5; ctx.stroke();
      const M = n === 2 ? { W:[cx - 60, cy], E:[cx + 60, cy] } : mics(cx, cy, 60), sx = cx + 70, sy = 160;
      const g = rings(ctx, () => [sx, sy], M, { clip:box, c:85, P:3 });
      if (n === 2) { ctx.lineCap = 'round'; line(ctx, cx - 60, cy, cx + 60, cy, BOARD, 12); ctx.lineCap = 'butt'; ctx.fillStyle = '#1f4a3b'; U.rr(ctx, cx - 16, cy - 16, 32, 32, 6); ctx.fill();
        Object.keys(M).forEach(k => { const [x, y] = M[k], gg = g[k] || 0; if (gg > 0.02) circ(ctx, x, y, 13 + 9 * gg, 'rgba(255,150,40,' + (0.45 * gg).toFixed(2) + ')');
          circ(ctx, x, y, 11, '#3a3f52', '#1d2030', 2); for (let j = -1; j <= 1; j++) line(ctx, x - 6, y + j * 4, x + 6, y + j * 4, '#8a90a2', 1.5); }); }
      else board(ctx, cx, cy, 60, g);
      speaker(ctx, sx, sy, Math.atan2(cy - sy, cx - sx)); word(ctx, n === 2 ? '2 mics' : '4 mics', cx, 436, DARK, 18, 'center', 200); }); };
  // R6: compass with the cross in the middle; the student's bearing is the purple ray. The four-track recording is the given data
  const r6 = (ctx, v) => { const cx = 250, cy = 318, R = 160; compass(ctx, cx, cy, R); board(ctx, cx, cy, 44, {}, null, true);
    const a = (clamp(v, 0, 360) - 90) * DEG; arrow(ctx, cx + 20 * Math.cos(a), cy + 20 * Math.sin(a), cx + (R + 6) * Math.cos(a), cy + (R + 6) * Math.sin(a), VIO, 4);
    if (v > 1) { ctx.strokeStyle = 'rgba(123,92,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 60, -Math.PI / 2, a); ctx.stroke(); }
    data(ctx, ['d = 0.2 m      v = 343 m/s'], 530, 236);
    tracks(ctx, [['E', 0], ['W', 0.4], ['S', 0], ['N', 0.3]], 520, 260, 410, { sc:300 }); };
  // R7: four candidate rays on a compass; which one is a bearing of 72°?
  const RAYS = [18, 72, 108, 288];
  const r7 = ctx => { const cx = 255, cy = 318, R = 150; compass(ctx, cx, cy, R);
    RAYS.forEach((b, i) => { const a = (b - 90) * DEG; dash(ctx, cx + 14 * Math.cos(a), cy + 14 * Math.sin(a), cx + (R + 8) * Math.cos(a), cy + (R + 8) * Math.sin(a), BLU, 3, [8, 5]);
      circ(ctx, cx + (R + 24) * Math.cos(a), cy + (R + 24) * Math.sin(a), 15, '#fff', BLU, 2.5); txt(ctx, String(i + 1), cx + (R + 24) * Math.cos(a), cy + (R + 24) * Math.sin(a) + 7, BLU, 19, 'center'); });
    board(ctx, cx, cy, 34, {}, null, true); };
  // R8: warm air at 35 °C: molecules jiggle; a sound wave (compressions) travels from the speaker to the mic at the slider speed
  const SEED = Array.from({ length: 84 }, (_, i) => [((i * 0.6180339) % 1), ((i * 0.4142135 + 0.3) % 1), i * 2.399]);
  const r8 = (ctx, v) => { const t = now(), x0 = 150, x1 = 900, y0 = 300, y1 = 470, cs = clamp(v, 300, 400) * 0.25;
    // thermometer at 35 °C
    const tx = 60, ty = 470; ctx.fillStyle = '#fff'; U.rr(ctx, tx - 9, ty - 300, 18, 300, 9); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, tx, ty + 6, 15, RED, DARK, 2);
    const Y = c => ty - 12 - c * 6.4; ctx.fillStyle = RED; ctx.fillRect(tx - 4, Y(35), 8, ty - Y(35)); [0, 20, 40].forEach(c => { line(ctx, tx + 9, Y(c), tx + 17, Y(c), DARK, 2); txt(ctx, c + ' °C', tx + 21, Y(c) + 5, SOFT, 14); });
    // the air column with the molecules
    ctx.fillStyle = 'rgba(255,170,90,.10)'; U.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.fill(); ctx.strokeStyle = '#e2c3a6'; ctx.lineWidth = 1.5; ctx.stroke();
    const k = TAU / 150, w = k * cs;
    SEED.forEach(([u, q, ph]) => { const bx = x0 + 18 + u * (x1 - x0 - 36), by = y0 + 14 + q * (y1 - y0 - 28), dx = 12 * Math.sin(k * (bx - x0) - w * t) + 2.2 * Math.sin(t * 5.3 + ph), dy = 2.2 * Math.cos(t * 4.7 + ph * 1.3);
      dot(ctx, bx - dx, by + dy, '#5b8fd0', 4); });
    speaker(ctx, x0 - 6, (y0 + y1) / 2, 0); const mx = x1 - 6, my = (y0 + y1) / 2; circ(ctx, mx, my, 11, '#3a3f52', '#1d2030', 2); for (let j = -1; j <= 1; j++) line(ctx, mx - 6, my + j * 4, mx + 6, my + j * 4, '#8a90a2', 1.5);
    arrow(ctx, 380, y0 - 18, 680, y0 - 18, ORG, 3); txt(ctx, 'v', 530, y0 - 26, ORG, 18, 'center');
    data(ctx, ['T = 35 °C', 'v ≈ 331 + 0.6T'], 160, 168, VIO); };

  /* ================= H109 · Sound direction finder ================= */
  G('w-sound')('H109', 'hsdoa', '🎤', 'Sound Direction Finder', 'Direction of Arrival: Δt = d·sinθ ÷ v',
    'Smart speakers, conference phones and wildlife recorders find where a sound came from with a small <b>array of microphones</b>. A sound reaches the nearer mic first. For two mics a distance <b>d</b> apart and a sound arriving at an angle <b>θ</b> from straight ahead, the far mic has an extra path of <b>d·sinθ</b>, so the <b>arrival-time difference</b> is <b>Δt = d·sinθ ÷ v</b> (v = 343 m/s in air at 20 °C). Turn it round to get the angle: <b>sinθ = vΔt ÷ d</b>. The largest Δt, <b>d ÷ v</b>, happens when the sound comes along the line of the mics. The recorder counts Δt in <b>samples</b> (at 48 kHz one sample lasts about 0.021 ms). A single pair cannot tell <b>front from back</b>, so a <b>cross of four mics</b> measures an east part and a north part, and <b>atan2</b> turns them into a compass <b>bearing</b>, measured clockwise from north. Warm air carries sound faster: <b>v ≈ 331 + 0.6T</b>.',
    'Δt = d·sinθ ÷ v      sinθ = vΔt ÷ d      Δt(max) = d ÷ v      samples = Δt × sampling rate      bearing = atan2(east, north)      v ≈ 331 + 0.6T',
    'Change milliseconds into seconds (÷ 1000) before using the formulas. For a bearing, start at north and turn clockwise; sketch the east and north parts to see which quarter the sound is in.',
    'Close your eyes and ask a friend to clap quietly at different places around you: you can point to the sound because your two ears hear it at slightly different times. Then cover one ear and try again. Keep claps and sounds gentle, never loud near the ears.',
    [ pic('Time difference', 'Two mics of the array are <b>d = 0.2 m</b> apart. A clap arrives at <b>θ = 30°</b> from straight ahead, and sound travels at <b>v = 343 m/s</b>. Set the arrival-time difference <b>Δt = d·sinθ ÷ v</b> in ms, to 2 decimal places.', 0.29, [0, 1, 0.01, 'time difference (ms)'],
        'Δt = 0.2 × sin 30° ÷ 343 = 0.2 × 0.5 ÷ 343 = 0.1 ÷ 343 ≈ 0.000292 s ≈ 0.29 ms. The far mic hears the clap after 0.1 m of extra travel.', r1),
      pic('Which angle?', 'Now the far mic hears a whistle <b>0.50 ms</b> after the near mic. With <b>d = 0.2 m</b> and <b>v = 343 m/s</b>, turn the source to the angle θ from straight ahead, to the nearest degree.', 59, [0, 90, 1, 'angle θ (°)'],
        'sinθ = vΔt ÷ d = 343 × 0.0005 ÷ 0.2 = 0.1715 ÷ 0.2 = 0.8575, so θ = sin⁻¹(0.8575) ≈ 59°.', r2),
      pic('Longest delay', 'For the same pair (<b>d = 0.2 m</b>, <b>v = 343 m/s</b>), what is the <b>largest</b> time difference it can ever measure, in ms to 2 decimal places?', 0.58, [0, 1, 0.01, 'time difference (ms)'],
        'Δt = d·sinθ ÷ v is largest when sinθ = 1, that is θ = 90°, with the sound arriving along the line of the mics. Δt = 0.2 ÷ 343 ≈ 0.000583 s ≈ 0.58 ms.', r3),
      pic('Count the samples', 'The array records each mic at <b>48 kHz</b> (48 000 samples every second). The east mic hears a clap <b>0.25 ms</b> after the west mic. How many samples long is that delay?', 12, [0, 40, 1, 'samples'],
        'One sample lasts 1 ÷ 48 000 s ≈ 0.0208 ms. Samples = Δt × rate = 0.00025 × 48 000 = 12 samples.', r4),
      chp('Why four mics?', 'A single pair of mics already measures Δt. Why does the finder use a <b>cross of four</b> mics instead of just two?', ['Four mics make the sound louder', 'Sound travels faster across four mics', 'A pair cannot tell front from back', 'A pair cannot hear high notes'], 3,
        'A pair only measures Δt = d·sinθ ÷ v, and a sound at θ in front and its mirror image behind the pair give exactly the same Δt. A second pair at right angles breaks the tie, so the cross finds the direction all the way round, 360°.', r5),
      pic('Compass bearing', 'The <b>east</b> mic hears a sound <b>0.40 ms</b> before the west mic, and the <b>south</b> mic hears it <b>0.30 ms</b> before the north mic. Each Δt is in proportion to that part of the sound\'s direction. Set the compass bearing, clockwise from north, to the nearest degree.', 127, [0, 360, 1, 'bearing (°)'],
        'The sound comes from 0.40 east and 0.30 south. Measured from east towards south the angle is tan⁻¹(0.30 ÷ 0.40) ≈ 36.9°, so the bearing is 90° + 36.9° ≈ 127°. A plain tan⁻¹(0.40 ÷ −0.30) gives −53°, which is why atan2 (or a sketch) is needed to pick the right quarter.', r6),
      chp('Read the bearing', 'The finder reports a bearing of <b>72°</b>. Bearings are measured <b>clockwise from north</b>. Which ray on the compass points towards the sound?', ['Ray 1', 'Ray 2', 'Ray 3', 'Ray 4'], 2,
        'Start at north (0°) and turn 72° clockwise, towards east (90°). Ray 2 is 72° east of north, only 18° short of due east. Ray 1 (18°) measures 72° from east instead, ray 3 (108°) measures from south, and ray 4 (288°) turns the wrong way.', r7),
      pic('Hot afternoon', 'On a <b>35 °C</b> afternoon the air is warmer than the <b>20 °C</b> the finder was set up for. Using <b>v ≈ 331 + 0.6T</b>, set the speed of sound.', 352, [300, 400, 1, 'speed of sound (m/s)'],
        'v ≈ 331 + 0.6 × 35 = 331 + 21 = 352 m/s. At 20 °C the same rule gives 331 + 12 = 343 m/s, so a finder that kept using 343 m/s would get its angles slightly wrong.', r8) ]);
})();

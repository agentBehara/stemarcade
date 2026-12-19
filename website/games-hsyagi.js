/* ================= HIGH SCHOOL · Real world · The Yagi antenna (syllabus topic H99) =================
   A rooftop Yagi–Uda antenna: a boom carrying a long reflector, the wired driven element (a dipole) and a row of
   shorter directors. Currents slosh up and down the rods, waves leave mostly toward the directors (with a small
   back lobe), and a polar plot of the beam turns slowly.
   Eight rounds: wavelength λ = c/f, which element is wired, driven element ≈ 0.47λ, which way to point it,
   reflector ≈ 0.55λ, gain in dBi = 10 log₁₀(ratio), more directors, and +3 dB doubling the received power.
   Placed in Real World → Chips & Electronics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · Yagi Antenna';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, ROD = '#7d8496', BOOM = '#5d6475', COAX = '#2f3445', WAVE = '58,110,200', CUR = ORG;
  const W0 = 1.6;   // on-screen oscillation of the currents (rad/s): about a quarter of a cycle per second, calm
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const clip = (ctx, x, y, w, h) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); };
  // a word on the canvas (through the translation table), shrunk to fit maxW
  const word = (ctx, key, x, y, col = SOFT, size = 15, align = 'center', maxW = 150) => { const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const data = (ctx, list, x = 716, y = 230, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- one rod with the current sloshing along it ----
     the current is largest at the middle and zero at the tips (a half-wave pattern); its size and direction follow
     cos(W0 t + ph), drawn as an orange band beside the rod and a small arrow at the middle. Complete at t = 0. */
  const rod = (ctx, x, yc, half, ph = 0, amp = 1, o = {}) => {
    const c = Math.cos(now() * W0 + ph) * amp, gap = o.gap ? 5 : 0;
    // the current band (width ∝ current, half-cosine along the rod)
    if (Math.abs(c) > 0.02 && half > 6) { ctx.fillStyle = 'rgba(240,140,40,.30)'; ctx.beginPath(); ctx.moveTo(x, yc - half);
      for (let k = 0; k <= 20; k++) { const y = yc - half + k * half / 10, s = Math.cos(Math.PI * (y - yc) / (2 * half)); ctx.lineTo(x + 3 + 9 * Math.abs(c) * s, y); }
      for (let k = 20; k >= 0; k--) { const y = yc - half + k * half / 10, s = Math.cos(Math.PI * (y - yc) / (2 * half)); ctx.lineTo(x - 3 - 9 * Math.abs(c) * s, y); } ctx.closePath(); ctx.fill(); }
    ctx.lineCap = 'round'; line(ctx, x, yc - half, x, yc - gap, o.col || ROD, o.lw || 5); line(ctx, x, yc + gap, x, yc + half, o.col || ROD, o.lw || 5); ctx.lineCap = 'butt';
    if (half > 14 && Math.abs(c) > 0.08) { const L = Math.min(half * 0.55, 26) * c, y0 = yc - (o.gap ? half * 0.45 : 0); arrow(ctx, x + 14, y0 + L / 2, x + 14, y0 - L / 2, CUR, 2.5); } };

  /* ---- a Yagi seen from above: boom along x, rods across it ----
     els: [[position along the boom (px), half-length (px), kind]] kind 'R' reflector, 'D' driven, 'd' director.
     The parasitic rods carry smaller currents, a little out of step with the driven one (honest for any Yagi). */
  const yagi = (ctx, x0, y, els, o = {}) => { const last = els[els.length - 1][0];
    line(ctx, x0 - 14, y, x0 + last + 16, y, BOOM, 7);
    els.forEach(([p, h, k], i) => { const ph = k === 'R' ? 0.9 : k === 'D' ? 0 : -0.7 * (i - 1), amp = k === 'D' ? 1 : k === 'R' ? 0.75 : Math.max(0.35, 0.7 - 0.07 * (i - 2));
      rod(ctx, x0 + p, y, h, ph, amp, { gap:k === 'D' && o.gap, col:k === 'D' && o.gap ? '#8a6d1c' : ROD });
      ctx.fillStyle = BOOM; U.rr(ctx, x0 + p - 5, y - 5, 10, 10, 2); ctx.fill(); }); };
  // a standard array in units of λ: reflector 0.55λ, driven 0.47λ, directors 0.45λ … 0.40λ
  const ARR = n => { const e = [[0, 0.275, 'R'], [0.2, 0.235, 'D']]; for (let i = 0; i < n; i++) e.push([0.3 + 0.25 * i, (0.45 - Math.min(0.05, i * 0.01)) / 2, 'd']); return e; };
  const scaled = (arr, ppl) => arr.map(([p, h, k]) => [p * ppl, h * ppl, k]);

  /* ---- waves leaving the array: strong toward dir, weaker to the sides, a small back lobe ---- */
  const waves = (ctx, x, y, dir, rmax, o = {}) => { const t = now(), sp = o.speed || 34, gapR = o.gap || 46, n = Math.ceil(rmax / gapR) + 1;
    ctx.lineCap = 'round';
    for (let k = 0; k < n; k++) { const r = ((t * sp + k * gapR) % (n * gapR)) + 14; if (r > rmax) continue; const fade = 1 - r / rmax;
      const seg = (a0, a1, al, lw) => { ctx.strokeStyle = 'rgba(' + WAVE + ',' + (al * fade).toFixed(3) + ')'; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, dir + a0, dir + a1); ctx.stroke(); };
      seg(-0.42, 0.42, 0.85, 4); seg(-0.85, -0.42, 0.35, 3); seg(0.42, 0.85, 0.35, 3);
      if (r < rmax * (o.back || 0.35)) seg(Math.PI - 0.4, Math.PI + 0.4, 0.3, 2.5); }
    ctx.lineCap = 'butt'; };

  /* ---- a TV tower (side view) with rings spreading from its top ---- */
  const tower = (ctx, x, yb, h, rmax = 140) => { const t = now(), yt = yb - h;
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22, yb); ctx.lineTo(x, yt); ctx.lineTo(x + 22, yb); ctx.stroke();
    for (let k = 1; k < 6; k++) { const y = yb - k * h / 6, w = 22 * (1 - k / 6); line(ctx, x - w, y, x + w, y, '#a6abbf', 2); }
    circ(ctx, x, yt, 5, RED);
    for (let k = 0; k < 4; k++) { const r = ((t * 30 + k * rmax / 4) % rmax) + 8; ctx.strokeStyle = 'rgba(' + WAVE + ',' + (0.55 * (1 - r / rmax)).toFixed(3) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, yt, r, -1.1, 1.1); ctx.stroke(); } };

  /* ---- four-option rounds: picture on the left, options on the right.
     Long options shrink on one line down to 17px, then wrap onto two lines (and only then shrink further). ---- */
  const fitLines = (ctx, s, maxW) => { const meas = (f, q) => { ctx.font = '800 ' + f + 'px Nunito, "Noto Sans", sans-serif'; return ctx.measureText(q).width; };
    for (let f = 20; f >= 17; f--) if (meas(f, s) <= maxW) return { f, rows:[s] };
    for (let f = 17; f >= 12; f--) { const ws = s.split(' '), rows = []; let cur = '';
      ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && meas(f, c) > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
      if (rows.length <= 2 && rows.every(r => meas(f, r) <= maxW)) return { f, rows }; }
    return { f:12, rows:[s] }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK;
      ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20);
      ctx.save(); const s = T(o), L = fitLines(ctx, s, 340); ctx.restore();
      if (L.rows.length === 1) txt(ctx, L.rows[0], 574, y + 44, col, L.f);
      else L.rows.forEach((q, j) => txt(ctx, q, 574, y + 32 + j * (L.f + 5), col, L.f)); }); };
    return r; };

  /* ================= round pictures ================= */
  // R1: a wave leaves the transmitter and runs along a metre ruler; the slider sets the spacing of its crests
  const r1 = (ctx, v) => { const t = now(), x0 = 120, x1 = 680, y = 300, A = 46, ppm = 200, lp = Math.max(0, v) * ppm;
    tower(ctx, 70, 430, 230, 60);
    line(ctx, x0, y, x1, y, '#d6dbe8', 1.5);
    if (lp >= 4) { const u = Math.min(60, lp * 1.1);   // crest speed on screen, capped so short waves never flicker
      ctx.strokeStyle = 'rgb(' + WAVE + ')'; ctx.lineWidth = 3.5; ctx.beginPath();
      for (let x = x0; x <= x1; x += 2) { const yy = y - A * Math.sin(TAU * (x - x0 - u * t) / lp); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
      // a bracket over one wavelength, riding with a crest
      if (lp <= 520) { let cx = x0 + ((u * t + lp / 4) % lp); if (cx + lp > x1) cx -= lp * Math.ceil((cx + lp - x1) / lp); if (cx >= x0 - 1) {
        line(ctx, cx, y - A - 16, cx + lp, y - A - 16, VIO, 2); line(ctx, cx, y - A - 24, cx, y - A - 8, VIO, 2); line(ctx, cx + lp, y - A - 24, cx + lp, y - A - 8, VIO, 2);
        txt(ctx, 'λ', cx + lp / 2, y - A - 24, VIO, 20, 'center'); } } }
    // the ruler, in metres
    const ry = 420; ctx.fillStyle = '#fff6d8'; U.rr(ctx, x0 - 10, ry - 4, x1 - x0 + 20, 40, 6); ctx.fill(); ctx.strokeStyle = '#c9a74a'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k <= 28; k++) { const x = x0 + k * ppm / 10; if (x > x1) break; line(ctx, x, ry - 4, x, ry + (k % 5 ? 6 : k % 10 ? 12 : 18), '#8a6d1c', k % 10 ? 1.5 : 2.5);
      if (k % 5 === 0) txt(ctx, fmt(k / 10), x, ry + 32, '#6b5418', 14, 'center'); }
    txt(ctx, 'm', x1 + 16, ry + 32, '#6b5418', 14, 'center');
    data(ctx, ['f = 600 MHz', 'c = 3 × 10⁸ m/s']); };

  // R2: the driven element close up: a split dipole fed at its centre, beside a bar one wavelength long
  const r2 = (ctx, v) => { const cx = 400, y = 300, ppc = 8, half = Math.max(0, v) * ppc / 2;
    // the λ bar (0.60 m)
    const lx = cx - 240; line(ctx, lx, 170, lx + 480, 170, VIO, 3); line(ctx, lx, 160, lx, 180, VIO, 3); line(ctx, lx + 480, 160, lx + 480, 180, VIO, 3);
    txt(ctx, 'λ = 0.60 m', cx, 156, VIO, 17, 'center');
    // waves leave the dipole broadside (up and down the page)
    clip(ctx, 20, 186, 670, 320); waves(ctx, cx, y, -Math.PI / 2, 120, { back:0, gap:40 }); waves(ctx, cx, y, Math.PI / 2, 120, { back:0, gap:40 }); ctx.restore();
    // the rod lies across the page here, so draw it rotated
    ctx.save(); ctx.translate(cx, y); ctx.rotate(-Math.PI / 2); rod(ctx, 0, 0, half, 0, 1, { gap:true, col:'#8a6d1c', lw:6 }); ctx.restore();
    // the cable from the centre gap down to the receiver
    line(ctx, cx - 4, y + 4, cx - 4, 470, COAX, 4); line(ctx, cx + 4, y + 4, cx + 4, 470, COAX, 4);
    ctx.fillStyle = '#e8ebf3'; U.rr(ctx, cx - 34, 466, 68, 30, 6); ctx.fill(); ctx.strokeStyle = BOOM; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, cx + 18, 481, 5, null, BOOM, 2);
    word(ctx, 'cable', cx + 46, 440, SOFT, 15, 'left');
    data(ctx, ['f = 500 MHz', 'L ≈ 0.47λ']); };

  // R3: a map: a house with a Yagi on its roof turning slowly (no beam drawn), and a TV tower to the east
  const r3 = ctx => { const t = now();
    ctx.fillStyle = '#eef6ea'; U.rr(ctx, 24, 116, 480, 390, 14); ctx.fill(); ctx.strokeStyle = '#c7d8c0'; ctx.lineWidth = 2; ctx.stroke();
    // compass
    const nx = 60, ny = 170; arrow(ctx, nx, ny + 26, nx, ny - 22, INK, 3); txt(ctx, 'N', nx, ny - 28, INK, 17, 'center'); txt(ctx, 'E', nx + 34, ny + 8, SOFT, 15, 'center'); line(ctx, nx, ny + 2, nx + 24, ny + 2, SOFT, 2);
    // a road
    ctx.fillStyle = '#d9dde6'; ctx.fillRect(24, 420, 480, 26);
    for (let k = 0; k < 8; k++) ctx.fillRect(40 + k * 60, 431, 30, 4);
    // the tower (seen from above: a lattice square) sending out rings
    clip(ctx, 24, 116, 480, 390); const tx = 440, ty = 250; for (let k = 0; k < 5; k++) { const r = ((t * 26 + k * 46) % 230) + 10; ctx.strokeStyle = 'rgba(' + WAVE + ',' + (0.5 * (1 - r / 240)).toFixed(3) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(tx, ty, r, 0, TAU); ctx.stroke(); } ctx.restore();
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(tx - 14, ty - 14, 28, 28); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 2; ctx.strokeRect(tx - 14, ty - 14, 28, 28); line(ctx, tx - 14, ty - 14, tx + 14, ty + 14, '#8a8fa8', 2); line(ctx, tx + 14, ty - 14, tx - 14, ty + 14, '#8a8fa8', 2); circ(ctx, tx, ty, 5, RED);
    word(ctx, 'TV tower', tx, ty + 40, SOFT, 15, 'center', 110);
    // the house roof seen from above
    const hx = 170, hy = 300; ctx.fillStyle = '#d98a6a'; ctx.fillRect(hx - 80, hy - 60, 160, 120); ctx.strokeStyle = '#a65d42'; ctx.lineWidth = 2; ctx.strokeRect(hx - 80, hy - 60, 160, 120); line(ctx, hx - 80, hy, hx + 80, hy, '#a65d42', 2);
    word(ctx, 'house', hx, hy + 110, SOFT, 15, 'center', 150);
    // the Yagi on its mast, turning slowly all the way round
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(t * 0.45 + 2.2); ctx.translate(-78, 0); yagi(ctx, 0, 0, scaled(ARR(4), 150)); ctx.restore(); circ(ctx, hx, hy, 7, '#3f4456'); };

  // R4: a 2 m band Yagi; the slider sets the reflector, the others are drawn to their usual sizes
  const r4 = (ctx, v) => { const ppm = 160, y = 320, x0 = 110, els = scaled(ARR(4), 2 * ppm); els[0][1] = Math.max(0, v) * ppm / 2;
    clip(ctx, 20, 120, 670, 390); waves(ctx, x0 + els[1][0], y, 0, 420, { back:0.3 }); ctx.restore();
    yagi(ctx, x0, y, els);
    const lead = (x, y0, y1) => { ctx.setLineDash([3, 4]); line(ctx, x, y0, x, y1, '#a6abbf', 1.5); ctx.setLineDash([]); };
    lead(x0 + els[1][0], 148, y - els[1][1] - 8); lead(x0 + els[3][0], 148, y - els[3][1] - 8); lead(x0, 488, y + els[0][1] + 8);
    word(ctx, 'reflector', x0, 504, SOFT, 15, 'center', 110); word(ctx, 'driven element', x0 + els[1][0], 140, SOFT, 15, 'center', 120);
    word(ctx, 'directors', x0 + els[3][0], 140, SOFT, 15, 'center', 120);
    // 2 m scale bar
    const sx = 360; line(ctx, sx, 492, sx + 2 * ppm, 492, VIO, 3); line(ctx, sx, 482, sx, 502, VIO, 3); line(ctx, sx + 2 * ppm, 482, sx + 2 * ppm, 502, VIO, 3); txt(ctx, 'λ = 2.0 m', sx + ppm, 478, VIO, 16, 'center');
    data(ctx, ['f = 150 MHz', 'λ = 2.0 m', 'R ≈ 0.55λ']); };

  // R5: a Yagi on its mast clamp; the cable disappears into the clamp box, so the picture does not say where it goes
  const r5 = ctx => { const y = 290, x0 = 80, els = scaled(ARR(5), 260);
    yagi(ctx, x0, y, els);
    const cx = x0 + 110; ctx.fillStyle = '#3f4456'; U.rr(ctx, cx - 22, y - 14, 44, 28, 5); ctx.fill();
    ctx.strokeStyle = COAX; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, y + 14); ctx.bezierCurveTo(cx, y + 90, cx + 34, y + 120, cx + 26, 480); ctx.stroke();
    word(ctx, 'cable', cx + 40, 476, SOFT, 15, 'left');
    word(ctx, 'reflector', x0, y - els[0][1] - 12, SOFT, 15, 'center', 110);
    word(ctx, 'driven element', x0 + els[1][0] + 6, y + els[1][1] + 26, SOFT, 15, 'center', 120);
    word(ctx, 'directors', x0 + (els[2][0] + els[6][0]) / 2 + 20, y - els[2][1] - 14, SOFT, 15, 'center', 170); };

  // R6: a polar plot of the beam (in dB, turning slowly) around a small Yagi; the slider sets the forward gain
  const r6 = (ctx, v) => { const cx = 330, cy = 318, R0 = 52, k = 4.6, rot = now() * 0.35, g = Math.max(0, v);
    const bw = 1.6 / Math.sqrt(Math.pow(10, g / 10) + 1);      // a higher gain gives a narrower main lobe
    const pat = th => { let a = Math.abs(((th + Math.PI) % TAU + TAU) % TAU - Math.PI), f = g - 12 * Math.pow(a / bw, 2), b = g - 14 - 12 * Math.pow((Math.PI - a) / (bw * 1.6), 2); return Math.max(-9, f, b); };
    const rad = d => R0 + k * Math.max(-9, d);
    // grid rings at 0, 10, 20 and 30 dBi; the dashed ring is the isotropic antenna (0 dBi)
    [0, 10, 20, 30].forEach(d => { ctx.setLineDash(d ? [] : [6, 5]); circ(ctx, cx, cy, rad(d), null, d ? '#d6dbe8' : SOFT, d ? 1.5 : 2.5); ctx.setLineDash([]); txt(ctx, String(d), cx + 4, cy - rad(d) - 4, SOFT, 13); });
    line(ctx, cx - rad(0) * 0.707, cy - rad(0) * 0.707, cx - 150, cy - 150, '#8a8fa8', 1.5); word(ctx, 'isotropic', cx - 154, cy - 156, SOFT, 14, 'right', 120);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    for (let s = 0; s < 4; s++) { const a = s * Math.PI / 2; line(ctx, 0, 0, rad(30) * Math.cos(a), rad(30) * Math.sin(a), '#eceff5', 1); }
    ctx.fillStyle = 'rgba(123,92,255,.16)'; ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i <= 180; i++) { const th = i / 180 * TAU, r = rad(pat(th)); i ? ctx.lineTo(r * Math.cos(th), r * Math.sin(th)) : ctx.moveTo(r * Math.cos(th), r * Math.sin(th)); } ctx.closePath(); ctx.fill(); ctx.stroke();
    yagi(ctx, -44, 0, scaled(ARR(4), 82));
    ctx.restore();
    txt(ctx, 'dBi', cx + rad(30) * 0.72 + 10, cy - rad(30) * 0.72, SOFT, 14);
    data(ctx, ['P ÷ P_iso = 20', 'log₁₀ 2 ≈ 0.30']); };

  // R7: a short Yagi and a long one, both working; no beams drawn
  const r7 = ctx => { yagi(ctx, 120, 215, scaled(ARR(1), 200)); yagi(ctx, 120, 405, scaled(ARR(6), 200));
    txt(ctx, '3', 60, 222, VIO, 22, 'center'); txt(ctx, '8', 60, 412, VIO, 22, 'center');
    word(ctx, 'elements', 60, 246, SOFT, 13, 'center', 76); word(ctx, 'elements', 60, 436, SOFT, 13, 'center', 76); };

  // R8: the same tower reaches a dipole and a Yagi; the bars show the received power
  const r8 = (ctx, v) => { const bx = 400, pp = 6;
    clip(ctx, 20, 116, 670, 400); tower(ctx, 70, 480, 300, 200); ctx.restore();
    // the dipole (top) and the Yagi (bottom), both facing the tower
    rod(ctx, 250, 230, 34, 0, 0.6, { gap:true, col:'#8a6d1c' });
    ctx.save(); ctx.translate(320, 400); ctx.scale(-1, 1); yagi(ctx, 0, 0, scaled(ARR(5), 140), { gap:true }); ctx.restore();
    word(ctx, 'dipole', 250, 292, SOFT, 15, 'center'); word(ctx, 'Yagi', 250, 470, SOFT, 15, 'center');
    // power bars, 0 … 40 µW
    const bar = (y, p, col) => { ctx.fillStyle = '#eef0f6'; U.rr(ctx, bx, y - 16, 40 * pp, 32, 8); ctx.fill(); if (p > 0) { ctx.fillStyle = col; U.rr(ctx, bx, y - 16, Math.max(8, Math.min(40, p) * pp), 32, 8); ctx.fill(); } };
    bar(230, 5, '#9aa0b5'); bar(400, Math.max(0, v), VIO);
    [0, 10, 20, 30, 40].forEach(q => { line(ctx, bx + q * pp, 440, bx + q * pp, 448, SOFT, 2); txt(ctx, String(q), bx + q * pp, 466, SOFT, 13, 'center'); });
    txt(ctx, 'µW', bx + 40 * pp + 12, 466, SOFT, 13);
    // signal arriving as dots along each feed cable (rate follows each antenna's power; the Yagi's follows the slider)
    const t = now(); [[262, 230, 5], [330, 400, Math.max(0, v)]].forEach(([x, y, p]) => { const n = 3, sp = 0.25 + 0.03 * Math.min(40, p);
      line(ctx, x, y, bx - 6, y, COAX, 3); for (let i = 0; i < n; i++) { const f = (t * sp + i / n) % 1; dot(ctx, x + f * (bx - 6 - x), y, '#f0a040', 4); } });
    txt(ctx, '5 µW', bx + 5 * pp + 14, 237, SOFT, 17); txt(ctx, '+6 dB', 250, 494, VIO, 17, 'center'); };

  /* ================= H99 · The Yagi antenna ================= */
  G('w-chip')('H99', 'hsyagi', '📶', 'Yagi Antenna', 'The Yagi Antenna: λ = c/f, Gain in dBi',
    'A <b>Yagi–Uda antenna</b> is a row of metal rods on a boom, and every size in it comes from the wavelength <b>λ = c ÷ f</b>. Only the <b>driven element</b>, a split dipole about <b>0.47λ</b> long, is wired to the cable. Behind it sits a longer <b>reflector</b> (≈ 0.55λ) and in front a row of shorter <b>directors</b> (≈ 0.40–0.45λ). The wave induces currents in these loose rods, and the waves they give off add up toward the directors and cancel behind, so the antenna <b>beams</b> its power one way. The <b>gain</b> in dBi is <b>10 log₁₀</b> of the power ratio compared with an isotropic antenna: 10 dB is ×10 and every <b>+3 dB doubles</b> the power. More directors give a narrower beam and more gain.',
    'λ = c ÷ f      driven ≈ 0.47λ      reflector ≈ 0.55λ      directors ≈ 0.40–0.45λ      G (dBi) = 10 log₁₀(P ÷ P_iso)      +3 dB ≈ ×2',
    'Change MHz into Hz (× 10⁶) before dividing, and keep λ in metres. For decibels, 10 dB means ×10 and 3 dB means about ×2.',
    'Look at the TV antennas on the roofs near you: they all point the same way, with their short rods aimed at the nearest TV tower. Count the rods on one and guess its gain.',
    [ pic('Find the wavelength', 'A TV transmitter broadcasts at <b>600 MHz</b>. Radio waves travel at <b>c = 3 × 10⁸ m/s</b>. Set the wavelength <b>λ = c ÷ f</b> in metres.', 0.5, [0, 2, 0.05, 'wavelength (m)'],
        '600 MHz = 600 000 000 Hz = 6 × 10⁸ Hz, so λ = c ÷ f = (3 × 10⁸) ÷ (6 × 10⁸) = 0.5 m. Every rod of the antenna is sized from this length.', r1),
      chp('Which rod is wired?', 'A Yagi has a reflector, a driven element and a row of directors. Which of them is connected to the cable?', ['Only the reflector', 'Only the driven element', 'Only the last director', 'Every rod on the boom'], 2,
        'Only the driven element (a split dipole) is connected to the cable. The reflector and directors are parasitic: the wave induces currents in them, and the waves they give off add up in front and cancel behind.', r5),
      pic('Cut the driven element', 'A Yagi for <b>500 MHz</b> has a wavelength <b>λ = 0.60 m</b>. Its driven element is a dipole about <b>0.47λ</b> long. Set its length in centimetres.', 28.2, [0, 60, 0.2, 'driven element (cm)'],
        '0.47 × 0.60 m = 0.282 m = 28.2 cm. It is a little shorter than half a wavelength (30 cm) because a real rod of some thickness resonates slightly short.', r2),
      chp('Point it right', 'A TV tower stands <b>east</b> of a house. The family fixes a Yagi on the roof. Which way should the antenna face?', ['Reflector toward the tower', 'Directors toward the tower', 'Rod tips aimed at the tower', 'Boom side-on to the tower'], 2,
        'A Yagi picks up best along its boom from the director end: the reflector sits behind and the directors lead the way. So the directors must point east, at the tower.', r3),
      pic('Size the reflector', 'A Yagi for the <b>2 m</b> band works at <b>150 MHz</b>, so <b>λ = 2.0 m</b>. Its reflector is about <b>0.55λ</b> long. Set the reflector length in metres.', 1.1, [0, 2, 0.01, 'reflector (m)'],
        '0.55 × 2.0 m = 1.10 m. The reflector is the longest rod: the driven element is about 0.47 × 2.0 = 0.94 m and the directors about 0.40–0.45 × 2.0 = 0.80–0.90 m.', r4),
      pic('Gain in decibels', 'A Yagi sends <b>20 times</b> more power toward the tower than an isotropic antenna (one that sends equally in all directions). Its gain is <b>10 log₁₀ 20</b> dBi. Use <b>log₁₀ 2 ≈ 0.30</b> and set the gain in dBi.', 13, [0, 30, 1, 'gain (dBi)'],
        '10 log₁₀ 20 = 10 × (log₁₀ 2 + log₁₀ 10) = 10 × (0.30 + 1) = 13 dBi. A ratio of 10 is 10 dB, and each doubling adds about 3 dB.', r6),
      chp('More directors', 'You lengthen a Yagi from <b>3</b> elements to <b>8</b> by adding more directors along a longer boom. What happens to its beam?', ['Wider beam, less gain', 'The beam turns backward', 'Narrower beam, more gain', 'No change at all'], 3,
        'More directors in a longer row line up more waves in the forward direction, so the main lobe gets narrower and the gain rises, though each extra director adds less than the one before. The long antenna must then be aimed more carefully.', r7),
      pic('Double, double', 'A simple dipole delivers <b>5 µW</b> to a receiver. A Yagi with <b>6 dB</b> more gain replaces it, aimed at the same tower. Every <b>+3 dB</b> doubles the power. Set the received power in µW.', 20, [0, 40, 1, 'power (µW)'],
        '+6 dB = +3 dB + 3 dB, so the power doubles twice: 5 µW × 2 × 2 = 20 µW (exactly, 10^0.6 ≈ 3.98, so about 19.9 µW).', r8) ]);
})();

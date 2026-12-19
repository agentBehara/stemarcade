/* ================= HIGH SCHOOL · Real world · RF link lab (syllabus topic H71) =================
   Radio engineering with decibels: an amplifier's gain in dB, what +3 dB means, a microwave link budget
   between two dish towers, the 6 dB cost of doubling the distance, matching a cable to an antenna
   (reflection coefficient and VSWR with a live standing-wave envelope) and thermal noise N = kTB.
   Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Telecom · Radio Links';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const STEEL = '#8b93a7', STEELD = '#5d6475', SKY = '#eaf1fb', GROUND = '#c9cfdc', WAVE = '#6f8fe0';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---- building blocks ---- */
  // lattice tower from ground y0 up to y1, centred on x
  const tower = (ctx, x, y0, y1, w = 26) => { line(ctx, x - w, y0, x - 6, y1, STEELD, 3); line(ctx, x + w, y0, x + 6, y1, STEELD, 3);
    const n = 6; for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, ya = y0 + (y1 - y0) * f0, yb = y0 + (y1 - y0) * f1, wa = w - (w - 6) * f0, wb = w - (w - 6) * f1;
      line(ctx, x - wa, ya, x + wb, yb, STEEL, 1.5); line(ctx, x + wa, ya, x - wb, yb, STEEL, 1.5); line(ctx, x - wb, yb, x + wb, yb, STEEL, 1.5); } };
  // parabolic dish at (x, y) facing right (dir = 1) or left (dir = -1)
  const dish = (ctx, x, y, dir) => { ctx.fillStyle = '#e4e8f0'; ctx.strokeStyle = STEELD; ctx.lineWidth = 2; ctx.beginPath();
    ctx.ellipse(x, y, 10, 30, 0, dir > 0 ? Math.PI / 2 : -Math.PI / 2, dir > 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    line(ctx, x, y - 28, x + dir * 26, y, STEELD, 1.5); line(ctx, x, y + 28, x + dir * 26, y, STEELD, 1.5); dot(ctx, x + dir * 26, y, STEELD, 4); };
  // travelling wavefronts (arcs) from xa to xb at height y
  const fronts = (ctx, xa, xb, y, col = WAVE, k = 7) => { const t = now(), L = xb - xa; ctx.save(); ctx.beginPath(); ctx.rect(Math.min(xa, xb), y - 80, Math.abs(L), 160); ctx.clip();
    for (let i = 0; i < k; i++) { const f = ((t * 0.35 + i / k) % 1), x = xa + L * f, r = 14 + 46 * f; ctx.strokeStyle = col; ctx.globalAlpha = 0.85 - 0.5 * f; ctx.lineWidth = 2.5;
      ctx.beginPath(); if (L > 0) ctx.arc(x - r, y, r, -0.55, 0.55); else ctx.arc(x + r, y, r, Math.PI - 0.55, Math.PI + 0.55); ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.restore(); };
  // a radio box with a label and a vertical bar (fraction 0…1)
  const radio = (ctx, x, y, w, h, label, frac, col) => { ctx.fillStyle = '#39405a'; U.rr(ctx, x, y, w, h, 8); ctx.fill();
    ctx.fillStyle = '#20263a'; ctx.fillRect(x + w - 26, y + 8, 14, h - 16); const f = clamp(frac, 0, 1), n = 8;
    for (let i = 0; i < n; i++) if ((i + 0.5) / n <= f) { ctx.fillStyle = col; ctx.fillRect(x + w - 24, y + h - 10 - (i + 1) * (h - 18) / n + 1, 10, (h - 18) / n - 2); }
    txt(ctx, label, x + 10, y + h / 2 + 5, '#fff', 14); };
  // analogue meter: centre (x, y), radius r, scale lo…hi with ticks, needle at v
  const meter = (ctx, x, y, r, v, lo, hi, step, label) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r + 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = STEELD; ctx.lineWidth = 2; ctx.stroke();
    const ang = u => Math.PI + 0.2 + (Math.PI - 0.4) * (u - lo) / (hi - lo);
    for (let u = lo; u <= hi + 1e-9; u += step) { const a = ang(u); line(ctx, x + (r - 10) * Math.cos(a), y + (r - 10) * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), INK, 2);
      txt(ctx, fmt(u), x + (r - 26) * Math.cos(a), y + (r - 26) * Math.sin(a) + 5, SOFT, 12, 'center'); }
    const a = ang(clamp(v, lo, hi)); line(ctx, x, y, x + (r - 6) * Math.cos(a), y + (r - 6) * Math.sin(a), RED, 3); dot(ctx, x, y, INK, 5);
    txt(ctx, label, x, y + 24, INK, 15, 'center'); };
  // amplifier triangle with animated small input wave and larger output wave
  const amp = (ctx, x, y, label, aIn, aOut) => { const t = now();
    const wave = (x0, x1, a, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); for (let xx = x0; xx <= x1; xx += 3) { const yy = y + a * Math.sin((xx - x0) * 0.12 - t * 6); xx === x0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); };
    wave(x - 200, x - 72, aIn, BLU); wave(x + 72, x + 200, aOut, ORG);
    ctx.fillStyle = '#e9e4fb'; ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 70, y - 70); ctx.lineTo(x + 70, y); ctx.lineTo(x - 70, y + 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (label) txt(ctx, label, x - 18, y + 7, VIO, 20, 'center'); };
  // vertical power bar on a baseline
  const pbar = (ctx, x, base, h, col, top, bottom, dashed) => { if (dashed) { ctx.setLineDash([6, 5]); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, base - h, 44, h); ctx.setLineDash([]); }
    else { ctx.fillStyle = col; ctx.fillRect(x, base - h, 44, h); } txt(ctx, top, x + 22, base - h - 10, col, 16, 'center'); txt(ctx, bottom, x + 22, base + 22, SOFT, 14, 'center'); line(ctx, x - 8, base, x + 52, base, SOFT, 2); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: 2 mW in, 200 mW out; the slider turns the gain dial
  const r1 = (ctx, v) => { amp(ctx, 330, 300, '', 5, 34); pbar(ctx, 50, 470, 3, BLU, '2 mW', T('input')); pbar(ctx, 570, 470, 150, ORG, '200 mW', T('output'));
    meter(ctx, 810, 390, 90, v, 0, 40, 10, T('gain') + ' (dB)'); };
  // R2: +3 dB amplifier; output unknown (no bar drawn to scale)
  const r2 = ctx => { amp(ctx, 250, 270, '+3 dB', 10, 16); pbar(ctx, 30, 470, 70, BLU, '10 mW', T('input')); pbar(ctx, 420, 470, 110, ORG, '? mW', T('output'), true);
    txt(ctx, '+10 dB = × 10', 150, 440, SOFT, 15); txt(ctx, '+20 dB = × 100', 150, 466, SOFT, 15); };
  // two towers with dishes and the beam between them
  const link = (ctx, xa, xb, yTop, yG) => { ctx.fillStyle = GROUND; ctx.fillRect(0, yG, 690, 14); tower(ctx, xa, yG, yTop + 30); tower(ctx, xb, yG, yTop + 30);
    dish(ctx, xa + 8, yTop, 1); dish(ctx, xb - 8, yTop, -1); fronts(ctx, xa + 40, xb - 40, yTop); };
  // R3: link budget; the receiver's meter follows the slider (dBm)
  const r3 = (ctx, v) => { link(ctx, 110, 560, 190, 400); txt(ctx, T('path loss') + ' 100 dB', 335, 140, WAVE, 16, 'center');
    radio(ctx, 30, 410, 150, 54, T('transmitter'), 0.9, GRN); radio(ctx, 470, 410, 160, 54, T('receiver'), (v + 100) / 100, GRN);
    txt(ctx, 'P_t = 30 dBm', 40, 494, INK, 15); txt(ctx, 'G_t = 15 dB', 150, 300, INK, 15); txt(ctx, 'G_r = 15 dB', 520, 300, INK, 15, 'right');
    meter(ctx, 810, 380, 90, v, -100, 0, 20, T('received') + ' (dBm)'); };
  // R4: one mast, receivers at R and 2R; the beam spreads over 1 square then 4 squares; receiver bar at 2R drops by v dB
  const r4 = (ctx, v) => { const sx = 90, sy = 230, xa = 330, xb = 570, yG = 440; ctx.fillStyle = GROUND; ctx.fillRect(0, yG, 690, 14);
    line(ctx, sx, yG, sx, sy + 10, STEELD, 5); dot(ctx, sx, sy, RED, 7);
    ctx.save(); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(xb + 30, sy - 50 * (xb + 30 - sx) / (xb - sx)); ctx.lineTo(xb + 30, sy + 50 * (xb + 30 - sx) / (xb - sx)); ctx.closePath(); ctx.fillStyle = 'rgba(111,143,224,.12)'; ctx.fill(); ctx.restore();
    line(ctx, sx, sy, xb + 30, sy - 50 * (xb + 30 - sx) / (xb - sx), WAVE, 1.5); line(ctx, sx, sy, xb + 30, sy + 50 * (xb + 30 - sx) / (xb - sx), WAVE, 1.5);
    const sq = (x, h, n) => { ctx.fillStyle = 'rgba(255,210,63,.55)'; ctx.fillRect(x - h / 2, sy - h / 2, h, h); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.strokeRect(x - h / 2, sy - h / 2, h, h);
      for (let i = 1; i < n; i++) { line(ctx, x - h / 2 + i * h / n, sy - h / 2, x - h / 2 + i * h / n, sy + h / 2, ORG, 1.5); line(ctx, x - h / 2, sy - h / 2 + i * h / n, x + h / 2, sy - h / 2 + i * h / n, ORG, 1.5); } };
    const t = now(); ctx.save(); ctx.beginPath(); ctx.rect(sx, sy - 120, xb + 40 - sx, 240); ctx.clip();
    for (let i = 0; i < 6; i++) { const r = ((t * 70 + i * 90) % 540); ctx.strokeStyle = WAVE; ctx.globalAlpha = 0.7 - r / 900; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, r + 5, -0.25, 0.25); ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.restore();
    sq(xa, 50, 1); sq(xb, 100, 2);
    txt(ctx, 'R', xa, sy + 62, INK, 18, 'center'); txt(ctx, '2R', xb, sy + 74, INK, 18, 'center');
    // receiver bars on the ground, with a dB scale (8 px per dB)
    const base = 425, ref = 95, hb = Math.max(0, ref - 8 * v);
    ctx.fillStyle = GRN; ctx.fillRect(xa - 18, base - ref, 36, ref); ctx.fillStyle = GRN; ctx.fillRect(xb - 18, base - hb, 36, hb);
    line(ctx, xb - 30, base - ref, xb + 30, base - ref, SOFT, 1.5); ctx.setLineDash([5, 4]); line(ctx, xa + 20, base - ref, xb - 30, base - ref, SOFT, 1.5); ctx.setLineDash([]);
    if (v > 0) { arrow(ctx, xb + 44, base - ref, xb + 44, base - hb, RED, 2.5); txt(ctx, '− ' + fmt(v) + ' dB', xb + 52, base - (ref + hb) / 2 + 5, RED, 15); }
    txt(ctx, T('received power'), 40, 480, SOFT, 15); };
  // R5: cable feeding an antenna; incident and reflected pulses and the standing-wave envelope for the slider's VSWR
  const r5 = (ctx, v) => { const S = Math.max(1, v), g = (S - 1) / (S + 1), x0 = 130, x1 = 590, yc = 430, ye = 262, A = 54, t = now(), k = 2 * Math.PI / 230;
    ctx.fillStyle = '#39405a'; U.rr(ctx, 20, yc - 34, 110, 68, 8); ctx.fill(); txt(ctx, T('transmitter'), 75, yc + 5, '#fff', 13, 'center');
    line(ctx, x0, yc - 6, x1, yc - 6, '#2c3142', 3); line(ctx, x0, yc + 6, x1, yc + 6, '#2c3142', 3); line(ctx, x0, yc, x1, yc, '#d7a14a', 2);
    ctx.fillStyle = '#e9e4fb'; ctx.strokeStyle = VIO; ctx.lineWidth = 2; U.rr(ctx, x1, yc - 26, 92, 52, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'Z_L = 150 Ω', x1 + 46, yc + 6, VIO, 14, 'center');
    line(ctx, x1 + 46, yc - 26, x1 + 46, yc - 70, STEELD, 4); line(ctx, x1 + 26, yc - 70, x1 + 66, yc - 70, STEELD, 4);
    txt(ctx, T('cable') + '  Z₀ = 50 Ω', (x0 + x1) / 2, yc + 62, INK, 15, 'center');
    // pulses on the line: an incident bump moving right, its reflection (size Γ) moving left
    const per = 4, ph = (t % per) / per, L = x1 - x0, bump = (c, a, col) => { if (c < x0 - 40 || c > x1 + 40) return; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
      for (let x = Math.max(x0, c - 40); x <= Math.min(x1, c + 40); x += 2) { const y = yc - 16 - a * Math.exp(-(((x - c) / 16) ** 2)); x === Math.max(x0, c - 40) ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); };
    if (ph < 0.5) bump(x0 + L * ph * 2, 40, BLU); else bump(x1 - L * (ph - 0.5) * 2, 40 * g, RED);
    arrow(ctx, 150, yc + 32, 210, yc + 32, BLU, 2.5); txt(ctx, T('incident'), 218, yc + 37, BLU, 14); arrow(ctx, 570, yc + 32, 510, yc + 32, RED, 2.5); txt(ctx, T('reflected'), 502, yc + 37, RED, 14, 'right');
    // standing-wave envelope |V| along the cable (distance d from the load); maximum at the load since Z_L > Z₀
    const env = x => { const d = x1 - x; return Math.sqrt(1 + g * g + 2 * g * Math.cos(2 * k * d)); };
    ctx.fillStyle = 'rgba(111,143,224,.13)'; ctx.beginPath(); for (let x = x0; x <= x1; x += 3) ctx.lineTo(x, ye - A * env(x)); for (let x = x1; x >= x0; x -= 3) ctx.lineTo(x, ye + A * env(x)); ctx.closePath(); ctx.fill();
    [1, -1].forEach(s => { ctx.strokeStyle = WAVE; ctx.lineWidth = 2.5; ctx.beginPath(); for (let x = x0; x <= x1; x += 3) { const y = ye - s * A * env(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); });
    ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); for (let x = x0; x <= x1; x += 3) { const d = x1 - x, y = ye - A * (Math.cos(6 * t + k * d) + g * Math.cos(6 * t - k * d)); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    line(ctx, x0, ye, x1, ye, SOFT, 1);
    // label one maximum and one minimum (no numbers)
    const xm = x1 - 230, xn = x1 - 172.5; ctx.setLineDash([4, 4]); line(ctx, xm, ye - A * (1 + g), xm, ye, SOFT, 1.5); line(ctx, xn, ye - A * (1 - g), xn, ye, SOFT, 1.5); ctx.setLineDash([]);
    [['V_max', xm, ye - A * (1 + g) - 8], ['V_min', xn + 26, ye - A * (1 - g) - 30]].forEach(([s, x, y]) => { ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, x - 26, y - 15, 52, 20, 6); ctx.fill(); txt(ctx, s, x, y, INK, 14, 'center'); });
    line(ctx, xn, ye - A * (1 - g) - 4, xn + 14, ye - A * (1 - g) - 22, SOFT, 1.5);
    txt(ctx, T('standing wave on the cable'), 40, 140, SOFT, 15); };
  // R6: noise spectrum: band B shaded, band 2B outlined with '?'
  const r6 = ctx => { const x0 = 60, x1 = 480, yb = 400, t = now();
    line(ctx, x0, yb, x1, yb, INK, 2); line(ctx, x0, yb, x0, 150, INK, 2); txt(ctx, T('frequency'), x1, yb + 26, SOFT, 14, 'right'); txt(ctx, T('noise'), x0 + 8, 150, SOFT, 14);
    const bx = 150, bw = 110, top = 300;
    ctx.fillStyle = 'rgba(111,143,224,.25)'; ctx.fillRect(bx, top, bw, yb - top);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.strokeRect(bx, top - 2, 2 * bw, yb - top + 2); ctx.setLineDash([]);
    ctx.strokeStyle = BLU; ctx.lineWidth = 1.5; ctx.beginPath(); for (let x = x0 + 4; x <= x1; x += 4) { const y = top + 10 * Math.sin(x * 1.7 + t * 23) * Math.sin(x * 0.53 - t * 17); x === x0 + 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    txt(ctx, 'B = 10 MHz', bx + bw / 2, yb + 26, BLU, 15, 'center'); txt(ctx, '2B = 20 MHz', bx + bw * 1.5 + 30, top - 34, ORG, 15, 'center'); txt(ctx, '?', bx + bw * 1.5, top + 60, ORG, 30, 'center');
    txt(ctx, 'T = 290 K', 300, 180, INK, 16); txt(ctx, 'N = kTB', 300, 210, VIO, 18); };

  /* ================= H71 · RF link lab ================= */
  G('w-tech')('H71', 'hsrf', '📶', 'RF Link Lab', 'Radio Engineering: Decibels, Link Budgets and Matching',
    'Radio engineers compare powers in <b>decibels</b>: G = 10 log₁₀(P_out/P_in). A power in <b>dBm</b> is measured against 1 mW, so a whole radio link becomes simple adding and subtracting: <b>P_r = P_t + G_t + G_r − L</b>. In open space the power from a mast spreads out over an area that grows as R². Where a cable meets an antenna of a different impedance, part of the wave bounces back: <b>Γ = (Z_L − Z₀)/(Z_L + Z₀)</b>, and the incident and reflected waves make a standing wave with <b>VSWR = (1 + Γ)/(1 − Γ)</b>. Every receiver also hears thermal noise <b>N = kTB</b> from the random motion of electrons, set by the temperature T and the bandwidth B.',
    'G(dB) = 10 log₁₀(P_out/P_in)      P(dBm) = 10 log₁₀(P / 1 mW)      P_r = P_t + G_t + G_r − L      Γ = (Z_L − Z₀)/(Z_L + Z₀)      VSWR = (1 + |Γ|)/(1 − |Γ|)      N = kTB',
    'Decibels turn multiplying into adding: dB = 10 log₁₀(ratio). For a link, add the gains and subtract the losses. For matching, find Γ first, then the VSWR.',
    'Many phones show the signal strength in dBm (often between −50 and −110) in a status screen. Walk away from a Wi-Fi router in a long corridor and watch how the number falls each time you double your distance.',
    [ pic('Amplifier gain', 'An amplifier turns an input of <b>2 mW</b> into an output of <b>200 mW</b>. Set its gain in decibels, <b>G = 10 log₁₀(P_out/P_in)</b>.', 20, [0, 40, 1, 'gain (dB)'],
        '200 ÷ 2 = 100, and 10 × log₁₀(100) = 10 × 2 = 20 dB. Every factor of 10 in power adds 10 dB.', r1),
      chp('Plus three', 'A booster adds <b>+3 dB</b> to a <b>10 mW</b> signal. By roughly what factor does it multiply the power?', ['× 2', '× 3', '× 1.3', '× 10'], 1,
        '10^(3/10) = 10^0.3 ≈ 2, so +3 dB doubles the power: 10 mW becomes about 20 mW. A decibel is not a times-factor (× 3), and × 10 would be +10 dB.', r2),
      pic('Link budget', 'A transmitter sends <b>30 dBm</b> into a dish with <b>15 dB</b> gain. The receiving dish also has <b>15 dB</b> gain, and the path between the towers loses <b>100 dB</b>. Set the received power in dBm.', -40, [-100, 0, 1, 'received power (dBm)'],
        'In decibels you just add and subtract: 30 + 15 + 15 − 100 = −40 dBm. That is 0.0001 mW, a tenth of a microwatt, still plenty for a good receiver.', r3),
      pic('Twice as far', 'A receiver at distance <b>R</b> from a mast is moved to <b>2R</b>, twice as far, in open space. By how many decibels is the received power weaker?', 6, [0, 12, 1, 'weaker by (dB)'],
        'The power spreads over an area that grows as R², so at 2R the same power covers 4 times the area: 1/4 of the power. 10 log₁₀(4) ≈ 6 dB (two halvings, 3 dB + 3 dB).', r4),
      pic('Matching the antenna', 'A cable with <b>Z₀ = 50 Ω</b> feeds an antenna with <b>Z_L = 150 Ω</b>. Find <b>Γ = (Z_L − Z₀)/(Z_L + Z₀)</b>, then set the <b>VSWR = (1 + Γ)/(1 − Γ)</b>.', 3, [1, 6, 0.1, 'VSWR'],
        'Γ = (150 − 50)/(150 + 50) = 100/200 = 0.5, so VSWR = (1 + 0.5)/(1 − 0.5) = 1.5/0.5 = 3. Half the voltage wave bounces back, so 0.5² = 25 % of the power is reflected.', r5),
      chp('Wider band', 'A receiver at <b>T = 290 K</b> listens over a bandwidth of <b>B = 10 MHz</b>. The bandwidth is widened to <b>20 MHz</b>. What happens to the thermal noise power <b>N = kTB</b>?', ['It doubles', 'It halves', 'No change', 'It becomes 4 times bigger'], 1,
        'N = kTB is proportional to B, and T stays 290 K, so 2 × B gives 2 × N (3 dB more noise). It would be 4 times only if B went from 10 to 40 MHz.', r6) ]);
})();

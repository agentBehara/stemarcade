/* ================= HIGH SCHOOL · Real world · Wind turbine health (syllabus topic H115) =================
   A three-blade wind turbine on a hill, its rotor seen at a slant so the blades can be watched turning. Wind
   particles stream in from the left and slow down after passing the rotor (the turbine takes energy out of the air).
   A small status panel shows gently flickering bars for wind, rotor speed, vibration and temperature.
   Eight rounds: wind power P = ½ρAv³C_p, doubling the wind (8× the power), the Betz limit, the tip-speed ratio
   λ = ωR/v, rad/s to rpm, a vibration alarm, a bearing temperature trend and an anomaly in a sensor table.
   Placed in Real World → Energy.
   Motion rules: the wind and the rotor move at the speed GIVEN in each round (or, in round 5, at the student's own
   rpm on the slider), never at a speed set by whether the answer is right. Slider-driven parts (the power scales,
   the tip-speed arrow, the rpm dial) only draw the student's own value. The trend chart in round 7 shows the logged
   points only, with no line drawn on to the alarm; nothing in the table of round 8 is highlighted. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · Wind Turbine Health';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), DARK = '#3f4456', STEEL = '#8a90a2', WHITE = '#f7f8fb', LAB = '#4a4f63';
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, list, x = 545, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));
  // a part label on a white pill with a thin leader line; align 'left' puts the text right of (lx, ly)
  const tag = (ctx, key, px, py, lx, ly, align = 'left') => { line(ctx, px, py, lx, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    U.text(ctx, T(key), lx + (align === 'left' ? 2 : -2), ly, { size:14, color:LAB, align, bg:'rgba(255,255,255,.85)' }); };

  // fixed pseudo-random numbers (seeded once, never inside a draw)
  const RND = (() => { let s = 12345; const a = []; for (let i = 0; i < 400; i++) { s = (s * 1103515245 + 12345) % 2147483648; a.push(s / 2147483648); } return a; })();
  const WIND = Array.from({ length:46 }, (_, i) => ({ y:RND[i * 3], p:RND[i * 3 + 1], len:0.6 + 0.8 * RND[i * 3 + 2] }));

  /* ---- the turbine ----
     The rotor plane faces the wind (wind along +x). A blade at angle a (0 = straight up) is drawn with screen offset
     (0.5·L·sin a, −L·cos a): the rotor disc is seen at a slant. The nacelle sits behind the hub, downwind. */
  const SLANT = 0.5;
  const blade = (ctx, hx, hy, L, a) => { const ux = SLANT * Math.sin(a), uy = -Math.cos(a), n = Math.hypot(ux, uy) || 1, px = -uy / n, py = ux / n;
    const P = (f, w) => [hx + ux * L * f + px * w, hy + uy * L * f + py * w];
    poly(ctx, [P(0.08, 5), P(0.3, 8), P(1, 2), P(1, -1.5), P(0.3, -4), P(0.08, -4)], WHITE, '#9aa0b2', 1.5); };
  const turbine = (ctx, hx, hy, L, ang, gy, o = {}) => {
    const tw = Math.max(5, L * 0.07), tx = hx + L * 0.2;
    // tower from the ground up to the nacelle
    poly(ctx, [[tx - tw, gy], [tx + tw, gy], [tx + tw * 0.55, hy + 6], [tx - tw * 0.55, hy + 6]], '#e9ecf2', '#a3a9b9', 1.5);
    // nacelle (behind the hub, downwind)
    ctx.fillStyle = '#e3e7ef'; U.rr(ctx, hx + 2, hy - L * 0.075, L * 0.42, L * 0.15, L * 0.05); ctx.fill(); ctx.strokeStyle = '#99a0b2'; ctx.lineWidth = 1.5; ctx.stroke();
    if (o.glow) { ctx.fillStyle = 'rgba(232,110,50,' + o.glow + ')'; ctx.beginPath(); ctx.ellipse(hx + L * 0.12, hy, L * 0.07, L * 0.05, 0, 0, TAU); ctx.fill(); }
    // blades: the ones on the far side of the disc first
    const bl = [0, 1, 2].map(k => ang + k * TAU / 3);
    bl.filter(a => Math.sin(a) > 0).forEach(a => blade(ctx, hx, hy, L, a)); bl.filter(a => Math.sin(a) <= 0).forEach(a => blade(ctx, hx, hy, L, a));
    // hub nose cone pointing into the wind
    ctx.fillStyle = '#d7dbe5'; ctx.beginPath(); ctx.ellipse(hx - 2, hy, L * 0.06, L * 0.075, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#99a0b2'; ctx.lineWidth = 1.5; ctx.stroke();
    circ(ctx, hx, hy, Math.max(2.5, L * 0.03), '#c4c9d6'); };

  // wind particles moving to the right at vPx px/s; inside the rotor's height they slow to 2/3 after the rotor
  const wind = (ctx, x0, x1, y0, y1, vPx, hx, hy, L, alpha = 0.55) => { const t = now(), W = x1 - x0;
    ctx.lineCap = 'round';
    WIND.forEach(w => { const y = y0 + w.y * (y1 - y0), inDisc = Math.abs(y - hy) < L * 0.95, k = inDisc ? 2 / 3 : 1;
      const a = hx - x0, b = x1 - hx, Tt = a / vPx + b / (vPx * k), tau = fr(w.p + t / Tt) * Tt;
      const x = tau < a / vPx ? x0 + tau * vPx : hx + (tau - a / vPx) * vPx * k, sp = x < hx ? vPx : vPx * k, len = sp * 0.16 * w.len;
      const edge = Math.min(1, (x - x0) / 30, (x1 - x) / 30); if (edge <= 0) return;
      ctx.strokeStyle = 'rgba(70,130,210,' + (alpha * edge).toFixed(3) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x, y); ctx.stroke(); });
    ctx.lineCap = 'butt'; };

  // a small status panel: bars for wind, rotor, vibration, temperature; each flickers gently about a fixed level
  const glyph = (ctx, k, x, y) => { ctx.strokeStyle = DARK; ctx.fillStyle = DARK; ctx.lineWidth = 2;
    if (k === 0) { for (let j = 0; j < 3; j++) { ctx.beginPath(); for (let i = 0; i <= 10; i++) { const xx = x - 9 + i * 1.8, yy = y - 6 + j * 6 + 1.5 * Math.sin(i * 0.9); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
    else if (k === 1) { for (let j = 0; j < 3; j++) { const a = -Math.PI / 2 + j * TAU / 3; line(ctx, x, y, x + 9 * Math.cos(a), y + 9 * Math.sin(a), DARK, 2.5); } dot(ctx, x, y, DARK, 2.5); }
    else if (k === 2) { ctx.beginPath(); for (let i = 0; i <= 8; i++) { const xx = x - 9 + i * 2.25, yy = y + (i % 2 ? -6 : 6) * (i === 0 || i === 8 ? 0 : 1); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    else { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - 2.5, y - 9, 5, 12, 2.5) : ctx.rect(x - 2.5, y - 9, 5, 12); ctx.stroke(); circ(ctx, x, y + 5, 4, DARK); } };
  const panel = (ctx, x, y, levels) => { const t = now();
    ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x, y, 196, 66, 10); ctx.fill(); ctx.strokeStyle = '#b9bfcd'; ctx.lineWidth = 1.5; ctx.stroke();
    levels.forEach((lv, k) => { const bx = x + 12 + k * 46, by = y + 8, bh = 34;
      ctx.fillStyle = '#eef0f5'; ctx.fillRect(bx + 8, by, 14, bh); const f = Math.max(0.03, Math.min(1, lv + 0.035 * Math.sin(t * (0.9 + 0.37 * k) + k * 1.7)));
      ctx.fillStyle = 'rgba(58,111,216,.7)'; ctx.fillRect(bx + 8, by + bh * (1 - f), 14, bh * f); ctx.strokeStyle = '#aab0c0'; ctx.lineWidth = 1; ctx.strokeRect(bx + 8, by, 14, bh);
      glyph(ctx, k, bx + 15, y + 55); }); };

  /* ---- the scene: sky, hills, wind, one turbine; region (x0, y0)–(x1, y1) ----
     o.hx, o.hy: hub; o.L: blade length on screen; o.v: wind speed (m/s); o.w: rotor speed (rad/s);
     o.panel: [wind, rotor, vibration, temperature] levels 0…1 or null; o.disc: dashed swept circle; o.glow: bearing glow */
  const scene = (ctx, o = {}) => { const x0 = o.x0 || 14, x1 = o.x1 || 512, y0 = o.y0 || 114, y1 = o.y1 || 506, t = now();
    const hx = o.hx || 220, hy = o.hy || 240, L = o.L || 110, gy = o.gy || y1 - 40;
    ctx.save(); ctx.beginPath(); U.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.clip();
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#dcebfb'); g.addColorStop(1, '#f4f9ff'); ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    // slow clouds
    [[0.1, 0.12, 1], [0.55, 0.2, 0.8], [0.85, 0.08, 0.7]].forEach(([p, h, s]) => { const cx = x0 + fr(p + t * 0.006) * (x1 - x0 + 120) - 60, cy = y0 + h * (y1 - y0);
      ctx.fillStyle = 'rgba(255,255,255,.85)'; [[0, 0, 22], [20, -8, 18], [38, 0, 16], [18, 6, 18]].forEach(([dx, dy, r]) => circ(ctx, cx + dx * s, cy + dy * s, r * s, 'rgba(255,255,255,.85)')); });
    // far hill and ground
    ctx.fillStyle = '#cfe6c5'; ctx.beginPath(); ctx.moveTo(x0, gy - 10); ctx.quadraticCurveTo(x0 + (x1 - x0) * 0.35, gy - 70, x0 + (x1 - x0) * 0.7, gy - 18); ctx.quadraticCurveTo(x0 + (x1 - x0) * 0.85, gy - 40, x1, gy - 14); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a8d398'; ctx.beginPath(); ctx.moveTo(x0, gy + 6); ctx.quadraticCurveTo(hx, gy - 26, x1, gy + 10); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
    if (o.disc) { ctx.setLineDash([6, 5]); ctx.strokeStyle = 'rgba(123,92,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(hx, hy, L * SLANT, L, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(123,92,255,.08)'; ctx.beginPath(); ctx.ellipse(hx, hy, L * SLANT, L, 0, 0, TAU); ctx.fill(); }
    wind(ctx, x0, x1, y0 + 14, gy - 30, (o.v || 10) * 11, hx, hy, L);
    const ang = (o.ang != null ? o.ang : 0) + t * (o.w || 0);
    turbine(ctx, hx, hy, L, ang, gy - 8, o);
    if (o.over) o.over(ctx, ang);
    if (o.panel) panel(ctx, x0 + 10, y1 - 76, o.panel);
    ctx.restore();
    ctx.strokeStyle = '#b9c3d6'; ctx.lineWidth = 2; U.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.stroke();
    return { hx, hy, L, ang }; };

  // a vertical scale on the right: the bar and the pointer show the slider value only
  const gauge = (ctx, x, v, max, tick, unit, y1 = 226) => { const y0 = 470, Y = q => y0 - (y0 - y1) * Math.max(0, Math.min(1, q / max));
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 14, y1 - 8, 28, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= max + 1e-9; q += tick) { line(ctx, x + 14, Y(q), x + 24, Y(q), '#5d6475', 2); txt(ctx, fmt(Math.round(q * 100) / 100), x + 28, Y(q) + 5, SOFT, 14); }
    ctx.fillStyle = 'rgba(123,92,255,.25)'; ctx.fillRect(x - 9, Y(v), 18, y0 - Y(v));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 16, Y(v)); ctx.lineTo(x - 30, Y(v) - 8); ctx.lineTo(x - 30, Y(v) + 8); ctx.closePath(); ctx.fill();
    txt(ctx, unit, x, 500, SOFT, 15, 'center'); };

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      // split at the word break that best balances the two rows
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: R = 40 m, v = 10 m/s, ω = 1.5 rad/s; the swept circle is shaded; the power scale shows the slider
  const r1 = (ctx, v) => { scene(ctx, { hx:230, hy:250, L:118, v:10, w:1.5, disc:true, panel:[0.4, 0.7, 0.2, 0.35], over:(c, a) => {
      // the radius R from the hub to the top of the swept circle (fixed), and a label on the blade nearest the upper left
      line(c, 230, 250, 230, 132, VIO, 2.5); dot(c, 230, 132, VIO, 4); U.text(c, 'R', 238, 196, { size:17, color:VIO });
      let best = 0, bd = 9; for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3, d = Math.abs(Math.atan2(Math.sin(b + 0.9), Math.cos(b + 0.9))); if (d < bd) { bd = d; best = b; } }
      tag(c, 'blade', 230 + SLANT * Math.sin(best) * 118 * 0.6, 250 - Math.cos(best) * 118 * 0.6, 40, 150); } });
    tag(ctx, 'nacelle', 268, 246, 330, 196); tag(ctx, 'tower', 256, 380, 330, 340);
    txt(ctx, 'A = πR²', 120, 392, VIO, 17, 'center');
    data(ctx, ['R = 40 m', 'v = 10 m/s', 'ρ = 1.2 kg/m³', 'C_p = 0.4', 'π ≈ 3.14']); gauge(ctx, 860, v, 3, 0.5, 'MW'); };

  // R2: the same turbine at 6 m/s and at 12 m/s (tip-speed ratio kept, so the rotor turns twice as fast); bars: 150 kW and the slider
  const r2 = (ctx, v) => {
    scene(ctx, { x0:14, x1:262, y0:114, y1:506, hx:110, hy:250, L:78, v:6, w:0.9, gy:470 });
    scene(ctx, { x0:268, x1:516, y0:114, y1:506, hx:364, hy:250, L:78, v:12, w:1.8, gy:470 });
    txt(ctx, 'v = 6 m/s', 138, 140, VIO, 18, 'center'); txt(ctx, 'v = 12 m/s', 392, 140, VIO, 18, 'center');
    // power bars, same scale (0…2000 kW)
    const y0 = 470, y1 = 230, Y = q => y0 - (y0 - y1) * Math.max(0, Math.min(1, q / 2000));
    line(ctx, 560, y0, 930, y0, SOFT, 2);
    for (let q = 0; q <= 2000; q += 500) { line(ctx, 556, Y(q), 930, Y(q), '#e3e5ee', 1); txt(ctx, String(q), 550, Y(q) + 5, SOFT, 13, 'right'); }
    ctx.fillStyle = 'rgba(58,111,216,.55)'; ctx.fillRect(620, Y(150), 70, y0 - Y(150)); txt(ctx, '150', 655, Y(150) - 8, BLU, 16, 'center');
    ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(790, Y(v), 70, y0 - Y(v)); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(790, Y(v), 70, y0 - Y(v));
    txt(ctx, '6 m/s', 655, 494, SOFT, 15, 'center'); txt(ctx, '12 m/s', 825, 494, SOFT, 15, 'center'); txt(ctx, 'kW', 556, 218, SOFT, 14, 'right'); };

  // R3: the Betz limit; the wind slows behind the rotor; the two powers are shown as bars (no limit line drawn)
  const r3 = ctx => { scene(ctx, { hx:200, hy:236, L:110, v:10, w:1.5, panel:[0.4, 0.7, 0.2, 0.35] });
    const bx = 395, base = 400, s = 120 / 2.0;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, bx - 22, 196, 130, 236, 12); ctx.fill(); ctx.strokeStyle = '#b9bfcd'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = 'rgba(58,111,216,.55)'; ctx.fillRect(bx, base - 2.0 * s, 34, 2.0 * s); ctx.fillStyle = 'rgba(224,168,0,.7)'; ctx.fillRect(bx + 52, base - 1.4 * s, 34, 1.4 * s);
    line(ctx, bx - 8, base, bx + 96, base, SOFT, 2);
    txt(ctx, '2.0', bx + 17, base - 2.0 * s - 8, BLU, 15, 'center'); txt(ctx, '1.4', bx + 69, base - 1.4 * s - 8, '#a07800', 15, 'center'); txt(ctx, 'MW', bx + 43, 424, SOFT, 13, 'center');
    glyph(ctx, 0, bx + 17, 412); // wind
    ctx.fillStyle = '#c99700'; poly(ctx, [[bx + 72, 403], [bx + 64, 413], [bx + 69, 413], [bx + 66, 421], [bx + 75, 410], [bx + 70, 410]], '#c99700'); };

  // R4: tip-speed ratio; the rotor turns at the given 1.5 rad/s; the tip-speed arrow is the student's λ × v
  const r4 = (ctx, v) => { const m = scene(ctx, { hx:230, hy:250, L:118, v:10, w:1.5, panel:[0.4, 0.7, 0.2, 0.35] });
    // a dot riding on one blade tip
    const a = m.ang, tx = 230 + SLANT * Math.sin(a) * 118, ty = 250 - Math.cos(a) * 118; circ(ctx, tx, ty, 6, RED, '#fff', 2);
    tag(ctx, 'blade tip', tx, ty, 330, 150);
    data(ctx, ['R = 40 m', 'ω = 1.5 rad/s', 'v = 10 m/s']);
    // speed arrows to the same scale: wind 10 m/s, tip speed = λ × 10 m/s (slider)
    const sc = 3.2, x = 560; arrow(ctx, x, 360, x + 10 * sc, 360, BLU, 4); txt(ctx, 'v', x + 10 * sc + 12, 366, BLU, 17);
    const L = Math.max(0, v) * 10 * sc; if (L > 3) arrow(ctx, x, 420, x + L, 420, RED, 4); txt(ctx, 'λ × v', x, 452, RED, 16); };

  // R5: rad/s to rpm; the rotor turns at the student's rpm, a dial shows it too
  const r5 = (ctx, v) => { const w = Math.max(0, v) * TAU / 60; scene(ctx, { hx:230, hy:250, L:118, v:9, w, panel:[0.36, Math.min(1, v / 40), 0.2, 0.35] });
    data(ctx, ['ω = 1.57 rad/s', '2π rad = 360°', '1 min = 60 s', 'π ≈ 3.14']);
    const x = 820, y = 400, R = 72; circ(ctx, x, y, R, '#fff', DARK, 3);
    const A = q => Math.PI * 0.75 + Math.PI * 1.5 * Math.max(0, Math.min(1, q / 40));
    for (let q = 0; q <= 40; q += 5) { const a = A(q); line(ctx, x + (R - (q % 10 ? 7 : 13)) * Math.cos(a), y + (R - (q % 10 ? 7 : 13)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2);
      if (q % 10 === 0) txt(ctx, String(q), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = A(v); line(ctx, x, y, x + (R - 16) * Math.cos(a), y + (R - 16) * Math.sin(a), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'rpm', x, y + 40, SOFT, 15, 'center'); };

  // R6: vibration trend: a fixed wavy trace that has climbed to about 6.2 mm/s, with the alarm and trip lines
  const VIB = Array.from({ length:120 }, (_, i) => { const u = i / 119; return 2.1 + 4.1 / (1 + Math.exp(-(u - 0.62) * 14)) + 0.25 * Math.sin(i * 1.7) + 0.18 * Math.sin(i * 0.63 + 1); });
  const r6 = ctx => { scene(ctx, { y1:300, hx:200, hy:192, L:64, v:11, w:1.65, gy:292 });
    const x0 = 64, x1 = 500, y0 = 486, top = 322, Y = q => y0 - (y0 - top) * q / 12, t = now();
    ctx.fillStyle = '#fff'; U.rr(ctx, 14, 308, 498, 198, 12); ctx.fill(); ctx.strokeStyle = '#b9c3d6'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0, y0, x1, y0, SOFT, 2); line(ctx, x0, y0, x0, top - 4, SOFT, 2);
    [0, 4, 8, 12].forEach(q => txt(ctx, String(q), x0 - 8, Y(q) + 5, SOFT, 13, 'right')); txt(ctx, 'mm/s', x0 + 8, top + 4, SOFT, 13);
    ctx.setLineDash([7, 5]); line(ctx, x0, Y(4.5), x1, Y(4.5), ORG, 2); line(ctx, x0, Y(10), x1, Y(10), RED, 2); ctx.setLineDash([]);
    U.text(ctx, '4.5 ' + T('alarm'), x0 + 8, Y(4.5) - 6, { size:13, color:'#b85a10' }); U.text(ctx, '10 ' + T('trip'), x0 + 8, Y(10) - 6, { size:13, color:RED });
    // the trace; its newest end flickers gently about the same level (live data, same reading)
    ctx.strokeStyle = BLU; ctx.lineWidth = 2.5; ctx.beginPath();
    VIB.forEach((q, i) => { const jit = i > 110 ? 0.12 * Math.sin(t * 2.1 + i) : 0, xx = x0 + 4 + (x1 - x0 - 14) * i / 119, yy = Y(q + jit); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }); ctx.stroke();
    const last = VIB[119] + 0.12 * Math.sin(t * 2.1 + 119); dot(ctx, x0 + 4 + (x1 - x0 - 14), Y(last), BLU, 5); };

  // R7: bearing temperature: four logged points, a steady rotor, a warm glow in the nacelle; no line drawn on to the alarm
  const r7 = ctx => { const t = now(); scene(ctx, { y1:300, hx:190, hy:196, L:62, v:10, w:1.5, gy:292, glow:0.35 });
    // heat shimmer rising from the bearing at a steady rate
    for (let i = 0; i < 6; i++) { const p = fr(t * 0.35 + i / 6), x = 190 + 62 * 0.12 + 6 * Math.sin(i * 2 + p * 6), y = 196 - 6 - p * 46; dot(ctx, x, y, 'rgba(232,110,50,' + (0.5 * (1 - p)).toFixed(3) + ')', 3); }
    tag(ctx, 'main bearing', 190 + 62 * 0.12, 196, 330, 150);
    const x0 = 70, x1 = 498, y0 = 480, top = 326, X = h => x0 + (x1 - x0) * (h - 8) / 16, Y = c => y0 - (y0 - top) * (c - 40) / 50;
    ctx.fillStyle = '#fff'; U.rr(ctx, 14, 308, 498, 198, 12); ctx.fill(); ctx.strokeStyle = '#b9c3d6'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x0, y0, x1, y0, SOFT, 2); line(ctx, x0, y0, x0, top - 4, SOFT, 2);
    [40, 60, 80].forEach(c => { line(ctx, x0, Y(c), x1, Y(c), '#eceef4', 1); txt(ctx, String(c), x0 - 8, Y(c) + 5, SOFT, 13, 'right'); }); txt(ctx, '°C', x0 - 8, top - 2, SOFT, 13, 'right');
    for (let h = 8; h <= 24; h += 4) txt(ctx, (h < 10 ? '0' : '') + h + ':00', X(h), y0 + 18, SOFT, 12, 'center');
    ctx.setLineDash([7, 5]); line(ctx, x0, Y(80), x1, Y(80), RED, 2); ctx.setLineDash([]); U.text(ctx, '80 ' + T('alarm'), x1 - 4, Y(80) - 6, { size:13, color:RED, align:'right' });
    [[8, 52], [10, 56], [12, 60], [14, 64]].forEach(([h, c]) => dot(ctx, X(h), Y(c), ORG, 6));
    // the "now" marker at 14:00 breathes slowly
    const k = 0.5 + 0.5 * Math.sin(t * 1.6); circ(ctx, X(14), Y(64), 10 + 3 * k, null, 'rgba(227,119,44,' + (0.25 + 0.3 * k).toFixed(2) + ')', 2); };

  // R8: four identical turbines, each turning at its own logged rpm; the table lists the readings with nothing highlighted
  const ROWS = [['T1', '10.1', '14.4', '1.25', '61'], ['T2', '9.9', '14.2', '1.17', '62'], ['T3', '10.0', '14.3', '1.21', '83'], ['T4', '10.2', '14.6', '1.28', '63']];
  const r8 = ctx => { const t = now();
    ctx.save(); ctx.beginPath(); U.rr(ctx, 14, 114, 498, 168, 14); ctx.clip();
    const g = ctx.createLinearGradient(0, 114, 0, 282); g.addColorStop(0, '#dcebfb'); g.addColorStop(1, '#f4f9ff'); ctx.fillStyle = g; ctx.fillRect(14, 114, 498, 168);
    ctx.fillStyle = '#a8d398'; ctx.beginPath(); ctx.moveTo(14, 262); ctx.quadraticCurveTo(260, 236, 512, 262); ctx.lineTo(512, 282); ctx.lineTo(14, 282); ctx.closePath(); ctx.fill();
    wind(ctx, 14, 512, 124, 230, 105, 512, -1000, 0, 0.45);
    ROWS.forEach((r, i) => { const hx = 80 + i * 118, rpm = +r[2]; turbine(ctx, hx, 172, 46, i * 0.9 + t * rpm * TAU / 60, 252);
      U.text(ctx, r[0], hx + 10, 274, { size:14, color:LAB, align:'center', bg:'rgba(255,255,255,.85)' }); });
    ctx.restore(); ctx.strokeStyle = '#b9c3d6'; ctx.lineWidth = 2; U.rr(ctx, 14, 114, 498, 168, 14); ctx.stroke();
    // the table
    ctx.fillStyle = '#fff'; U.rr(ctx, 14, 292, 498, 214, 12); ctx.fill(); ctx.strokeStyle = '#b9c3d6'; ctx.lineWidth = 2; ctx.stroke();
    const cx = [52, 140, 236, 334, 446], hd = ['', 'v (m/s)', 'rpm', 'P (MW)', T('gearbox') + ' °C'];
    hd.forEach((h, j) => { if (!h) return; ctx.save(); ctx.font = FONT(15); const w = ctx.measureText(h).width; ctx.restore(); txt(ctx, h, cx[j], 326, LAB, w > 110 ? Math.max(11, Math.floor(15 * 110 / w)) : 15, 'center'); });
    line(ctx, 26, 340, 500, 340, '#c9cdd8', 1.5);
    ROWS.forEach((r, i) => { const y = 374 + i * 36; if (i % 2) { ctx.fillStyle = '#f5f6fa'; ctx.fillRect(24, y - 24, 478, 34); }
      r.forEach((s, j) => txt(ctx, s, cx[j], y, j ? INK : VIO, 18, 'center')); }); };

  /* ================= H115 · Wind turbine health ================= */
  G('w-energy')('H115', 'hswindmon', '🌬️', 'Wind Turbine Health', 'Wind Power and Turbine Monitoring: P = ½ρAv³C_p',
    'The power carried by the wind through a rotor\'s swept circle is <b>½ρAv³</b>, where A = πR² is the swept area and ρ ≈ 1.2 kg/m³ is the air density. A turbine turns a fraction <b>C_p</b> of it into electricity: <b>P = ½ρAv³C_p</b>. Because P grows with <b>v³</b>, twice the wind speed gives <b>8 times</b> the power. No rotor can catch more than <b>16/27 ≈ 59.3 %</b> of the wind\'s power (the <b>Betz limit</b>), because the air must keep moving to leave. The blades work best when their tips move a set number of times faster than the wind: the <b>tip-speed ratio λ = ωR/v</b>, about 6 to 8 for three blades. Rotor speed in rpm is <b>ω × 60 ÷ 2π</b>. Sensors on the turbine watch <b>vibration</b> and <b>bearing temperatures</b>: a reading above the <b>alarm</b> level calls for an inspection, a reading above the <b>trip</b> level stops the machine, and a steady upward <b>trend</b> or a turbine that differs from its identical neighbours is an early warning of wear.',
    'A = πR²      P = ½ρAv³C_p      P ∝ v³      C_p ≤ 16/27 ≈ 0.593      λ = ωR/v      rpm = ω × 60 ÷ 2π',
    'Cube the wind speed before multiplying. Work in m, m/s and W, then divide by 1 000 000 for MW. For rpm, divide ω by 2π to get turns per second, then multiply by 60.',
    'Hold a paper pinwheel in front of a fan on low and then on high: the faster wind spins it far faster, and you can feel how much more push it has. Count its turns in 10 seconds to find its rpm.',
    [ pic('Power in the wind', 'A turbine\'s blades sweep a circle of radius <b>R = 40 m</b>. The wind blows at <b>v = 10 m/s</b>, air has <b>ρ = 1.2 kg/m³</b>, and the turbine turns <b>C_p = 0.4</b> of the wind\'s power into electricity. Set <b>P = ½ρAv³C_p</b> in MW, to 2 decimal places (π ≈ 3.14).', 1.21, [0, 3, 0.01, 'power (MW)'],
        'A = πR² = 3.14 × 40² = 5024 m². P = ½ × 1.2 × 5024 × 10³ × 0.4 = 0.6 × 5024 × 1000 × 0.4 = 1205760 W ≈ 1.21 MW.', r1),
      pic('Double the wind', 'At a wind speed of <b>6 m/s</b> a turbine gives <b>150 kW</b>. The wind rises to <b>12 m/s</b> and C_p stays the same. Set the new power in kW.', 1200, [0, 2000, 50, 'power (kW)'],
        'P ∝ v³, so doubling v multiplies the power by 2³ = 8: P = 8 × 150 = 1200 kW. Twice the speed brings twice the air each second, and each kilogram carries 4 times the kinetic energy.', r2),
      chp('The Betz limit', 'The wind carries <b>2.0 MW</b> through a rotor\'s swept circle. A seller claims the turbine turns <b>1.4 MW</b> of it into electricity. Is that possible?', ['Yes: 1.4 MW is less than 2.0 MW', 'No: 70 % is above the 59.3 % limit', 'Yes: 70 % is under the Betz limit', 'No: turbines catch at most 30 %'], 2,
        '1.4 ÷ 2.0 = 0.7 = 70 %. The air must keep moving to get out of the way, so no rotor can take more than 16/27 ≈ 59.3 % of the wind\'s power (the Betz limit). Real turbines reach about 45 to 50 %.', r3),
      pic('Tip-speed ratio', 'The rotor (radius <b>R = 40 m</b>) turns at <b>ω = 1.5 rad/s</b> in a wind of <b>v = 10 m/s</b>. Set the tip-speed ratio <b>λ = ωR/v</b>.', 6, [0, 12, 0.5, 'tip-speed ratio λ'],
        'The blade tips move at ωR = 1.5 × 40 = 60 m/s, so λ = 60 ÷ 10 = 6: the tips go 6 times faster than the wind. Three-blade turbines work best at λ of about 6 to 8.', r4),
      pic('From rad/s to rpm', 'Another rotor turns at <b>ω = 1.57 rad/s</b>. One turn is 2π rad and a minute is 60 s. Set its speed in rpm (π ≈ 3.14).', 15, [0, 40, 1, 'rotor speed (rpm)'],
        'Turns per second = ω ÷ 2π = 1.57 ÷ 6.28 = 0.25, so the rotor makes 0.25 × 60 = 15 turns per minute: 15 rpm. Big rotors turn slowly, so a gearbox or a large generator is needed.', r5),
      chp('Vibration alarm', 'The nacelle vibration sensor reads <b>6.2 mm/s</b>. The alarm level is <b>4.5 mm/s</b> and the trip (automatic stop) level is <b>10 mm/s</b>. What should the monitoring system do?', ['Nothing: it is below the trip level', 'Trip: stop the turbine at once', 'Alarm: keep running, plan an inspection', 'Nothing: wind always shakes turbines'], 3,
        '6.2 mm/s is above the 4.5 mm/s alarm but below the 10 mm/s trip, so the system raises an alarm: the turbine keeps running while engineers look for the cause (an unbalanced blade, a loose bolt, a worn bearing) before it gets worse.', r6),
      chp('Bearing trend', 'The main bearing temperature is logged every 2 hours: <b>52 °C</b> at 08:00, <b>56 °C</b> at 10:00, <b>60 °C</b> at 12:00 and <b>64 °C</b> at 14:00, while the wind and power stay steady. If the trend goes on, when does it reach the <b>80 °C</b> alarm?', ['18:00, after 4 more hours', '22:00, after 8 more hours', '06:00 the next day', 'Never: it will level off'], 2,
        'It rises 4 °C every 2 hours, which is 2 °C per hour. From 64 °C to 80 °C is 16 °C, and 16 ÷ 2 = 8 hours, so 14:00 + 8 h = 22:00. A steady rise at a steady load points to poor lubrication or wear, so the bearing should be checked before then.', r7),
      chp('Spot the odd one', 'Four identical turbines on the same hill send these readings at the same moment. Which one shows an <b>anomaly</b> that needs a check?', ['T4: it makes the most power', 'T2: it makes the least power', 'T3: gearbox far hotter than the rest', 'None: all within normal scatter'], 3,
        'Wind, rpm and power go together for all four: a little more wind gives a little more power. But T3\'s gearbox oil is at 83 °C while the others sit at 61 to 63 °C, about 20 °C hotter at the same load: a sign of a failing bearing, a blocked oil cooler or low oil.', r8) ]);
})();

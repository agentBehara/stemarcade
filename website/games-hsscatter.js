/* ================= HIGH SCHOOL · Physics · Scattering of light (syllabus topic H131) =================
   Why the sky is blue and sunsets are red (Rayleigh scattering, I ∝ 1/λ⁴), why red is used for danger lights,
   why a laser beam is invisible in clean air but shows in a colloid (Tyndall effect), and how blue light fades
   along a long hazy path. Eight rounds (three sliders, five four-way choices), in the Waves & Optics section.
   Motion rules: the concept-choice rounds come first and their pictures use neutral motion only (drifting clouds
   and fog, white light pulses travelling along straight paths, ripples, a shimmering laser spot); nothing in them
   scatters or changes colour. The slider rounds come after them and show the scattering itself, driven by the
   round's given wavelengths; slider-driven parts only draw the student's own value (bar heights).
   Nothing stops, lines up or changes colour at the correct value. Every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Waves & Optics · Scattering of Light';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const DARK = '#4d5568', LRED = '#e0473c', LBLU = '#3d74d6', LORG = '#f08a2c';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const glow = (ctx, x, y, r0, r1, col) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, col + '0.75)'); g.addColorStop(1, col + '0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r1, 0, TAU); ctx.fill(); };
  const vgrad = (ctx, y0, y1, c0, c1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
  // fixed seeded numbers (never Math.random in a draw)
  const SEED = (() => { let s = 13107; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:200 }, () => [r(), r(), r(), r()]); })();
  // the picture panel of the choice rounds (left of the option boxes)
  const panel = (ctx, fill, body) => { ctx.save(); U.rr(ctx, 20, 112, 480, 394, 18); ctx.clip(); ctx.fillStyle = fill; ctx.fillRect(20, 112, 480, 394); body(); ctx.restore();
    ctx.strokeStyle = '#c9cfdd'; ctx.lineWidth = 2; U.rr(ctx, 20, 112, 480, 394, 18); ctx.stroke(); };
  // a label centred on x that wraps onto two lines (and shrinks if needed) inside width W
  const label = (ctx, key, x, y, W, col = INK, size = 16) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const ws = s.split(' '); let rows = [s];
    if (ctx.measureText(s).width > W && ws.length > 1) { let best = null; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, rows:[a, b] }; } rows = best.rows; }
    const wide = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore(); const sz = wide > W ? Math.max(10, Math.floor(size * W / wide)) : size;
    rows.forEach((r, i) => txt(ctx, r, x, y + i * (sz + 3), col, sz, 'center')); };
  // white light pulses travelling along a straight path (the same look in every picture)
  const pulses = (ctx, x0, y0, x1, y1, n, rate, off = 0) => { const t = now();
    for (let k = 0; k < n; k++) { const u = fr(t * rate + k / n + off); circ(ctx, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 4, 'rgba(255,255,255,.95)', 'rgba(120,128,150,.7)', 1.2); } };
  const cloud = (ctx, x, y, r, a = 0.92) => { ctx.fillStyle = 'rgba(255,255,255,' + a + ')'; [[0, 0, r], [r * 0.9, 5, r * 0.75], [-r * 0.9, 7, r * 0.65], [r * 0.3, -r * 0.45, r * 0.6]].forEach(([dx, dy, rr]) => { ctx.beginPath(); ctx.ellipse(x + dx, y + dy, rr, rr * 0.62, 0, 0, TAU); ctx.fill(); }); };
  // a simple observer (not a real person): head, eye and body
  const person = (ctx, x, y, look = -0.8) => { ctx.fillStyle = '#5b6276'; U.rr(ctx, x - 11, y - 34, 22, 40, 9); ctx.fill(); circ(ctx, x, y - 48, 13, '#f1c9a5', '#5b6276', 2);
    circ(ctx, x + 6 * Math.cos(look), y - 50 + 6 * Math.sin(look), 2.6, INK); };
  // a laser pointer on a small stand, pointing right, its tip at (x, y)
  const laser = (ctx, x, y) => { line(ctx, x - 40, y + 10, x - 40, y + 46, '#7d8496', 4); line(ctx, x - 58, y + 48, x - 22, y + 48, '#7d8496', 4);
    ctx.fillStyle = '#2f3445'; U.rr(ctx, x - 76, y - 9, 76, 18, 7); ctx.fill(); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x - 6, y - 6, 6, 12); circ(ctx, x - 52, y - 9, 3.5, '#62c46a'); };
  // the laser's spot on a wall, with a slow speckle shimmer
  const spot = (ctx, x, y) => { const t = now(); glow(ctx, x, y, 2, 22, 'rgba(255,60,50,'); circ(ctx, x, y, 7, '#ff4a3d');
    for (let k = 0; k < 6; k++) { const s = SEED[k + 150], a = s[0] * TAU + t * (0.4 + s[1] * 0.4), r = 3 + 3 * s[2]; circ(ctx, x + r * Math.cos(a), y + r * Math.sin(a), 1.3, 'rgba(255,220,210,.9)'); } };
  // a faint dotted path, the same everywhere along it (the beam itself is not drawn)
  const path = (ctx, x0, y0, x1, y1) => { ctx.save(); ctx.setLineDash([2, 9]); ctx.lineDashOffset = -now() * 14; line(ctx, x0, y0, x1, y1, 'rgba(150,158,180,.55)', 1.5); ctx.restore(); };

  /* ---- choice boxes on the right: 20 px if it fits, else 17 px, else two lines at 17 px (smaller only if still too long) ---- */
  const fit = (ctx, s, W) => { ctx.save(); ctx.font = FONT(20); const w20 = ctx.measureText(s).width; ctx.font = FONT(17); const w17 = ctx.measureText(s).width;
    if (w20 <= W) { ctx.restore(); return { sz:20, rows:[s] }; } if (w17 <= W) { ctx.restore(); return { sz:17, rows:[s] }; }
    const ws = s.split(' '); let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, rows:[a, b] }; }
    ctx.restore(); if (!best) return { sz:Math.max(11, Math.floor(17 * W / w17)), rows:[s] };
    return { sz:best.m <= W ? 17 : Math.max(11, Math.floor(17 * W / best.m)), rows:best.rows }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); const f = fit(ctx, T(o), 345);
      if (f.rows.length === 1) txt(ctx, f.rows[0], 572, y + 44, col, f.sz); else f.rows.forEach((s, j) => txt(ctx, s, 572, y + 32 + j * (f.sz + 5), col, f.sz)); }); };
    r._fit = fit; return r; };

  /* ---- round pictures ---- */
  // R1: a clear day; the observer looks at the sky away from the Sun. Clouds drift, white light travels from the Sun to the ground.
  const r1 = ctx => { const t = now(); panel(ctx, vgrad(ctx, 112, 430, '#2c66cf', '#b9d8f5'), () => {
    glow(ctx, 92, 172, 18, 80, 'rgba(255,246,200,'); circ(ctx, 92, 172, 24, '#fff6cf');
    [[0.05, 150, 30], [0.45, 210, 24], [0.75, 168, 20]].forEach(([o, y, r]) => cloud(ctx, -40 + fr(o + t * 0.012) * 580, y, r));
    [[150, 470], [230, 470], [320, 470], [420, 470]].forEach(([x, y], k) => pulses(ctx, 112, 190, x, y, 3, 0.22, k * 0.13));
    ctx.fillStyle = '#7fbf6e'; ctx.beginPath(); ctx.moveTo(20, 470); ctx.quadraticCurveTo(150, 425, 290, 458); ctx.quadraticCurveTo(400, 482, 500, 440); ctx.lineTo(500, 506); ctx.lineTo(20, 506); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5ea35a'; ctx.fillRect(20, 482, 480, 24);
    person(ctx, 340, 478, -1.0); ctx.setLineDash([6, 6]); line(ctx, 346, 432, 440, 250, 'rgba(255,255,255,.85)', 2); ctx.setLineDash([]); }); };

  // R2: the Earth with its layer of air (thickness exaggerated); light from the noon Sun and from the setting Sun reaches the same observer
  const EX = 290, EY = 820, ER = 360, AR = 430;
  const r2 = ctx => { const t = now(); panel(ctx, '#f2f4fa', () => {
    circ(ctx, EX, EY, AR, 'rgba(126,174,236,.38)'); circ(ctx, EX, EY, ER, '#5a9e61');
    ctx.save(); ctx.translate(EX, EY); ctx.rotate(t * 0.02); for (let k = 0; k < 18; k++) { const a = k * TAU / 18; circ(ctx, (ER - 30) * Math.cos(a), (ER - 30) * Math.sin(a), 10, 'rgba(255,255,255,.12)'); } ctx.restore();
    glow(ctx, EX, 165, 14, 56, 'rgba(255,240,170,'); circ(ctx, EX, 165, 20, '#fff1b0');
    glow(ctx, 40, 452, 10, 44, 'rgba(255,150,80,'); circ(ctx, 40, 452, 16, '#f2873a');
    ctx.save(); ctx.lineCap = 'round'; line(ctx, EX, 390, EX, 444, 'rgba(70,110,190,.35)', 12); line(ctx, 68, 452, EX - 8, 452, 'rgba(70,110,190,.35)', 12); ctx.restore();
    ctx.setLineDash([7, 6]); line(ctx, EX, 188, EX, 444, '#8a90a8', 2); line(ctx, 58, 452, EX - 8, 452, '#8a90a8', 2); ctx.setLineDash([]);
    pulses(ctx, EX, 188, EX, 444, 4, 0.3); pulses(ctx, 58, 452, EX - 8, 452, 4, 0.3, 0.1);
    person(ctx, EX + 28, 462, -2.4);
    txt(ctx, T('noon'), EX + 32, 172, INK, 18); txt(ctx, T('sunset'), 30, 418, INK, 18); }); };

  // R3: a hazy evening: a road with a car's brake lights and a tall mast with warning lamps; fog drifts slowly
  const r3 = ctx => { const t = now(); panel(ctx, vgrad(ctx, 112, 420, '#6b6f8c', '#d8c8bc'), () => {
    // the mast
    const mx = 400; ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx - 22, 440); ctx.lineTo(mx - 3, 160); ctx.moveTo(mx + 22, 440); ctx.lineTo(mx + 3, 160); ctx.stroke();
    for (let y = 180; y < 440; y += 26) { const w0 = 3 + (y - 160) / 280 * 19, w1 = 3 + (y + 26 - 160) / 280 * 19; line(ctx, mx - w0, y, mx + w1, y + 26, '#4a4f63', 1.5); line(ctx, mx + w0, y, mx - w1, y + 26, '#4a4f63', 1.5); }
    [[mx, 154], [mx, 300]].forEach(([x, y]) => { glow(ctx, x, y, 3, 30, 'rgba(255,70,60,'); circ(ctx, x, y, 6, '#ff4b3e'); });
    // ground and road
    ctx.fillStyle = '#7d8a74'; ctx.fillRect(20, 400, 480, 106);
    ctx.fillStyle = '#5c6070'; ctx.beginPath(); ctx.moveTo(70, 506); ctx.lineTo(196, 400); ctx.lineTo(224, 400); ctx.lineTo(330, 506); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 5; k++) { const u = fr(k / 5 + t * 0.08), y = 400 + 106 * u * u, h = 4 + 12 * u; ctx.fillStyle = 'rgba(240,240,240,.8)'; ctx.fillRect(208 - 1 - u * 2, y, 2 + u * 4, h); }
    // the car seen from behind
    ctx.fillStyle = '#3d4150'; U.rr(ctx, 150, 432, 100, 46, 8); ctx.fill(); ctx.fillStyle = '#2a2d38'; U.rr(ctx, 165, 414, 70, 24, 8); ctx.fill();
    [[164, 450], [236, 450]].forEach(([x, y]) => { glow(ctx, x, y, 3, 22, 'rgba(255,60,50,'); ctx.fillStyle = '#ff4b3e'; U.rr(ctx, x - 9, y - 5, 18, 10, 3); ctx.fill(); });
    ctx.fillStyle = '#1d1f27'; ctx.fillRect(160, 478, 16, 10); ctx.fillRect(224, 478, 16, 10);
    // drifting haze
    for (let k = 0; k < 7; k++) { const s = SEED[k], x = -80 + fr(s[0] + t * (0.008 + 0.006 * s[1])) * 640, y = 190 + s[2] * 260;
      ctx.fillStyle = 'rgba(236,232,230,.30)'; ctx.beginPath(); ctx.ellipse(x, y, 90 + 60 * s[3], 22 + 10 * s[1], 0, 0, TAU); ctx.fill(); } }); };

  // R4, R5: two colours of light reach air molecules; each molecule sends out scattered wavelets (fainter for the longer
  // wavelength, as 1/λ⁴ says); the bars compare the scattered amounts: the longer wavelength is 1, the shorter is the slider value
  const wavesPic = (lamL, colL, lamS, colS, vmax) => (ctx, v) => { const t = now();
    txt(ctx, 'I ∝ 1/λ⁴', 40, 150, VIO, 22);
    [[lamL, colL, 236], [lamS, colS, 410]].forEach(([lam, col, y], i) => { const L = lam / 10, mx = 360, A = i ? 0.85 : Math.max(0.12, 0.85 * Math.pow(lamS / lamL, 4));
      // scattered wavelets spreading from the molecule
      for (let k = 0; k < 3; k++) { const u = fr(t * 0.45 + k / 3), r = 16 + u * 74; ctx.strokeStyle = col; ctx.globalAlpha = A * (1 - u); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(mx, y, r, 0, TAU); ctx.stroke(); }
      ctx.globalAlpha = 1;
      // the incoming wave, moving right at the same speed for both colours
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 40; x <= mx - 20; x += 2) { const y1 = y + 16 * Math.sin(TAU * (x - 60 * t) / L); x === 40 ? ctx.moveTo(x, y1) : ctx.lineTo(x, y1); } ctx.stroke();
      txt(ctx, lam + ' nm', 40, y - 30, col, 18);
      // a small air molecule (two atoms), jiggling a little
      const jx = 1.5 * Math.sin(t * 5 + i), jy = 1.5 * Math.cos(t * 4 + i); circ(ctx, mx - 5 + jx, y + jy, 7, '#9aa1b2', DARK, 1.5); circ(ctx, mx + 5 + jx, y + jy, 7, '#b4bccb', DARK, 1.5); });
    // bar chart
    const bx = 600, base = 470, Hh = 250, Y = q => base - q / vmax * Hh;
    line(ctx, bx - 20, base, 900, base, SOFT, 2); line(ctx, bx - 20, base, bx - 20, Y(vmax) - 6, SOFT, 2);
    [0, vmax / 2, vmax].forEach(q => { line(ctx, bx - 26, Y(q), bx - 20, Y(q), SOFT, 2); txt(ctx, String(q), bx - 30, Y(q) + 5, SOFT, 14, 'right'); });
    ctx.fillStyle = colL; ctx.fillRect(bx + 30, Y(1), 90, base - Y(1)); const q = cl(v, 0, vmax); ctx.fillStyle = colS; ctx.fillRect(bx + 170, Y(q), 90, base - Y(q));
    txt(ctx, lamL + ' nm', bx + 75, base + 24, colL, 16, 'center'); txt(ctx, lamS + ' nm', bx + 215, base + 24, colS, 16, 'center'); };
  const r4 = wavesPic(700, LRED, 400, LBLU, 20);
  const r5 = wavesPic(600, LORG, 450, LBLU, 10);

  // R6: a clean room: a laser pointer and its spot on the wall; an observer looks at the path from the side
  const r6 = ctx => panel(ctx, '#f4f2ee', () => {
    ctx.fillStyle = '#e4ddd2'; ctx.fillRect(440, 112, 60, 394); line(ctx, 440, 112, 440, 506, '#c9bfae', 2);
    ctx.fillStyle = '#cdbfa8'; ctx.fillRect(20, 470, 420, 36);
    ctx.fillStyle = '#b8a27f'; ctx.fillRect(40, 352, 130, 10); line(ctx, 52, 362, 52, 470, '#9c8664', 5); line(ctx, 158, 362, 158, 470, '#9c8664', 5);
    laser(ctx, 140, 300); path(ctx, 142, 300, 438, 300); spot(ctx, 444, 300);
    person(ctx, 300, 470, -1.57); ctx.setLineDash([5, 6]); line(ctx, 300, 408, 300, 318, 'rgba(90,98,120,.7)', 2); ctx.setLineDash([]); txt(ctx, '?', 314, 350, VIO, 26); });

  // R7: a laser shines through a beaker of dilute milk and a beaker of salt water to a wall; the liquids ripple gently
  const beaker = (ctx, x, w, fill, off) => { const t = now(), top = 230, bot = 400, ys = 262;
    ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x + 4, bot - 2); for (let xx = x + 4; xx <= x + w - 4; xx += 4) ctx.lineTo(xx, ys + 2 * Math.sin(xx * 0.12 + t * 2 + off)); ctx.lineTo(x + w - 4, bot - 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let xx = x + 4; xx <= x + w - 4; xx += 4) { const y = ys + 2 * Math.sin(xx * 0.12 + t * 2 + off); xx === x + 4 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke();
    ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 4, top - 6); ctx.lineTo(x, top); ctx.lineTo(x, bot); ctx.lineTo(x + w, bot); ctx.lineTo(x + w, top); ctx.stroke();
    line(ctx, x + 10, top + 30, x + 10, bot - 14, 'rgba(255,255,255,.7)', 3); };
  const r7 = ctx => panel(ctx, '#f2f4f8', () => {
    ctx.fillStyle = '#e1e5ee'; ctx.fillRect(450, 112, 50, 394); line(ctx, 450, 112, 450, 506, '#c3c8d6', 2);
    ctx.fillStyle = '#cfd5e2'; ctx.fillRect(20, 400, 430, 106); line(ctx, 20, 400, 450, 400, '#aab1c2', 2);
    laser(ctx, 116, 330); path(ctx, 118, 330, 448, 330);
    beaker(ctx, 150, 120, 'rgba(244,244,250,.92)', 0); beaker(ctx, 300, 120, 'rgba(160,200,240,.45)', 2);
    spot(ctx, 454, 330);
    label(ctx, 'dilute milk', 210, 440, 140); label(ctx, 'salt water', 360, 440, 140); });

  // R8: light crosses three 1 km stretches of hazy air; blue light (dots) is scattered out sideways along the way.
  // the bars compare the blue going in (100 %) with the blue left after 3 km (the slider value)
  const BLK = [90, 210, 330], BW = 120, BY = 300;
  const r8 = (ctx, v) => { const t = now();
    BLK.forEach(x => { ctx.fillStyle = 'rgba(205,210,222,.45)'; ctx.fillRect(x, BY - 70, BW, 140); ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 1.5; ctx.strokeRect(x, BY - 70, BW, 140); ctx.restore();
      txt(ctx, '1 km', x + BW / 2, BY - 82, SOFT, 16, 'center'); });
    for (let k = 0; k < 14; k++) { const s = SEED[k + 40]; circ(ctx, 92 + s[0] * 356 + 4 * Math.sin(t * (0.7 + s[1]) + k), BY - 64 + s[2] * 128 + 4 * Math.cos(t * (0.6 + s[3]) + k), 2.2, 'rgba(150,155,170,.55)'); }
    glow(ctx, 50, BY, 14, 52, 'rgba(255,240,170,'); circ(ctx, 50, BY, 22, '#fff1b0');
    ctx.fillStyle = 'rgba(255,248,215,.75)'; ctx.fillRect(72, BY - 9, 400, 18);
    // blue dots: about 1 in 10 of those reaching each stretch is scattered out of the beam there
    for (let k = 0; k < 36; k++) { const s = SEED[k + 60], x = 74 + fr(t * 0.12 + s[1]) * 400;
      const j = s[0] < 0.1 ? 0 : s[0] < 0.19 ? 1 : s[0] < 0.271 ? 2 : -1, xl = j < 0 ? 1e9 : BLK[j] + 15 + s[2] * (BW - 30), y0 = BY - 5 + 10 * s[3];
      if (x < xl) circ(ctx, x, y0, 3.5, LBLU); else { const d = x - xl; if (d < 90) { ctx.globalAlpha = 1 - d / 90; circ(ctx, xl + d * 0.25, y0 + (s[3] < 0.5 ? -1 : 1) * d * 0.9, 3.5, LBLU); ctx.globalAlpha = 1; } } }
    // bar chart
    const bx = 600, base = 470, Hh = 230, Y = q => base - q / 100 * Hh;
    line(ctx, bx - 20, base, 900, base, SOFT, 2); line(ctx, bx - 20, base, bx - 20, Y(100) - 6, SOFT, 2);
    [0, 50, 100].forEach(q => { line(ctx, bx - 26, Y(q), bx - 20, Y(q), SOFT, 2); txt(ctx, q + ' %', bx - 30, Y(q) + 5, SOFT, 14, 'right'); });
    ctx.fillStyle = LBLU; ctx.fillRect(bx + 30, Y(100), 90, base - Y(100)); const q = cl(v, 0, 100); ctx.fillStyle = 'rgba(61,116,214,.75)'; ctx.fillRect(bx + 170, Y(q), 90, base - Y(q));
    txt(ctx, '0 km', bx + 75, base + 24, SOFT, 16, 'center'); txt(ctx, '3 km', bx + 215, base + 24, SOFT, 16, 'center'); };

  /* ================= H131 · Scattering of light ================= */
  G('wave')('H131', 'hsscatter', '🌅', 'Blue Sky & Laser Beams', 'Scattering of Light: Rayleigh I ∝ 1/λ⁴ and the Tyndall Effect',
    'Light travels in straight lines until it meets something that sends part of it off in new directions: this is called <b>scattering</b>. Each colour of light has its own wavelength: visible light runs from about <b>400 nm</b> (violet and blue) to about <b>700 nm</b> (red). How much light is scattered, and which colours, depends on the size of the particles compared with that wavelength. The two main kinds are named after the physicists Lord Rayleigh and John Tyndall. Very small particles, such as the molecules of air, scatter short wavelengths much more than long ones: in <b>Rayleigh scattering</b> the intensity goes as <b>I ∝ 1/λ⁴</b>, so halving the wavelength gives 16 times more scattering. That is why the sky looks <b>blue</b>, and why the Sun looks <b>red at sunset</b>, when its light crosses a long path of air that scatters the blue out. Larger particles, such as dust, smoke, fog droplets and the particles of a <b>colloid</b> like dilute milk, scatter all colours (the <b>Tyndall effect</b>), which is why haze looks white or grey and why a laser beam shows up only through dust, fog or a colloid, not through clean air or a true solution like salt water. You see a beam from the side only if something in it scatters light towards your eye. Red light is scattered least, so it carries farthest through haze. Never look into a laser or point it at people or aircraft.',
    'I ∝ 1/λ⁴      I_blue ÷ I_red = (λ_red ÷ λ_blue)⁴      fraction left after n km = (1 − loss per km)ⁿ',
    'For a scattering ratio, divide the longer wavelength by the shorter one and raise the result to the fourth power (square it, then square again). For losses along a path, multiply the fraction left by each kilometre in turn; do not just add up the percentages. In the choice rounds, ask how big the particles are compared with the wavelength.',
    'Shine a torch through a clear glass of water in a dark room and look from the side, then stir in a few drops of milk: the beam appears and looks slightly blue from the side, while the torch seen through the glass looks orange. Use a torch, not a laser: never look into a laser or point it at people or aircraft.',
    [ chp('Blue sky', 'On a clear day the sky away from the Sun looks <b>blue</b>, although sunlight is a mix of <b>all colours</b>. Why?',
        ['Air molecules scatter blue far more than red', 'Sunlight is mostly blue light to begin with', 'The sky reflects the blue of the oceans', 'Air absorbs red light and gives out blue light'], 1,
        'Air molecules are far smaller than the wavelength of light, so they scatter short wavelengths much more (Rayleigh, I ∝ 1/λ⁴). The blue part of sunlight is scattered all over the sky and reaches your eye from every direction. Violet is scattered even more, but sunlight has less of it and our eyes are less sensitive to it.', r1),
      chp('Red sunset', 'At <b>noon</b> the Sun looks white-yellow, but at <b>sunset</b> it looks orange-red. Why?',
        ['The Sun cools down and reddens in the evening', 'The long path through air scatters blue out', 'Red light travels faster through the air', 'Evening clouds reflect only the red light'], 2,
        'At sunset the light crosses many times more air than at noon. Along the way most of the blue and violet is scattered out sideways, so the light reaching you straight from the Sun is mostly orange and red. All colours travel at the same speed in air, and the Sun itself does not change.', r2),
      chp('Red for danger', 'Brake lights, danger signs and the warning lamps on tall masts are <b>red</b>. Why is red a good choice on a <b>hazy</b> evening?',
        ['Red light has the most energy per photon', 'Our eyes are most sensitive to red light', 'Red is scattered least, so it goes farthest', 'Haze turns the light of every lamp red'], 3,
        'Scattering grows as 1/λ⁴, and red has the longest wavelength we can see, so haze and mist scatter less of a red lamp\'s light out of its path. More of it reaches drivers and pilots far away. Red photons actually carry the least energy, and our eyes are most sensitive to green-yellow light.', r3),
      pic('Blue versus red', 'Air molecules scatter light with intensity <b>I ∝ 1/λ⁴</b>. How many times more is <b>blue light (400 nm)</b> scattered than <b>red light (700 nm)</b>? Give the answer to 1 decimal place.', 9.4, [0, 20, 0.1, 'blue ÷ red scattering'],
        'Ratio = (700 ÷ 400)⁴ = 1.75⁴. 1.75² = 3.0625 and 3.0625² ≈ 9.38, so blue is scattered about 9.4 times more than red. Forgetting the fourth power would give only 1.75.', r4),
      pic('Blue versus orange', 'Sky-blue light of <b>450 nm</b> and orange light of <b>600 nm</b> meet the same air molecules. Using <b>I ∝ 1/λ⁴</b>, how many times more is the blue light scattered? Give the answer to 1 decimal place.', 3.2, [0, 10, 0.1, 'blue ÷ orange scattering'],
        'Ratio = (600 ÷ 450)⁴ = (4 ÷ 3)⁴ = 256 ÷ 81 ≈ 3.16, about 3.2. Colours closer together in wavelength differ less, but blue is still scattered about three times more.', r5),
      chp('Invisible beam', 'A red laser pointer in a clean, dust-free room makes a bright <b>spot</b> on the wall, but from the side you cannot see the <b>beam</b> itself. Why not?',
        ['The laser light is too weak to be seen', 'Light moves too fast for the eye to follow', 'Laser beams are invisible infrared light', 'Clean air scatters almost none sideways'], 4,
        'You see light only when it enters your eye. The beam goes straight to the wall, and the tiny air molecules scatter only a very small fraction of it sideways, far too little to see. The spot is visible because the wall scatters the light in all directions. Never look into a laser or point it at people or aircraft.', r6),
      chp('Which beaker glows?', 'A laser beam passes through a beaker of <b>dilute milk</b> and a beaker of <b>salt water</b>. In which beaker can you see the beam from the side?',
        ['Dilute milk: its colloid particles scatter it', 'Salt water: its dissolved ions scatter it', 'Both: every liquid makes the beam show up', 'Neither: a beam never shows in a liquid'], 1,
        'Milk is a colloid: droplets of fat and clumps of protein, much bigger than molecules but too small to see, scatter light of all colours, so the beam\'s path glows (the Tyndall effect). Salt water is a true solution: its ions are about as small as molecules and scatter almost nothing, so the beam stays invisible, just as in clean air.', r7),
      pic('Blue fading with distance', 'In hazy air, each <b>kilometre</b> scatters away <b>10 %</b> of the blue light still in a beam. What percentage of the blue light is left after <b>3 km</b>?', 73, [0, 100, 1, 'blue light left (%)'],
        'Each kilometre leaves 90 % of what entered it: 0.9 × 0.9 × 0.9 = 0.9³ = 0.729, so about 73 % is left. Taking away 3 × 10 % = 30 % would give 70 %, but each loss is 10 % of a smaller amount.', r8) ]);
})();

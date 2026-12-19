/* ================= MIDDLE SCHOOL · Life Science · Breathing & Respiration (syllabus topic H217, Grade 7) =================
   Breathing moves air in and out of the lungs; respiration happens in every cell and releases energy from food.
   Eight rounds: what respiration is, how many times faster we breathe after exercise, litres of air per minute,
   how breathed-out air differs, litres of oxygen kept each minute, why sprinting legs ache, oxygen passing a
   fish's gills, and which gas a plant gives out at night.
   Animated: lungs filling and emptying with the diaphragm moving, two pairs of lungs at their given rates, a
   breathing trace scrolling, air flowing in and out of a straw, gas jars with drifting molecules, a sprinter's
   legs, water flowing over a fish's gills, a plant in a jar under the night sky.
   The student's value goes on its own bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Science · Grade 7 · Breathing & Respiration';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, s, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const tag = (ctx, s, x, y, maxW = 150, col = INK, size = 15) => { ctx.save(); ctx.font = FONT(size); const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 11, 8); ctx.fill(); word(ctx, s, x, y, col, size, 'center', maxW); };
  const given = (ctx, list, x = 40, y = 150, size = 19, maxW = 640) => { ctx.save(); ctx.font = FONT(size); let tot = list.reduce((a, g) => a + ctx.measureText(g).width + 38, -12); ctx.restore();
    if (tot > maxW) size = Math.max(11, Math.floor(size * maxW / tot));
    list.forEach(g => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  const gauge = (ctx, v, max, ticks, key) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * fr(now() / 2.2), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = FONT(sz); const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const seed = i => fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);

  /* ---- lungs: centre x, top of the windpipe y, scale s, filling f (0 empty … 1 full) ---- */
  const LUNG = '#f19aa6', LUNG_D = '#c9667a', AIR = 'rgba(120,170,230,.85)';
  const lungs = (ctx, cx, y, s, f, t, rate) => { const g = 1 + 0.09 * f;
    ctx.save(); ctx.translate(cx, y); ctx.scale(s, s);
    // ribs (outline) and the diaphragm, which drops as the lungs fill
    ctx.strokeStyle = 'rgba(190,175,140,.55)'; ctx.lineWidth = 6; for (let k = 0; k < 5; k++) { const yy = 70 + k * 34; ctx.beginPath(); ctx.ellipse(0, yy + 10, 118 * g, 34, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, yy + 10, 118 * g, 34, 0, Math.PI * 0.08 + Math.PI, Math.PI * 1.9 + Math.PI, true); }
    const dy = 238 + 16 * f; ctx.strokeStyle = '#c98a5a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-122, dy + 22); ctx.quadraticCurveTo(0, dy - 34, 122, dy + 22); ctx.stroke();
    [-1, 1].forEach(sd => { ctx.save(); ctx.translate(sd * 50, 140); ctx.scale(g, 1 + 0.07 * f);
      ctx.fillStyle = LUNG; ctx.strokeStyle = LUNG_D; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sd * 4, -86); ctx.bezierCurveTo(sd * 70, -96, sd * 76, 40, sd * 62, 88); ctx.bezierCurveTo(sd * 40, 104, sd * 2, 96, sd * -2, 70); ctx.bezierCurveTo(sd * -8, 10, sd * -10, -60, sd * 4, -86); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(201,102,122,.7)'; ctx.lineWidth = 3; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(sd * -4, -40 + k * 10); ctx.quadraticCurveTo(sd * 24, -20 + k * 28, sd * (30 + k * 6), 10 + k * 22); ctx.stroke(); }
      ctx.restore(); });
    ctx.fillStyle = '#e8d7c9'; ctx.strokeStyle = '#b89d88'; ctx.lineWidth = 2; U.rr(ctx, -10, -20, 20, 92, 8); ctx.fill(); ctx.stroke();
    for (let k = 0; k < 6; k++) line(ctx, -9, -10 + k * 14, 9, -10 + k * 14, '#b89d88', 2);
    line(ctx, -6, 70, -36, 92, '#b89d88', 8); line(ctx, 6, 70, 36, 92, '#b89d88', 8);
    // air dots run down the windpipe while filling and up while emptying
    if (rate) for (let k = 0; k < 5; k++) { const q = fr(t * rate + k / 5), inn = Math.sin(TAU * t * rate / 1) >= 0; const yy = inn ? -20 + q * 90 : 70 - q * 90; circ(ctx, 0, yy, 3.5, AIR); }
    ctx.restore(); };
  // breathing phase for a rate in breaths per minute: f goes 0 → 1 → 0 once per breath
  const fill = (bpm, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (now() * bpm / 60 + ph));

  /* R1: lungs breathing in a body outline; a small capillary beside a cell, red cells drifting past */
  const r1 = ctx => { const t = now(), f = fill(15, 0.3);
    ctx.fillStyle = '#eef4ff'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    ctx.fillStyle = 'rgba(242,199,165,.55)'; ctx.beginPath(); ctx.arc(250, 150, 34, 0, TAU); ctx.fill(); U.rr(ctx, 130, 186, 240, 310, 60); ctx.fill();
    lungs(ctx, 250, 196, 0.95, f, t, 0.5);
    const bx = 330, by = 420; ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 12; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(60, 470); ctx.bezierCurveTo(160, 430, 330, 500, 480, 450); ctx.stroke(); ctx.globalAlpha = 1;
    for (let k = 0; k < 6; k++) { const q = fr(t / 6 + k / 6), x = 60 + 420 * q, y = 470 - 20 * Math.sin(Math.PI * q) * 1.2 + (q > 0.5 ? -10 * (q - 0.5) : 0); ell(ctx, x, y, 6, 4, 0, '#d64545'); }
    void bx; void by; };

  /* R2: two pairs of lungs side by side: at rest and after skipping, each at its given rate */
  const r2 = (ctx, v) => { given(ctx, [T('at rest: 15 breaths/min'), T('after skipping: 45 breaths/min')], 40, 150, 17); const t = now();
    [[40, 15, T('at rest')], [370, 45, T('after skipping')]].forEach(([x, bpm, lab]) => { panel(ctx, x, 196, 320, 312, '#f6f8ff'); lungs(ctx, x + 160, 236, 0.72, fill(bpm), t, bpm / 60); tag(ctx, lab, x + 160, 494, 290, INK, 15); });
    gauge(ctx, v, 6, [0, 1, 2, 3, 4, 5, 6], T('times faster')); };

  /* R3: a breathing trace scrolls past: 16 breaths a minute, each 0.5 L deep */
  const trace = (ctx, x, y, w, h, bpm, depth, maxL) => { const t = now(), sec = 20, px = w / sec;
    panel(ctx, x, y, w, h, '#fbfdff'); ctx.save(); U.rr(ctx, x, y, w, h, 14); ctx.clip();
    for (let s = 0; s <= sec; s += 5) line(ctx, x + s * px, y + 6, x + s * px, y + h - 6, 'rgba(120,120,160,.18)', 1);
    const base = y + h - 30, sc = (h - 60) / maxL; for (let l = 0; l <= maxL; l += 0.25) line(ctx, x, base - l * sc, x + w, base - l * sc, 'rgba(120,120,160,.12)', 1);
    ctx.strokeStyle = BLU; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= w; i += 3) { const tt = t + (i - w) / px, yy = base - depth * sc * (0.5 - 0.5 * Math.cos(TAU * tt * bpm / 60)); i ? ctx.lineTo(x + i, yy) : ctx.moveTo(x + i, yy); } ctx.stroke();
    circ(ctx, x + w - 4, base - depth * sc * (0.5 - 0.5 * Math.cos(TAU * t * bpm / 60)), 6, BLU); ctx.restore();
    U.text(ctx, '0 L', x + 8, base - 4, { size:12, color:SOFT }); U.text(ctx, depth + ' L', x + 8, base - depth * sc - 4, { size:12, color:SOFT }); };
  const r3 = (ctx, v) => { given(ctx, ['16 ' + T('breaths/min'), '0.5 L ' + T('each breath')]); const t = now();
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); lungs(ctx, 140, 230, 0.6, fill(16), t, 16 / 60);
    trace(ctx, 270, 220, 410, 200, 16, 0.5, 0.75); U.text(ctx, '20 s', 680, 446, { size:13, color:SOFT, align:'right' });
    gauge(ctx, v, 20, [0, 5, 10, 15, 20], T('air per minute (L)')); };

  /* R4: breathing in and out through a straw: air flows in, then out, all drawn alike */
  const face = (ctx, x, y, open) => { circ(ctx, x, y, 62, '#f2c7a5', '#d9a27c', 2); ctx.fillStyle = '#3b2b22'; ctx.beginPath(); ctx.arc(x, y - 6, 64, Math.PI * 1.1, Math.PI * 1.9); ctx.fill();
    circ(ctx, x + 22, y - 6, 4, INK); ell(ctx, x + 50, y + 22, 8, 4 + 3 * open, 0, '#9c4a4a'); };
  const r4 = ctx => { const t = now(), ph = fr(t / 5), inn = ph < 0.5, q = inn ? ph / 0.5 : (ph - 0.5) / 0.5;
    ctx.fillStyle = '#eef4ff'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); face(ctx, 140, 300, inn ? 1 - q : q);
    ctx.fillStyle = '#e6e9f2'; ctx.strokeStyle = '#9aa3b8'; ctx.lineWidth = 2; U.rr(ctx, 196, 314, 260, 16, 8); ctx.fill(); ctx.stroke();
    for (let k = 0; k < 8; k++) { const f = fr(q + k / 8), x = inn ? 456 - f * 260 : 196 + f * 260; circ(ctx, x, 322, 4, 'rgba(110,120,150,.75)'); }
    for (let k = 0; k < 14; k++) { const a = seed(k) * TAU, r = 20 + 40 * seed(k + 30), x = 470 - 30 + r * Math.cos(a + t * 0.3) * 0.5, y = 322 + r * Math.sin(a + t * 0.3) * 0.9; circ(ctx, Math.min(486, x), y, 3, 'rgba(110,120,150,.5)'); }
    U.arrow(ctx, inn ? 330 : 270, 280, inn ? 270 : 330, 280, SOFT, 3); };

  /* R5: two gas columns, 21 % and 16 % oxygen (blue), molecules drifting; the student's litres on the bar */
  const column = (ctx, x, y, w, h, pct, lab, ph) => { const t = now(); panel(ctx, x, y, w, h, '#fbfdff');
    const oh = h * pct / 100; ctx.fillStyle = 'rgba(70,130,220,.28)'; ctx.fillRect(x + 4, y + h - oh, w - 8, oh - 4);
    for (let k = 0; k < 30; k++) { const px = x + 10 + seed(k + ph) * (w - 20) + 4 * Math.sin(t * 0.9 + k), py = y + 10 + seed(k + 50 + ph) * (h - oh - 20) + 4 * Math.cos(t * 0.8 + k * 1.3); circ(ctx, px, py, 3, 'rgba(150,150,170,.55)'); }
    for (let k = 0; k < Math.round(pct / 2); k++) { const px = x + 10 + seed(k + 90 + ph) * (w - 20) + 3 * Math.sin(t + k), py = y + h - oh + 6 + seed(k + 120 + ph) * (oh - 16); circ(ctx, px, py, 3.5, BLU); }
    U.text(ctx, pct + ' %', x + w / 2, y + h - oh - 8, { size:15, color:BLU, align:'center' }); tag(ctx, lab, x + w / 2, y + h + 26, w + 40, INK, 14); };
  const r5 = (ctx, v) => { given(ctx, ['8 L/min', T('in: 21 % oxygen'), T('out: 16 % oxygen')], 40, 150, 17);
    ctx.fillStyle = '#f3f6fb'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    column(ctx, 120, 220, 150, 236, 21, T('breathed in'), 0); column(ctx, 420, 220, 150, 236, 16, T('breathed out'), 7);
    const t = now(); for (let k = 0; k < 4; k++) { const q = fr(t / 3 + k / 4); circ(ctx, 280 + 130 * q, 330 + 6 * Math.sin(q * TAU), 4, 'rgba(110,120,150,.6)'); }
    gauge(ctx, v, 2, [0, 0.5, 1, 1.5, 2], T('oxygen kept (L/min)')); };

  /* R6: a sprinter's legs running on a track; a zoom into the thigh muscle shows fibres twitching */
  const r6 = ctx => { const t = now(), ph = t * 5;
    ctx.fillStyle = '#eaf3e6'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); ctx.fillStyle = '#c9653f'; ctx.fillRect(30, 430, 470, 78);
    for (let k = 0; k < 6; k++) { const x = 30 + fr(k / 6 - t * 0.25) * 470; line(ctx, x, 432, x + 30, 432, 'rgba(255,255,255,.6)', 3); }
    const hx = 180, hy = 300; const leg = (a, b, col) => { const kx = hx + 70 * Math.sin(a), ky = hy + 70 * Math.cos(a), fx = kx + 70 * Math.sin(a - b), fy = ky + 70 * Math.cos(a - b);
      ctx.save(); ctx.lineCap = 'round'; line(ctx, hx, hy, kx, ky, col, 22); line(ctx, kx, ky, fx, fy, col, 18); ctx.restore(); ell(ctx, fx + 10, fy + 4, 16, 7, 0, '#2b2b40'); };
    leg(0.6 * Math.sin(ph + Math.PI), 0.4 + 0.5 * (1 - Math.cos(ph + Math.PI)) / 2, '#c9a27e'); leg(0.6 * Math.sin(ph), 0.4 + 0.5 * (1 - Math.cos(ph)) / 2, '#e0b892');
    const arm = (a, col) => { const ex = hx + 55 * Math.sin(a), ey = hy - 95 + 55 * Math.cos(a); ctx.save(); ctx.lineCap = 'round'; line(ctx, hx, hy - 100, ex, ey, col, 14); line(ctx, ex, ey, ex + 40 * Math.sin(a + 1.4), ey - 40 * Math.cos(a + 1.4) * -1, col, 12); ctx.restore(); };
    arm(-0.7 * Math.sin(ph), '#c9a27e');
    ctx.fillStyle = '#4a6fd0'; U.rr(ctx, hx - 30, hy - 120, 60, 130, 20); ctx.fill();
    circ(ctx, hx + 6, hy - 150, 26, '#e0b892'); ctx.fillStyle = '#3b2b22'; ctx.beginPath(); ctx.arc(hx + 2, hy - 156, 26, Math.PI * 0.95, Math.PI * 1.9); ctx.fill();
    arm(0.7 * Math.sin(ph), '#e0b892');
    const zx = 390, zy = 230, R = 80; line(ctx, hx + 20, hy + 30, zx - R * 0.7, zy + R * 0.7, '#9aa0b5', 2);
    ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, R, 0, TAU); ctx.fillStyle = '#f6d5d5'; ctx.fill(); ctx.clip();
    for (let k = 0; k < 9; k++) { const y = zy - 70 + k * 17, sq = 0.06 * Math.sin(ph + k * 0.4); ctx.fillStyle = k % 2 ? '#d9796f' : '#cf6d63'; U.rr(ctx, zx - 90 * (1 - sq), y, 180 * (1 - sq), 13, 6); ctx.fill();
      for (let j = -4; j <= 4; j++) line(ctx, zx + j * 20 * (1 - sq), y + 2, zx + j * 20 * (1 - sq), y + 11, 'rgba(120,40,40,.35)', 1.5); }
    ctx.restore(); circ(ctx, zx, zy, R, null, '#6b5fa0', 5); };

  /* R7: a fish takes water in at the mouth; it flows over the gills and out under the gill cover */
  const r7 = (ctx, v) => { given(ctx, ['2 L ' + T('of water each minute'), '8 mg ' + T('oxygen in each litre')], 40, 150, 17); const t = now();
    const g = ctx.createLinearGradient(0, 196, 0, 508); g.addColorStop(0, '#bfe0f5'); g.addColorStop(1, '#7fb6dc'); ctx.fillStyle = g; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    for (let k = 0; k < 8; k++) { const x = 60 + seed(k) * 600, y = 500 - fr(t / 7 + seed(k + 9)) * 290; circ(ctx, x + 6 * Math.sin(t + k), y, 3 + 2 * seed(k + 4), null, 'rgba(255,255,255,.7)', 1.5); }
    const fx = 380, fy = 350, sw = 0.12 * Math.sin(t * 2.2);
    ctx.save(); ctx.translate(fx, fy);
    ctx.save(); ctx.translate(-150, 0); ctx.rotate(sw); ctx.fillStyle = '#e2892f'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -55); ctx.lineTo(-56, 0); ctx.lineTo(-70, 55); ctx.closePath(); ctx.fill(); ctx.restore();
    ell(ctx, 0, 0, 165, 78, 0, '#f0a347', '#c97a2a', 3); ctx.fillStyle = '#e2892f'; ctx.beginPath(); ctx.moveTo(-40, -70); ctx.quadraticCurveTo(10, -120, 50, -72); ctx.fill();
    ctx.strokeStyle = '#c97a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(90, 0, 60, -1.1, 1.1); ctx.stroke();
    // gills: red feathery arches under the cover
    for (let k = 0; k < 4; k++) { ctx.strokeStyle = k % 2 ? '#d64545' : '#e05a5a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(100 - k * 12, 0, 40 - k * 2, -1.0, 1.0); ctx.stroke(); }
    circ(ctx, 128, -20, 9, '#fff', '#333', 2); circ(ctx, 130, -20, 4, INK); ell(ctx, 162, 10, 6, 4 + 2 * Math.sin(t * 2.4), 0, '#8a3a2a');
    ctx.restore();
    for (let k = 0; k < 10; k++) { const q = fr(t / 2.5 + k / 10); let x, y; if (q < 0.4) { x = fx + 230 - q / 0.4 * 70; y = fy + 10; } else if (q < 0.7) { const u = (q - 0.4) / 0.3; x = fx + 160 - u * 80; y = fy + 10 + u * 30; } else { const u = (q - 0.7) / 0.3; x = fx + 80 - u * 40; y = fy + 40 + u * 60; }
      circ(ctx, x, y, 4, 'rgba(255,255,255,.85)', 'rgba(70,130,200,.6)', 1.2); }
    gauge(ctx, v, 30, [0, 10, 20, 30], T('oxygen past the gills (mg/min)')); };

  /* R8: night: a potted plant inside a sealed glass jar, stars twinkling slowly, a few gas dots drifting near the leaves */
  const r8 = ctx => { const t = now();
    const g = ctx.createLinearGradient(0, 112, 0, 508); g.addColorStop(0, '#1d2550'); g.addColorStop(1, '#3a4478'); ctx.fillStyle = g; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    for (let k = 0; k < 24; k++) { const x = 50 + seed(k) * 430, y = 130 + seed(k + 40) * 120, a = 0.45 + 0.4 * Math.sin(t * (0.6 + seed(k + 80)) + k); circ(ctx, x, y, 1.6 + seed(k + 7), 'rgba(255,255,230,' + a.toFixed(2) + ')'); }
    circ(ctx, 430, 160, 24, '#f4f1d0'); circ(ctx, 440, 152, 22, '#26305c');
    ctx.fillStyle = '#6b4a35'; ctx.fillRect(30, 470, 470, 38);
    ctx.fillStyle = '#b5653a'; ctx.beginPath(); ctx.moveTo(220, 470); ctx.lineTo(290, 470); ctx.lineTo(300, 420); ctx.lineTo(210, 420); ctx.closePath(); ctx.fill();
    line(ctx, 255, 420, 255, 290, '#3f7a3c', 6); [[-1, 380], [1, 350], [-1, 320], [1, 300]].forEach(([s, y], k) => { const sw = 0.05 * Math.sin(t * 0.7 + k); ctx.save(); ctx.translate(255, y); ctx.rotate(s * 0.5 + sw); ell(ctx, s * 30, 0, 34, 13, 0, '#4f9a4a'); ctx.restore(); });
    for (let k = 0; k < 8; k++) { const q = fr(t / 6 + k / 8), x = 225 + seed(k + 3) * 70 + 8 * Math.sin(q * 6 + k), y = 380 - q * 170; circ(ctx, x, y, 3, 'rgba(220,220,240,' + (0.7 * Math.sin(Math.PI * q)).toFixed(2) + ')'); }
    ctx.strokeStyle = 'rgba(210,230,255,.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(170, 470); ctx.lineTo(170, 230); ctx.quadraticCurveTo(170, 180, 255, 180); ctx.quadraticCurveTo(340, 180, 340, 230); ctx.lineTo(340, 470); ctx.stroke();
    ctx.fillStyle = 'rgba(210,230,255,.08)'; ctx.fill(); line(ctx, 186, 240, 186, 440, 'rgba(255,255,255,.35)', 3); };

  /* ================= H217 · Breathing & Respiration ================= */
  G('ms-life')('H217', 'b7breath', '🫁', 'Breathing & Respiration', 'Breathing moves air; respiration in cells releases energy from food',
    '<b>Breathing</b> moves air into and out of the lungs: the <b>diaphragm</b> moves down and the ribs move up and out, so air rushes in, then they move back and push air out. We breathe faster when we exercise, because the muscles need more oxygen. Other animals breathe in their own ways: a fish uses <b>gills</b> to take oxygen dissolved in water, and an insect takes air in through small holes called <b>spiracles</b>. Air has about 78 % nitrogen and 21 % oxygen. <b>Respiration</b> happens inside every living cell: food (glucose) is broken down to release <b>energy</b>. <b>Aerobic</b> respiration uses oxygen: glucose + oxygen → carbon dioxide + water + energy. <b>Anaerobic</b> respiration happens without oxygen and releases less energy; in our muscles it makes <b>lactic acid</b>, and in yeast it makes alcohol and carbon dioxide. Breathed-out air holds less oxygen and more carbon dioxide than breathed-in air. Plants respire all the time too, by day and by night.',
    'times faster = fast rate ÷ slow rate      air per minute = breaths per minute × air per breath      oxygen kept = air per minute × (% in − % out) ÷ 100',
    'Divide one rate by the other to find "how many times". Multiply breaths by litres per breath. For oxygen kept, first find how many percent of the air the body keeps.',
    'Sit still and count your breaths for one minute. Then jog on the spot for two minutes and count again. How many times faster are you breathing?',
    [ chp('Two different jobs', '<b>Breathing</b> moves air into and out of the lungs. Then what is <b>respiration</b>?', ['Moving air into and out of the lungs', 'Cells breaking down food to release energy', 'The heart pumping blood round the body', 'Plants making food from sunlight'], 2,
        'Respiration is a chemical process in every cell: glucose is broken down, usually with oxygen, to release energy for the cell. Breathing only brings the oxygen in and takes the carbon dioxide away.', r1),
      pic('After skipping', 'At rest, Asha takes <b>15 breaths</b> a minute. Right after skipping she takes <b>45 breaths</b> a minute. How many times faster is she breathing?', 3, [0, 6, 0.5, 'times faster'],
        '45 ÷ 15 = 3, so she breathes 3 times as fast. Her working muscles respire faster, so they need more oxygen and make more carbon dioxide to get rid of.', r2),
      pic('Air every minute', 'At rest, each breath moves about <b>0.5 L</b> of air. If you take <b>16 breaths</b> a minute, how many litres of air go in each minute?', 8, [0, 20, 0.5, 'air per minute (L)'],
        'Air per minute = 16 × 0.5 L = 8 L. That is about 8 big bottles of air every minute, even when you are sitting still.', r3),
      chp('Breathed-out air', 'Compared with the air you <b>breathe in</b>, what is different about the air you <b>breathe out</b>?', ['More oxygen and less carbon dioxide', 'Less oxygen and more carbon dioxide', 'The very same gases in the same amounts', 'No oxygen and no nitrogen left at all'], 2,
        'Your cells take some oxygen for respiration and add carbon dioxide, so breathed-out air has less oxygen (about 16 %) and more carbon dioxide (about 4 %). It still has plenty of nitrogen and some oxygen.', r4),
      pic('Oxygen kept', 'Riya breathes <b>8 L</b> of air each minute. Breathed-in air is <b>21 %</b> oxygen and breathed-out air is <b>16 %</b> oxygen. How many litres of oxygen does her body keep each minute?', 0.4, [0, 2, 0.05, 'oxygen kept (L/min)'],
        'Her body keeps 21 % − 16 % = 5 % of the air as oxygen. 5 % of 8 L = 8 × 5 ÷ 100 = 0.4 L of oxygen each minute.', r5),
      chp('Aching legs', 'In a fast <b>100 m sprint</b>, the leg muscles cannot get oxygen fast enough and start to ache. What builds up in them?', ['Carbon dioxide trapped in the bones', 'Extra oxygen stored in the muscle', 'Lactic acid, made without oxygen', 'Water from the sweat on the skin'], 3,
        'Short of oxygen, muscle cells switch to anaerobic respiration: glucose → lactic acid + a little energy. The lactic acid causes the ache, and deep breathing afterwards supplies the oxygen to clear it.', r6),
      pic('Fish gills', 'A small fish passes <b>2 L</b> of water over its gills each minute. Each litre of the water holds <b>8 mg</b> of dissolved oxygen. How many milligrams of oxygen flow past its gills each minute?', 16, [0, 30, 1, 'oxygen past the gills (mg/min)'],
        'Oxygen = 2 L × 8 mg per litre = 16 mg each minute. The thin, feathery gills have a large surface, full of blood, so the fish can take in much of this oxygen.', r7),
      chp('Plants at night', 'A potted plant sits in a <b>sealed glass jar</b> all night, in the dark. Which gas does the plant give out at night?', ['Oxygen, from making its food', 'Carbon dioxide, from respiration', 'No gas: plants rest at night', 'Nitrogen, pulled up by the roots'], 2,
        'Plants respire all the time, like animals: they use oxygen and give out carbon dioxide. In daylight they also make food by photosynthesis and give out more oxygen than they use, but in the dark only respiration goes on.', r8) ]);
})();

/* ================= MIDDLE SCHOOL · Chemistry · Grade 6 · Separating Mixtures (syllabus topic H209) =================
   A sorting yard for mixtures: a plate of rice with a few stones, a farmer winnowing in the wind, a builder's sieve,
   a glass of muddy water being poured off, a filter funnel dripping, a sunny salt pan, and a bowl of sand, salt and iron.
   Motion is calm and runs the same for every slider value: grains jiggle, husk drifts, sand falls through the mesh, mud
   settles, drops fall, vapour rises. A measuring column on the right shows the student's value in slider rounds.
   Eight rounds: handpicking, winnowing, sieving (gravel left), decantation, filtration (mass of chalk caught),
   evaporation (salt left), the order of steps for sand + salt + iron, and the salt recovered from a 100 g mix.
   No home experiments with chemicals. Placed in Chemistry → Middle School · Matter. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Chemistry · Grade 6 · Separating Mixtures';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', GLASS = '#9fb3c8', SAND = '#d9b25f', SALT = '#f4f6fb', IRON = '#5d6472', MUD = '#8a6a44', WATER = 'rgba(90,160,220,.45)';
  const hash = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };   // fixed seeded numbers, never random per frame
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);
  const blob = (ctx, x, y, r, seed, fill) => { ctx.fillStyle = fill; ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU, rr = r * (0.75 + 0.35 * hash(seed * 7 + k)); k ? ctx.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)) : ctx.moveTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } ctx.closePath(); ctx.fill(); };

  // choice rounds: picture on the left (x < 505), the four options drawn as boxes on the right, long options wrap
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  // a measuring column for the student's value (x 820–884, y 226–470)
  const column = (ctx, v, lo, hi, marks, unit, x = 820, yt = 226, yb = 470, w = 64) => { const t = now(), f = Math.max(0, Math.min(1, (v - lo) / (hi - lo))), yv = yb - f * (yb - yt);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, yt - 6, w, yb - yt + 12, 10); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x + 3, yb + 3); ctx.lineTo(x + 3, yv);
      for (let xx = x + 3; xx <= x + w - 3; xx += 4) ctx.lineTo(xx, yv + 1.6 * Math.sin(xx * 0.18 + t * 2.2)); ctx.lineTo(x + w - 3, yb + 3); ctx.closePath(); ctx.fill(); }
    marks.forEach(m => { const y = yb - (m - lo) / (hi - lo) * (yb - yt); line(ctx, x - 8, y, x + 12, y, NAVY, 2); txt(ctx, String(m), x - 14, y + 5, SOFT, 14, 'right'); });
    line(ctx, x - 4, yv, x + w + 4, yv, VIO, 3); txt(ctx, unit, x + w / 2, yb + 34, SOFT, 15, 'center'); };

  /* ---- scene pieces ---- */
  // a glass beaker outline from (x, yt) to (x + w, yb)
  const beaker = (ctx, x, yt, w, yb) => { ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 4, yt); ctx.lineTo(x, yt + 6); ctx.lineTo(x, yb); ctx.lineTo(x + w, yb); ctx.lineTo(x + w, yt + 6); ctx.lineTo(x + w + 4, yt); ctx.stroke(); };
  const waterIn = (ctx, x, ys, w, yb, col = WATER) => { const t = now(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 2, yb - 2);
    for (let xx = x + 2; xx <= x + w - 2; xx += 5) ctx.lineTo(xx, ys + 1.5 * Math.sin(xx * 0.09 - t * 1.6)); ctx.lineTo(x + w - 2, yb - 2); ctx.closePath(); ctx.fill(); };
  // a sun with slowly turning rays
  const sun = (ctx, x, y) => { const a = now() * 0.3; ctx.strokeStyle = '#f0b429'; ctx.lineWidth = 4;
    for (let k = 0; k < 10; k++) { const q = a + k * TAU / 10; line(ctx, x + 34 * Math.cos(q), y + 34 * Math.sin(q), x + 48 * Math.cos(q), y + 48 * Math.sin(q), '#f0b429', 4); } circ(ctx, x, y, 26, '#ffd25e', '#f0b429', 3); };
  // rising vapour wisps above a strip x0..x1 at height y
  const vapour = (ctx, x0, x1, y, n = 5, h = 90) => { const t = now();
    for (let i = 0; i < n; i++) { const p = (t * 0.2 + i / n) % 1, x = x0 + (i + 0.5) * (x1 - x0) / n + 8 * Math.sin(t * 0.7 + i), yy = y - p * h;
      ctx.strokeStyle = 'rgba(150,170,200,' + (0.7 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath();
      for (let k = 0; k <= 8; k++) { const y2 = yy - k * 4, x2 = x + 5 * Math.sin(k * 0.8 + t * 1.5 + i); k ? ctx.lineTo(x2, y2) : ctx.moveTo(x2, y2); } ctx.stroke(); } };
  // a horseshoe magnet with its poles at (x, y), bobbing gently
  const magnet = (ctx, x, y) => { ctx.lineCap = 'butt'; ctx.strokeStyle = '#d0453a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(x, y - 30, 26, Math.PI, 0); ctx.stroke();
    line(ctx, x - 26, y - 30, x - 26, y - 6, '#d0453a', 16); line(ctx, x + 26, y - 30, x + 26, y - 6, '#d0453a', 16);
    ctx.fillStyle = '#c9ced8'; ctx.fillRect(x - 34, y - 8, 16, 10); ctx.fillRect(x + 18, y - 8, 16, 10); };

  // R1: a plate of rice with a few stones, shaken gently side to side
  const r1 = ctx => { const t = now(), dx = 4 * Math.sin(t * 1.3), cx = 260 + dx, cy = 330;
    ctx.fillStyle = '#e9edf5'; ctx.beginPath(); ctx.ellipse(cx, cy + 10, 205, 100, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx, cy, 200, 95, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = '#dfe4ee'; ctx.beginPath(); ctx.ellipse(cx, cy, 160, 70, 0, 0, TAU); ctx.stroke();
    for (let i = 0; i < 150; i++) { const a = hash(i) * TAU, r = Math.sqrt(hash(i + 300)), x = cx + 150 * r * Math.cos(a) + 1.5 * Math.sin(t * 2 + i), y = cy + 62 * r * Math.sin(a);
      ctx.fillStyle = i % 5 ? '#f3ead2' : '#e6d9b4'; ctx.beginPath(); ctx.ellipse(x, y, 6, 2.6, hash(i + 900) * Math.PI, 0, TAU); ctx.fill(); }
    [[-90, -20], [40, 25], [110, -30], [-20, 40], [-130, 20]].forEach(([x, y], i) => blob(ctx, cx + x + 1.5 * Math.sin(t * 2 + i), cy + y, 9, i + 3, '#7d7f86')); };
  // R2: grain and husk dropped from a basket in the wind: grain falls straight, husk drifts away
  const r2 = ctx => { const t = now(), bx = 150, by = 200;
    ctx.fillStyle = '#cfd6e2'; ctx.fillRect(40, 470, 460, 8);
    ctx.fillStyle = '#b98b4a'; ctx.beginPath(); ctx.moveTo(bx - 60, by - 20); ctx.quadraticCurveTo(bx, by + 30, bx + 60, by - 4); ctx.lineTo(bx + 50, by - 14); ctx.quadraticCurveTo(bx, by + 10, bx - 52, by - 30); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 4; k++) { const y = 230 + k * 55, x = 40 + ((t * 60 + k * 90) % 160); ctx.strokeStyle = 'rgba(80,140,210,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 25, y - 8, x + 50, y); ctx.stroke(); line(ctx, x + 50, y, x + 42, y - 6, 'rgba(80,140,210,.55)', 3); }
    for (let i = 0; i < 14; i++) { const p = (t * 0.45 + i / 14) % 1, x = bx + 30 + 6 * hash(i), y = by + 10 + p * 250; circ(ctx, x, y, 4, '#c99a2e'); }
    for (let i = 0; i < 12; i++) { const p = (t * 0.25 + i / 12) % 1, x = bx + 40 + p * 300 + 10 * Math.sin(t + i), y = by + 10 + p * 240 + 12 * Math.sin(p * 9 + i);
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 1.5 + i); ctx.fillStyle = 'rgba(214,190,140,.95)'; ctx.beginPath(); ctx.ellipse(0, 0, 8, 3, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#c99a2e'; ctx.beginPath(); ctx.ellipse(bx + 34, 470, 46, 16, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#d6be8c'; ctx.beginPath(); ctx.ellipse(bx + 330, 470, 64, 12, 0, Math.PI, 0); ctx.fill(); };
  // R3: a tilted builder's sieve shaking side to side: fine sand falls through, gravel stays on the mesh
  const r3 = (ctx, v) => { const t = now(), dx = 10 * Math.sin(t * 2.4), x0 = 150 + dx, y0 = 270, W = 380;
    data(ctx, '40 kg');
    ctx.fillStyle = SAND; ctx.beginPath(); ctx.ellipse(340, 470, 170, 34, 0, Math.PI, 0); ctx.fill();
    for (let i = 0; i < 40; i++) { const p = (t * 0.5 + hash(i)) % 1, x = 190 + hash(i + 50) * 300, y = y0 + 8 + p * 170; circ(ctx, x, y, 2.2, '#c49a45'); }
    ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 8; ctx.strokeRect(x0, y0 - 40, W, 44);
    ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 1.5; for (let x = x0 + 10; x < x0 + W; x += 12) line(ctx, x, y0, x, y0 + 4, '#9aa1b5', 1.5); line(ctx, x0, y0 + 2, x0 + W, y0 + 2, '#9aa1b5', 2);
    for (let i = 0; i < 16; i++) blob(ctx, x0 + 24 + i * 22 + 4 * hash(i), y0 - 6 - 6 * hash(i + 20), 8 + 3 * hash(i + 40), i, i % 3 ? '#8d8f97' : '#a2a5ad');
    for (let i = 0; i < 26; i++) circ(ctx, x0 + 14 + hash(i + 70) * (W - 28), y0 - 4 - 4 * hash(i + 90), 2.4, '#c49a45');
    column(ctx, v, 0, 40, [0, 10, 20, 30, 40], 'kg'); };
  // R4: muddy water settling in one glass while the clear top is poured gently into another
  const r4 = ctx => { const t = now();
    // the tilted glass: its inside is clipped, then the water and the settled mud are filled with level (horizontal) tops
    const A = -0.55, ca = Math.cos(A), sa = Math.sin(A), W2 = (x, y) => [170 + x * ca - y * sa, 300 + x * sa + y * ca];
    ctx.save(); ctx.beginPath(); [[-60, -54], [60, -54], [60, 96], [-60, 96]].forEach(([x, y], i) => { const [X, Y] = W2(x, y); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(150,175,195,.55)'; ctx.fillRect(60, 219, 260, 220); ctx.fillStyle = MUD; ctx.beginPath(); ctx.moveTo(60, 392); for (let x = 60; x <= 320; x += 8) ctx.lineTo(x, 380 + 4 * Math.sin(x * 0.05)); ctx.lineTo(320, 440); ctx.lineTo(60, 440); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 14; i++) { const p = (t * 0.18 + hash(i)) % 1; circ(ctx, 150 + hash(i + 30) * 70, 240 + p * 140, 2.4, 'rgba(138,106,68,' + (0.9 - 0.6 * p).toFixed(2) + ')'); }
    ctx.restore(); ctx.save(); ctx.translate(170, 300); ctx.rotate(A); beaker(ctx, -60, -60, 120, 96); ctx.restore();
    // the pouring stream from the lip (about x 193, y 215) down into the second glass
    const lx = 196, ly = 218; ctx.strokeStyle = 'rgba(120,175,220,.7)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(lx + 70, ly, lx + 140, ly + 200); ctx.stroke();
    for (let i = 0; i < 6; i++) { const p = (t * 0.8 + i / 6) % 1, q = 1 - p, x = q * q * lx + 2 * q * p * (lx + 70) + p * p * (lx + 140), y = q * q * ly + 2 * q * p * ly + p * p * (ly + 200); circ(ctx, x, y, 3, 'rgba(255,255,255,.85)'); }
    const lv = 410 - 12 * ((t * 0.08) % 1); waterIn(ctx, 290, lv, 140, 470, 'rgba(110,175,230,.5)'); beaker(ctx, 290, 330, 140, 470); };
  // R5: a filter funnel dripping clear water into a beaker; chalky water above the paper
  const r5 = (ctx, v) => { const t = now(), fx = 300;
    data(ctx, '2 g   →   9 g');
    ctx.fillStyle = '#f7f8fb'; ctx.beginPath(); ctx.moveTo(fx - 110, 200); ctx.lineTo(fx + 110, 200); ctx.lineTo(fx, 330); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(225,228,236,.95)'; ctx.beginPath(); ctx.moveTo(fx - 88, 226); ctx.lineTo(fx + 88, 226); ctx.lineTo(fx, 318); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 40; i++) { const a = hash(i), b = hash(i + 40), y = 232 + b * 70, half = 84 * (318 - y) / 92, x = fx + (a * 2 - 1) * half * 0.9 + 2 * Math.sin(t * 1.2 + i); circ(ctx, x, y, 2.6, '#ffffff', '#c8ccd6', 1); }
    ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fx - 112, 196); ctx.lineTo(fx - 8, 330); ctx.lineTo(fx - 8, 372); ctx.moveTo(fx + 112, 196); ctx.lineTo(fx + 8, 330); ctx.lineTo(fx + 8, 372); ctx.stroke();
    for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; ctx.fillStyle = 'rgba(110,175,230,.85)'; ctx.beginPath(); ctx.ellipse(fx, 380 + p * 50, 3.5, 5, 0, 0, TAU); ctx.fill(); }
    waterIn(ctx, fx - 70, 436, 140, 478, 'rgba(110,175,230,.5)'); beaker(ctx, fx - 70, 400, 140, 478);
    column(ctx, v, 0, 20, [0, 5, 10, 15, 20], 'g'); };
  // R6: a shallow salt pan under the Sun; vapour rises, the salt stays in the pan
  const r6 = (ctx, v) => { const t = now();
    data(ctx, '30 g / L      6 L'); sun(ctx, 640, 230);
    ctx.fillStyle = '#c9ced8'; U.rr(ctx, 60, 390, 520, 60, 10); ctx.fill(); ctx.fillStyle = '#9aa1b5'; ctx.fillRect(60, 446, 520, 6);
    waterIn(ctx, 70, 408, 500, 444, 'rgba(110,175,230,.6)');
    for (let i = 0; i < 22; i++) { const x = 80 + hash(i) * 480, y = 438 - 2 * hash(i + 9); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(x, y, 4, 4); }
    vapour(ctx, 80, 560, 396, 6, 130);
    for (let k = 0; k < 3; k++) { const p = (t * 0.25 + k / 3) % 1; ctx.strokeStyle = 'rgba(240,180,41,' + (0.6 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3;
      const sx = 600 - p * 200, sy = 270 + p * 110; line(ctx, sx, sy, sx - 22, sy + 12, ctx.strokeStyle, 3); }
    column(ctx, v, 0, 400, [0, 100, 200, 300, 400], 'g'); };
  // R7: a bowl of sand, salt and iron filings, slowly stirred
  const r7 = ctx => { const t = now(), cx = 260, cy = 330;
    ctx.fillStyle = '#e8ebf2'; ctx.beginPath(); ctx.ellipse(cx, cy + 16, 200, 110, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#f5f6fa'; ctx.beginPath(); ctx.ellipse(cx, cy + 16, 200, 34, 0, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 120; i++) { const a = hash(i) * TAU + t * 0.25, r = Math.sqrt(hash(i + 200)), x = cx + 180 * r * Math.cos(a), y = cy + 16 + 28 * r * Math.sin(a), k = i % 3;
      if (k === 0) circ(ctx, x, y, 3, SAND); else if (k === 1) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 2.5, y - 2.5, 5, 5); ctx.strokeStyle = '#c8ccd6'; ctx.lineWidth = 1; ctx.strokeRect(x - 2.5, y - 2.5, 5, 5); }
      else line(ctx, x - 3, y, x + 3, y - 1, IRON, 2); }
    const sa = t * 0.6; line(ctx, cx + 40 * Math.cos(sa), cy + 14 + 8 * Math.sin(sa), cx + 40 * Math.cos(sa) + 60, cy - 120, '#a07a4c', 8); };
  // R8: three results side by side: iron on the magnet, sand on filter paper, the salt dish drying under the Sun
  const r8 = (ctx, v) => { const t = now();
    data(ctx, '100 g      15 g      60 g');
    const by = 12 * Math.sin(t * 1.1); magnet(ctx, 130, 260 + by);
    for (let i = 0; i < 14; i++) line(ctx, 98 + (i % 2) * 64 + (i >> 1) - 3, 254 + by + 6 * (i % 3), 98 + (i % 2) * 64 + (i >> 1) + 2, 266 + by + 6 * (i % 3), IRON, 2.5);
    ctx.fillStyle = IRON; ctx.beginPath(); ctx.ellipse(130, 450, 50, 10, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#cfd6e2'; ctx.fillRect(60, 450, 140, 6);
    ctx.fillStyle = '#f2f3f7'; ctx.beginPath(); ctx.moveTo(260, 380); ctx.lineTo(420, 380); ctx.lineTo(340, 456); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c8ccd6'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 30; i++) { const y = 390 + hash(i) * 40, half = 72 * (452 - y) / 72; circ(ctx, 340 + (hash(i + 30) * 2 - 1) * half * 0.8, y, 3, SAND); }
    sun(ctx, 640, 230); ctx.fillStyle = '#c9ced8'; ctx.beginPath(); ctx.ellipse(560, 448, 80, 18, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(480, 440, 160, 8);
    waterIn(ctx, 486, 436, 148, 452, 'rgba(110,175,230,.55)'); vapour(ctx, 490, 630, 430, 4, 100);
    column(ctx, v, 0, 100, [0, 25, 50, 75, 100], 'g'); };

  /* ================= H209 · Separating Mixtures ================= */
  G('ms-matter')('H209', 'k6separate', '🧺', 'Sorting Yard', 'Separating Mixtures: Pick, Winnow, Sieve, Settle, Filter, Evaporate',
    'A <b>mixture</b> has two or more things mixed together, and each part keeps its own properties. We separate the parts by using a property that is <b>different</b>: size, weight, whether it dissolves in water, or whether a magnet pulls it. Nothing is lost when we separate a mixture. So the masses of the separated parts add up to the mass of the whole mixture. <b>Handpicking</b> removes a few large pieces that are easy to see. <b>Winnowing</b> uses wind to blow light husk away from heavy grain. <b>Sieving</b> lets small pieces fall through the holes and keeps big ones. In <b>sedimentation</b> a heavy solid settles in water; <b>decantation</b> then pours off the clear liquid on top. <b>Filtration</b> holds back a solid that does not dissolve. <b>Evaporation</b> dries off the water and leaves a dissolved solid, such as salt, behind. A <b>magnet</b> pulls out iron.',
    'big pieces → handpick      light and heavy → winnow      small and big → sieve      settles → decant      does not dissolve → filter      dissolved → evaporate      iron → magnet      whole = sum of the parts',
    'Find the property that is different, then choose the method that uses it. For masses: the parts add up to the whole.',
    'Watch how rice or dal is cleaned in your kitchen, or how flour is sieved, and name the method and the property it uses.',
    [ chp('Stones in the rice', 'Your rice has a few <b>small stones</b> in it. The stones are easy to see. What is the best way to take them out?', ['Handpicking', 'Filtering with paper', 'Using a magnet', 'Evaporation'], 1,
        'There are only a few stones and they are easy to see, so we pick them out by hand. A magnet does not pull stones, and filtration and evaporation are used with liquids.', r1),
      chp('Wind on the farm', 'A farmer drops a mix of <b>grain and husk</b> from a height on a windy day. The heavy grain falls straight down. The light husk is blown away. What is this method called?', ['Threshing', 'Sieving', 'Winnowing', 'Decantation'], 3,
        'Winnowing uses the wind to separate light husk from heavy grain. Threshing comes earlier: it beats the grain off the stalks.', r2),
      pic('Builder\'s sieve', 'A builder sieves <b>40 kg</b> of sand mixed with gravel. In every <b>4 kg</b> of the mix, <b>3 kg</b> is fine sand that falls through the holes. How many kilograms of <b>gravel</b> stay in the sieve?', 10, [0, 40, 1, 'gravel left in the sieve (kg)'],
        '40 kg is 10 lots of 4 kg. Sand = 10 × 3 = 30 kg, so gravel = 40 − 30 = 10 kg.', r3),
      chp('Pour off the top', 'Muddy water stands in a glass until the mud <b>settles</b> at the bottom. Then the clear water on top is <b>gently poured</b> into another glass. What is the pouring step called?', ['Sedimentation', 'Decantation', 'Condensation', 'Filtration'], 2,
        'Letting the mud settle is sedimentation. Pouring off the clear water above it is decantation.', r4),
      pic('Chalk on the filter', 'Chalk powder does not dissolve in water. You filter some chalky water. The dry filter paper weighed <b>2 g</b>. After drying, the paper with the chalk on it weighs <b>9 g</b>. How many grams of chalk were in the water?', 7, [0, 20, 0.5, 'chalk caught (g)'],
        'The water passed through the paper but the chalk stayed on it. Chalk = 9 − 2 = 7 g.', r5),
      pic('Salt pan in the Sun', 'Lake water in a shallow pan has <b>30 g</b> of salt in every litre. The Sun dries up <b>6 L</b> of this water. How many grams of salt are left in the pan?', 180, [0, 400, 10, 'salt left in the pan (g)'],
        'Only the water evaporates; all the salt stays. Salt = 30 × 6 = 180 g.', r6),
      chp('Three in a bowl', 'A bowl holds <b>sand, salt and iron filings</b> mixed together. Which order of steps gets all three back?', ['Water and evaporate, then magnet, then filter', 'Filter, then magnet, then water and evaporate', 'Magnet, then water and filter, then evaporate', 'Evaporate, then magnet, then water and filter'], 3,
        'First a magnet pulls out the iron. Then water dissolves the salt, and filtering keeps back the sand. Last, evaporating the water leaves the salt.', r7),
      pic('Nothing is lost', 'A <b>100 g</b> mix of sand, salt and iron is separated. The magnet picks up <b>15 g</b> of iron. The filter paper keeps <b>60 g</b> of dry sand. How many grams of salt are left after the water evaporates?', 25, [0, 100, 1, 'salt recovered (g)'],
        'The parts add up to the whole, so salt = 100 − 15 − 60 = 25 g.', r8) ]);
})();

/* ================= REAL WORLD · Sports · Swimming · Float Line: Fresh vs Salt (syllabus topic H189) =================
   A cutaway tank: a swimmer silhouette lies at the surface, the water (drawn as drifting dots, more of them in
   saltier water) covers the part of the body that is under, weight and buoyancy arrows act on the body, and a
   measuring column beside the tank shows the student's value.
   Eight rounds: body volume from mass and density, percentage under in fresh water, in sea water, why the sea is
   easier, body density after a deep breath, net upward force when held under, why lean legs sink, and floating in a
   very salty lake. Fictional swimmers and places only. Placed in Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Swimming';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, NAVY = '#26324d', CAP = ORG, GLASS = '#9fb3c8';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);

  // fixed seeded points in the unit square for the water dots (no Math.random in a draw)
  const PTS = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length:260 }, () => [r(), r(), r() * TAU]); })();

  /* ---- a tank in cutaway: x0..x1, top yt, bottom yb, water surface ys; n dots of water (more for denser water) ---- */
  const tankBack = (ctx, x0, x1, yt, yb) => { ctx.fillStyle = '#f4f7fb'; ctx.fillRect(x0, yt, x1 - x0, yb - yt); };
  const tankWater = (ctx, x0, x1, ys, yb, n) => { const t = now();
    ctx.fillStyle = 'rgba(70,150,215,.55)'; ctx.beginPath(); ctx.moveTo(x0, yb);
    for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, ys + 2 * Math.sin(x * 0.05 - t * 1.6)); ctx.lineTo(x1, yb); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = x0; x <= x1; x += 8) { const y = ys + 2 * Math.sin(x * 0.05 - t * 1.6); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    for (let i = 0; i < n; i++) { const p = PTS[i], x = x0 + 6 + p[0] * (x1 - x0 - 12) + 3 * Math.sin(t * 1.1 + p[2]), y = ys + 8 + p[1] * (yb - ys - 14) + 3 * Math.cos(t * 0.9 + p[2] * 1.7);
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, TAU); ctx.fill(); } };
  const tankGlass = (ctx, x0, x1, yt, yb) => { ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, yt); ctx.lineTo(x0, yb); ctx.lineTo(x1, yb); ctx.lineTo(x1, yt); ctx.stroke(); };
  const DOTS = { fresh:70, sea:95, lake:150 };

  // a swimmer lying flat, side view, facing right; centre (cx, cy), scale s, leg angle la (rad, down = +), arm sweep ph
  const swimmer = (ctx, cx, cy, s = 1, la = 0, ph = 0) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    // legs hinge at the hip (x −50)
    ctx.save(); ctx.translate(-50, 4); ctx.rotate(la); const k = Math.sin(ph * 2) * 2;
    line(ctx, 0, -3, -92, -4 + k, NAVY, 12); line(ctx, 0, 4, -92, 6 - k, '#3a4766', 12); ctx.restore();
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.ellipse(0, 0, 62, 17, 0, 0, TAU); ctx.fill();
    // arms stretched ahead, hands sculling gently
    const hy = 3 * Math.sin(ph);
    line(ctx, 46, -6, 126, -8 + hy, '#3a4766', 9); line(ctx, 46, -2, 122, -2 - hy, NAVY, 9);
    circ(ctx, 80, -17, 14, CAP); ctx.restore(); };
  // body centre for a floating body: the waterline sits a fraction f of the way up its 34 px thickness
  const floatY = (ys, f, s = 1) => ys + (34 * f - 17) * s;
  // weight (down, red) and buoyancy (up, blue) arrows at the body; lengths in px
  const forces = (ctx, cx, cy, wL, bL) => { arrow(ctx, cx - 6, cy + 4, cx - 6, cy + 4 + wL, RED, 4); txt(ctx, 'W', cx - 22, cy + wL - 4, RED, 17, 'right');
    arrow(ctx, cx + 10, cy - 4, cx + 10, cy - 4 - bL, BLU, 4); txt(ctx, 'B', cx + 26, cy - bL + 12, BLU, 17); };

  // a measuring column on the right: scale lo..hi, the student's value v shaded, labelled marks
  const column = (ctx, v, lo, hi, marks, x = 790, yt = 222, yb = 476, w = 70) => { const t = now(), f = Math.max(0, Math.min(1, (v - lo) / (hi - lo))), yv = yb - f * (yb - yt);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, yt - 6, w, yb - yt + 12, 10); ctx.fill(); ctx.strokeStyle = NAVY; ctx.lineWidth = 3; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.28)'; ctx.beginPath(); ctx.moveTo(x + 3, yb + 3); ctx.lineTo(x + 3, yv);
      for (let xx = x + 3; xx <= x + w - 3; xx += 4) ctx.lineTo(xx, yv + 1.6 * Math.sin(xx * 0.18 + t * 2.2)); ctx.lineTo(x + w - 3, yb + 3); ctx.closePath(); ctx.fill(); }
    marks.forEach(m => { const y = yb - (m - lo) / (hi - lo) * (yb - yt); line(ctx, x - 8, y, x + 12, y, NAVY, 2); txt(ctx, String(m), x - 14, y + 5, SOFT, 14, 'right'); });
    for (let i = 0; i <= 20; i++) { const y = yb - i / 20 * (yb - yt); line(ctx, x + w - 10, y, x + w, y, '#8a8fa8', 1.5); }
    line(ctx, x - 4, yv, x + w + 4, yv, VIO, 3); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size:s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- the main tank: x 34–660, top 200, bottom 486, surface 290; the swimmer floats at the fraction set by the given densities ---- */
  const X0 = 34, X1 = 700, YT = 200, YB = 486, YS = 290;
  const floating = (ctx, f, dots, arrows = true) => { const t = now(), cx = 330, cy = floatY(YS, f) + 2.5 * Math.sin(t * 1.3);
    tankBack(ctx, X0, X1, YT, YB); swimmer(ctx, cx, cy, 1, 0, t * 1.8); tankWater(ctx, X0, X1, YS, YB, dots); tankGlass(ctx, X0, X1, YT, YB);
    if (arrows) forces(ctx, cx, cy, 70, 70); };
  const FB = 985 / 1000, SB = 985 / 1025, LB = 985 / 1240;

  // R1: the swimmer in the pool; the column is a measuring jug of the student's litres
  const r1 = (ctx, v) => { data(ctx, 'm = 70 kg      ρ = 985 kg/m³'); floating(ctx, FB, DOTS.fresh); column(ctx, v, 0, 120, [0, 20, 40, 60, 80, 100, 120]); txt(ctx, 'L', 825, 506, SOFT, 15, 'center'); };
  // R2: fresh water; the column is the student's percentage of the body under water
  const r2 = (ctx, v) => { data(ctx, 'ρ = 985 kg/m³      1000 kg/m³'); floating(ctx, FB, DOTS.fresh); column(ctx, v, 0, 100, [0, 25, 50, 75, 100]); txt(ctx, '%', 825, 506, SOFT, 15, 'center'); };
  // R3: sea water (more dots)
  const r3 = (ctx, v) => { data(ctx, 'ρ = 985 kg/m³      1025 kg/m³'); floating(ctx, SB, DOTS.sea); column(ctx, v, 80, 100, [80, 85, 90, 95, 100]); txt(ctx, '%', 825, 506, SOFT, 15, 'center'); };
  // R4: two small tanks side by side, fresh and sea, same swimmer
  const mini = (ctx, x0, x1, f, dots, lab, ph) => { const t = now(), ys = 300, cx = (x0 + x1) / 2 + 6, cy = floatY(ys, f, 0.62) + 2 * Math.sin(t * 1.3 + ph);
    tankBack(ctx, x0, x1, 230, 470); swimmer(ctx, cx, cy, 0.62, 0, t * 1.8 + ph); tankWater(ctx, x0, x1, ys, 470, dots); tankGlass(ctx, x0, x1, 230, 470);
    txt(ctx, lab, (x0 + x1) / 2, 500, NAVY, 17, 'center'); };
  const r4 = ctx => { mini(ctx, 34, 252, FB, 45, '1000 kg/m³', 0); mini(ctx, 280, 498, SB, 62, '1025 kg/m³', 1.7); };
  // R5: a deep breath: the chest swells and shrinks with slow breathing, bubbles of air drawn in the lungs
  const r5 = (ctx, v) => { const t = now(), cx = 330, cy = floatY(YS, FB) + 2.5 * Math.sin(t * 1.3), br = 0.5 + 0.5 * Math.sin(t * 1.2);
    data(ctx, 'm = 70 kg      V = 74 L'); tankBack(ctx, X0, X1, YT, YB); swimmer(ctx, cx, cy, 1, 0, t * 1.8);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(cx + 22, cy - 2, 20 + 5 * br, 8 + 3 * br, 0, 0, TAU); ctx.fill();
    tankWater(ctx, X0, X1, YS, YB, DOTS.fresh); tankGlass(ctx, X0, X1, YT, YB); column(ctx, v, 800, 1100, [800, 900, 1000, 1100]); txt(ctx, 'kg/m³', 825, 506, SOFT, 15, 'center'); };
  // R6: held under, then let go: the swimmer rises (fading at the ends of the loop), bubbles rise; W and B from the data, the student's net force as a purple arrow
  const r6 = (ctx, v) => { const t = now(), p = ((t + 3) % 7) / 7, cx = 330, cy = YS + 140 - 80 * p, a = Math.min(1, p * 7, (1 - p) * 7);
    data(ctx, 'V = 74 L      1000 kg/m³      W = 700 N'); tankBack(ctx, X0, X1, YT, YB);
    ctx.save(); ctx.globalAlpha = a; swimmer(ctx, cx, cy, 1, 0, t * 1.8); ctx.restore();
    tankWater(ctx, X0, X1, YS, YB, DOTS.fresh); tankGlass(ctx, X0, X1, YT, YB);
    for (let i = 0; i < 6; i++) { const q = ((t * 0.5 + i / 6) % 1), bx = cx + 70 + 10 * Math.sin(i * 2.3 + t), by = cy - 10 - q * (cy - YS - 6); if (by > YS + 4) circ(ctx, bx, by, 3 + (i % 3), null, 'rgba(255,255,255,.85)', 1.5); }
    ctx.save(); ctx.globalAlpha = a; forces(ctx, cx, cy, 70, 74); ctx.restore();
    const L = Math.max(0, Math.min(100, v)) * 1.2; if (L > 2) arrow(ctx, cx + 150, cy + 10, cx + 150, cy + 10 - L, VIO, 5);
    column(ctx, v, 0, 100, [0, 25, 50, 75, 100]); txt(ctx, 'N', 825, 506, SOFT, 15, 'center'); };
  // R7: a lean swimmer on her back: the legs slowly sink, then a small kick lifts them again (a 6 s loop)
  const r7 = ctx => { const t = now(), p = (t % 6) / 6, la = p < 0.8 ? 0.05 + 0.3 * p / 0.8 : 0.35 - 0.3 * (p - 0.8) / 0.2, cx = 300, cy = floatY(300, FB, 0.8);
    tankBack(ctx, 34, 498, 220, 480); swimmer(ctx, cx, cy, 0.8, la, t * 1.8); tankWater(ctx, 34, 498, 300, 480, 55); tankGlass(ctx, 34, 498, 220, 480); };
  // R8: the very salty lake (many dots); the body rides visibly higher
  const r8 = (ctx, v) => { data(ctx, 'ρ = 985 kg/m³      1240 kg/m³'); floating(ctx, LB, DOTS.lake); column(ctx, v, 60, 100, [60, 70, 80, 90, 100]); txt(ctx, '%', 825, 506, SOFT, 15, 'center'); };

  /* ================= H189 · Float Line: Fresh vs Salt ================= */
  G('w-sport')('H189', 'spswfloat', '🌊', 'Float Line: Fresh vs Salt', 'Archimedes\' Principle: fraction under water = body density ÷ water density',
    'A body in water is pushed up by a <b>buoyancy</b> force equal to the weight of the water it pushes aside (<b>Archimedes\' principle</b>): B = water density × volume under water × g. <b>Density</b> = mass ÷ volume, and 1 L = 0.001 m³. A floating body settles where the buoyancy equals its weight. That happens when <b>fraction under water = body density ÷ water density</b>. Salt makes water denser, so the same swimmer floats a little higher in the sea. Air in the lungs adds volume but almost no mass, so a deep breath lowers body density. Fat is less dense than water, while muscle and bone are denser.',
    'density = mass ÷ volume      fraction under = ρ(body) ÷ ρ(water)      B = ρ(water) × V(under) × g      W = m × g      1 L = 0.001 m³',
    'Change litres to cubic metres first (÷ 1000). The fraction under water is body density ÷ water density; multiply by 100 for a percentage.',
    'Put an egg in a glass of tap water, then stir in salt one spoon at a time and watch it rise and float.',
    [ pic('Body volume', 'A swimmer of mass <b>70 kg</b> has an average body density of <b>985 kg/m³</b>. What is her body volume, to the nearest litre?', 71, [0, 120, 1, 'body volume (L)'],
        'V = m ÷ ρ = 70 ÷ 985 ≈ 0.071 m³, and 0.071 × 1000 ≈ 71 L.', r1),
      pic('Fresh-water float', 'Her body density is <b>985 kg/m³</b> and the pool\'s fresh water is <b>1000 kg/m³</b>. What percentage of her body is under water when she floats?', 98.5, [0, 100, 0.5, 'body under water (%)'],
        'fraction under = 985 ÷ 1000 = 0.985, so 98.5 % is under water and only 1.5 % sticks out.', r2),
      pic('Sea-water float', 'In the sea the water is <b>1025 kg/m³</b>. With her body density still <b>985 kg/m³</b>, what percentage of her body is under water, to 1 decimal place?', 96.1, [80, 100, 0.1, 'body under water (%)'],
        '985 ÷ 1025 ≈ 0.961, so 96.1 % is under and 3.9 % sticks out, more than twice the 1.5 % in fresh water.', r3),
      chp('Easier in the sea', 'Swimmers say floating is <b>easier in the sea</b> than in a pool. Why?', ['Salt soaks in and makes her body lighter', 'Denser water: each litre pushes up more', 'Waves keep lifting her up towards the air', 'Warmer sea water pushes up more strongly'], 2,
        'Buoyancy = water density × volume under × g. Each cubic metre of sea water under her gives 1025 × 10 = 10 250 N of push instead of 10 000 N, so less of her body needs to be under to hold up the same weight.', r4),
      pic('A deep breath', 'Taking a deep breath, the <b>70 kg</b> swimmer swells to a volume of <b>74 L</b>. What is her new average density, to the nearest kg/m³?', 946, [800, 1100, 1, 'body density (kg/m³)'],
        '74 L = 0.074 m³, so ρ = 70 ÷ 0.074 ≈ 946 kg/m³. The air in her lungs added volume but almost no mass.', r5),
      pic('Let go underwater', 'With that breath (<b>74 L</b>) she is held fully under fresh water (<b>1000 kg/m³</b>), then let go. Her weight is <b>700 N</b> and g = 10 N/kg. What is the net upward force on her?', 40, [0, 100, 5, 'net upward force (N)'],
        'B = 1000 × 0.074 × 10 = 740 N up and her weight is 700 N down, so the net force is 740 − 700 = 40 N upward and she rises.', r6),
      chp('Sinking legs', 'A lean, muscular swimmer floats on her back, but her <b>legs slowly sink</b> while her chest stays up. Why?', ['Her legs are longer, so gravity pulls them more', 'Water is denser near the pool floor', 'Her legs hold more air than her chest', 'Muscle and bone are denser than fat'], 4,
        'Fat is about 900 kg/m³, muscle about 1060 kg/m³ and bone about 1900 kg/m³. Her chest holds air and stays light, but her legs are mostly muscle and bone, denser than the 1000 kg/m³ water, so they sink until she kicks.', r7),
      pic('The salty lake', 'In a very salty lake the water is <b>1240 kg/m³</b>. With her body density at <b>985 kg/m³</b>, what percentage of her body is under water, to 1 decimal place?', 79.4, [60, 100, 0.1, 'body under water (%)'],
        '985 ÷ 1240 ≈ 0.794, so 79.4 % is under and 20.6 % floats above the surface: she can lie back with no effort at all.', r8) ]);
})();

/* ================= HIGH SCHOOL · Real world · Jet engines (syllabus topic H72) =================
   A cut-away turbofan seen from the side: big fan, compressor stages, combustor, turbine stages and nozzle,
   with air particles flowing through it (most of them round the core through the bypass duct, the rest
   heated in the core) and a strip of five stages (intake → compression → combustion → turbine → thrust).
   Six rounds: thrust = ṁ(v_out − v_in), bypass ratio, multiplying pressure ratios, what drives the fan,
   why airliners use a big fan, and the heat power of the fuel. Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Aviation · Jet Engines';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // the largest font size (≤ size) that fits the text in maxW pixels
  const fit = (ctx, s, maxW, size) => { for (let z = size; z > 9; z--) { ctx.font = '800 ' + z + 'px Nunito, "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) return z; } return 9; };
  const data = (ctx, list, x = 610, y = 240, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 18));
  const hash = (i, k) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
  const mix = (a, b, k) => { k = Math.max(0, Math.min(1, k)); return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',') + ')'; };
  // piecewise-linear profile through [x, value] points
  const pl = tab => x => { if (x <= tab[0][0]) return tab[0][1]; for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const [x0, y0] = tab[i - 1], [x1, y1] = tab[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return tab[tab.length - 1][1]; };

  /* ---- the turbofan, in engine units: axis along y = 0, air flows left to right from x = −260 to x = 230 ---- */
  const coreIn = pl([[-175, 22], [-150, 22], [-120, 24], [-95, 26], [-20, 27], [-12, 20], [38, 20], [45, 24], [105, 20], [125, 14], [150, 0], [230, 0]]);
  const coreOut = pl([[-150, 48], [-120, 46], [-95, 44], [-20, 37], [-12, 42], [38, 42], [45, 37], [105, 46], [125, 40], [150, 30], [230, 36]]);
  const bypIn = pl([[-150, 52], [-140, 56], [0, 60], [70, 56], [125, 44], [230, 44]]);
  const bypOut = pl([[-260, 108], [-150, 108], [-40, 102], [70, 90], [230, 92]]);
  const COLD = [58, 123, 213], WARM = [205, 150, 120], HOT = [255, 96, 24], EXH = [240, 140, 60];
  const coreCol = x => x < -150 ? mix(COLD, COLD, 0) : x < -12 ? mix(COLD, WARM, (x + 150) / 138) : x < 40 ? mix(WARM, HOT, (x + 12) / 22) : mix(HOT, EXH, (x - 40) / 70);
  const STAGES = [-150, -12, 40, 110];                      // boundaries: intake | compression | combustion | turbine | thrust
  const stageOf = x => STAGES.filter(b => x >= b).length;
  // one particle: core or bypass, its lane f (0…1), its side (±1) and its x; returns [x, y, colour, radius]
  const NP = 90, RATE = 0.2;
  const particle = (i, t) => { const core = i % 5 === 0, f = 0.12 + 0.76 * hash(i, 1), sg = hash(i, 2) < 0.5 ? -1 : 1, u = (t * RATE + hash(i, 3)) % 1;
    const x = -260 + 490 * Math.pow(u, core ? 1.6 : 1.25);
    let r; if (core) { const xx = Math.max(-150, x); r = coreIn(xx) + 3 + (coreOut(xx) - coreIn(xx) - 6) * f; if (x > 150) r = 3 + 30 * f; }
    else { const xx = Math.max(-150, x); r = bypIn(xx) + 3 + (bypOut(xx) - bypIn(xx) - 6) * f; }
    return [x, sg * r, core ? coreCol(x) : mix(COLD, COLD, 0), core ? 3.6 : 3, u]; };
  // the tracer: a marked core particle whose position lights up the stage strip
  const tracerX = t => -260 + 490 * Math.pow((t * RATE) % 1, 1.6);

  // a row of blades between radii a and b (both halves), with stripes sliding to look like turning
  const row = (ctx, x, w, a, b, col, t, sp = 1) => { [-1, 1].forEach(sg => { const y0 = sg * a, y1 = sg * b, lo = Math.min(y0, y1), hi = Math.max(y0, y1);
    ctx.fillStyle = col; ctx.fillRect(x - w / 2, lo, w, hi - lo);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; for (let k = 0; k < 3; k++) { const yy = lo + (((k / 3 + t * sp * 1.7) % 1 + 1) % 1) * (hi - lo); ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.lineTo(x + w / 2, yy - 3); ctx.stroke(); } }); };
  const band = (ctx, fTop, fBot, x0, x1, fill, stroke) => { [-1, 1].forEach(sg => { ctx.beginPath(); for (let x = x0; x <= x1; x += 5) ctx.lineTo(x, sg * fTop(x)); for (let x = x1; x >= x0; x -= 5) ctx.lineTo(x, sg * fBot(x)); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); } }); };

  // (cx, cy): screen position of the engine axis at x = 0; s: scale. o.labels: part names; o.fuel: fuel pipe; o.flame: flame size
  const engine = (ctx, cx, cy, s, o = {}) => { const t = now();
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    // pylon on top
    ctx.fillStyle = '#d5d9e3'; ctx.beginPath(); ctx.moveTo(-120, -124); ctx.lineTo(-60, -170); ctx.lineTo(110, -170); ctx.lineTo(60, -106); ctx.closePath(); ctx.fill();
    // duct backgrounds: bypass (pale blue) and core gas path (pale)
    band(ctx, bypIn, bypOut, -150, 70, '#e8f1fb'); band(ctx, coreIn, coreOut, -150, 150, '#f4efe8');
    ctx.fillStyle = '#e8f1fb'; [-1, 1].forEach(sg => ctx.fillRect(-212, sg > 0 ? 0 : -108, 62, 108));
    // combustor glow
    band(ctx, x => coreIn(x) + 1, x => coreOut(x) - 1, -12, 38, '#ffdcb8');
    const fl = o.flame == null ? 1 : o.flame;
    [-1, 1].forEach(sg => { for (let k = 0; k < 3; k++) { const x0 = -4 + k * 13, j = 0.75 + 0.25 * Math.sin(t * 13 + k * 2 + sg), L = (16 + 10 * fl) * j, r = (coreIn(x0) + coreOut(x0)) / 2, hw = 5 + 3 * Math.min(fl, 1.5);
      ctx.fillStyle = k % 2 ? '#ffb347' : '#ff7a1a'; ctx.beginPath(); ctx.moveTo(x0, sg * r - hw); ctx.quadraticCurveTo(x0 + L * 0.6, sg * r - hw, x0 + L, sg * r); ctx.quadraticCurveTo(x0 + L * 0.6, sg * r + hw, x0, sg * r + hw); ctx.closePath(); ctx.fill(); } });
    // inner body (hub) with the spinner, and the core casing that splits the air
    ctx.fillStyle = '#8d94a6'; ctx.beginPath(); ctx.moveTo(-212, 0); ctx.quadraticCurveTo(-200, -22, -175, -22);
    for (let x = -175; x <= 150; x += 5) ctx.lineTo(x, -coreIn(x)); for (let x = 150; x >= -175; x -= 5) ctx.lineTo(x, coreIn(x)); ctx.lineTo(-175, 22); ctx.quadraticCurveTo(-200, 22, -212, 0); ctx.fill();
    band(ctx, bypIn, coreOut, -150, 125, '#aeb5c4', '#6b7284');
    // shafts inside the hub: low-pressure (fan ↔ last turbines) and high-pressure (compressor ↔ first turbines)
    line(ctx, -182, -3, 104, -3, '#5b6172', 2); line(ctx, -182, 3, 104, 3, '#5b6172', 2); line(ctx, -92, -10, 58, -10, '#4a4f5e', 2); line(ctx, -92, 10, 58, 10, '#4a4f5e', 2);
    // blade rows: fan, 2 + 6 compressor stages, 2 + 4 turbine stages, and the still guide vanes behind the fan
    row(ctx, -182, 10, 22, 106, '#6f7688', t, 0.7);
    [-140].forEach(x => [-1, 1].forEach(sg => { for (let k = 0; k < 4; k++) { const r = bypIn(x) + 4 + k * 12; line(ctx, x - 4, sg * r, x + 4, sg * (r + 8), '#9aa1b2', 2); } }));
    [-130, -112].forEach(x => row(ctx, x, 7, coreIn(x), coreOut(x), '#7f8fae', t, 0.7));
    [-86, -73, -60, -47, -35, -24].forEach(x => row(ctx, x, 6, coreIn(x), coreOut(x), '#6d7fa3', t, 1.2));
    [47, 57].forEach(x => row(ctx, x, 6, coreIn(x), coreOut(x), '#9a6b55', t, 1.2));
    [70, 81, 92, 103].forEach(x => row(ctx, x, 7, coreIn(x), coreOut(x), '#86705f', t, 0.7));
    // nacelle shells (cut away: we see the top and bottom walls)
    [-1, 1].forEach(sg => { ctx.beginPath(); [[-215, 110], [-206, 120], [-150, 126], [-40, 122], [70, 104], [70, 90], [-40, 102], [-150, 108], [-206, 108], [-215, 110]].forEach(([x, r], i) => i ? ctx.lineTo(x, sg * r) : ctx.moveTo(x, sg * r));
      ctx.fillStyle = '#c9cfdc'; ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke(); });
    // fuel pipe from the pylon down to the combustor
    if (o.fuel) { ctx.strokeStyle = '#c08a1a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(34, -170); ctx.lineTo(34, -60); ctx.lineTo(22, -44); ctx.stroke(); }
    // air particles
    for (let i = 0; i < NP; i++) { const [x, y, c, R, u] = particle(i, t); ctx.globalAlpha = Math.min(1, u * 8, (1 - u) * 8); dot(ctx, x, y, c, R); }
    ctx.globalAlpha = 1;
    const tx = tracerX(t), tr = (coreIn(Math.max(-150, tx)) + coreOut(Math.max(-150, tx))) / 2, ty = tx > 150 ? -18 : -tr;
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx, ty, 7, 0, 7); ctx.stroke(); dot(ctx, tx, ty, coreCol(tx), 4.5);
    ctx.restore();
    if (o.labels) { const P = (x, y) => [cx + x * s, cy + y * s], top = cy - 126 * s - 14, bot = cy + 126 * s + 22;
      [['fan', -182, -1], ['combustor', 13, -1], ['nozzle', 140, -1], ['compressor', -60, 1], ['turbine', 76, 1]].forEach(([k, x, sg]) => { const [px, py] = P(x, sg * 40), ly = sg < 0 ? top : bot;
        ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, ly + (sg < 0 ? 4 : -14)); ctx.stroke();
        const s2 = T(k); txt(ctx, s2, px, ly, INK, fit(ctx, s2, 110, 14), 'center'); }); }
    return stageOf(tracerX(t)); };

  /* ---- the strip of five stages; act: the one lit up ---- */
  const ICONS = ['intake', 'compression', 'combustion', 'turbine', 'thrust'];
  const strip = (ctx, x, y, w, act) => { const gap = 16, cw = (w - 4 * gap) / 5, h = 62, t = now();
    ICONS.forEach((k, i) => { const bx = x + i * (cw + gap), on = i === act, ix = bx + cw / 2, iy = y + 22;
      ctx.fillStyle = on ? '#fff3c4' : '#fff'; U.rr(ctx, bx, y, cw, h, 10); ctx.fill(); ctx.strokeStyle = on ? VIO : '#c7cbe0'; ctx.lineWidth = on ? 3 : 1.5; ctx.stroke();
      const c = on ? VIO : SOFT;
      if (i === 0) { [-8, 0, 8].forEach(d => arrow(ctx, ix - 16, iy + d, ix + 2, iy + d, BLU, 2)); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(ix + 14, iy, 12, Math.PI * 0.6, Math.PI * 1.4, true); ctx.stroke(); }
      if (i === 1) { ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ix - 16, iy - 13); ctx.lineTo(ix + 14, iy - 5); ctx.moveTo(ix - 16, iy + 13); ctx.lineTo(ix + 14, iy + 5); ctx.stroke(); [-4, 4].forEach(d => line(ctx, ix - 8 + d * 2, iy - 9 + Math.abs(d) * 0.3, ix - 8 + d * 2, iy + 9 - Math.abs(d) * 0.3, c, 2)); }
      if (i === 2) { const j = 1 + 0.12 * Math.sin(t * 9); ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(ix, iy - 14 * j); ctx.quadraticCurveTo(ix + 13, iy + 2, ix, iy + 12); ctx.quadraticCurveTo(ix - 13, iy + 2, ix, iy - 14 * j); ctx.fill();
        ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(ix, iy - 4); ctx.quadraticCurveTo(ix + 6, iy + 5, ix, iy + 11); ctx.quadraticCurveTo(ix - 6, iy + 5, ix, iy - 4); ctx.fill(); }
      if (i === 3) { const a0 = t * 3; ctx.fillStyle = c; for (let b = 0; b < 4; b++) { const a = a0 + b * Math.PI / 2; ctx.beginPath(); ctx.moveTo(ix, iy); ctx.quadraticCurveTo(ix + 14 * Math.cos(a - 0.5), iy + 14 * Math.sin(a - 0.5), ix + 14 * Math.cos(a + 0.3), iy + 14 * Math.sin(a + 0.3)); ctx.closePath(); ctx.fill(); } dot(ctx, ix, iy, '#fff', 3); }
      if (i === 4) { arrow(ctx, ix + 16, iy, ix - 18, iy, c, 5); [-7, 0, 7].forEach(d => line(ctx, ix + 6, iy + d + 10, ix + 18, iy + d + 10, ORG, 1.5)); }
      const s = T(k); txt(ctx, s, ix, y + h - 8, on ? VIO : INK, fit(ctx, s, cw - 6, 13), 'center');
      if (i < 4) arrow(ctx, bx + cw + 3, y + h / 2, bx + cw + gap - 3, y + h / 2, '#b8bdd3', 2); }); };

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the whole engine; the forward thrust arrow on the pylon grows with the slider (kN)
  const r1 = (ctx, v) => { const st = engine(ctx, 350, 285, 0.9); strip(ctx, 40, 438, 600, st);
    txt(ctx, 'v_in = 200 m/s', 40, 160, BLU, 17); arrow(ctx, 40, 176, 105, 176, BLU, 3);
    txt(ctx, 'v_out = 300 m/s', 470, 250, ORG, 17); arrow(ctx, 500, 262, 590, 262, ORG, 3);
    const L = Math.max(0, Math.min(100, v)) * 2.2; arrow(ctx, 300, 125, 300 - L, 125, VIO, 5); txt(ctx, T('thrust') + ' F', 310, 131, VIO, 16);
    data(ctx, ['ṁ = 400 kg/s'], 650, 260); };
  // R2: the engine; a bar split into bypass parts and one core part, from the slider
  const r2 = (ctx, v) => { const st = engine(ctx, 340, 285, 0.9); strip(ctx, 40, 438, 600, st);
    data(ctx, ['ṁ_fan = 500 kg/s', 'ṁ_bypass = 450 kg/s'], 640, 240);
    const n = Math.max(0, Math.round(v)), W = 280, u = W / (n + 1), x0 = 640, y0 = 330;
    for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? '#6fa3e6' : '#4a86d8'; ctx.fillRect(x0 + k * u, y0, u, 30); }
    ctx.fillStyle = '#ff8a3a'; ctx.fillRect(x0 + n * u, y0, u, 30); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y0, W, 30);
    txt(ctx, T('bypass') + ' : ' + T('core') + ' = ' + fmt(v) + ' : 1', x0, y0 + 56, INK, fit(ctx, T('bypass') + ' : ' + T('core') + ' = ' + fmt(v) + ' : 1', W, 16)); };
  // R3: a close look at the compressor: 8 stages, each × 1.5; a gauge shows the ratio set on the slider
  const r3 = (ctx, v) => { const t = now(), x0 = 50, x1 = 600, yc = 290, n = 8;
    const hr = x => 120 - 75 * (x - x0) / (x1 - x0);          // half-height of the duct, narrowing towards the back
    ctx.fillStyle = '#e8f1fb'; ctx.beginPath(); ctx.moveTo(x0, yc - hr(x0)); ctx.lineTo(x1, yc - hr(x1)); ctx.lineTo(x1, yc + hr(x1)); ctx.lineTo(x0, yc + hr(x0)); ctx.closePath(); ctx.fill();
    line(ctx, x0, yc - hr(x0), x1, yc - hr(x1), '#5d6475', 4); line(ctx, x0, yc + hr(x0), x1, yc + hr(x1), '#5d6475', 4);
    ctx.fillStyle = '#8d94a6'; ctx.fillRect(x0, yc - 14, x1 - x0, 28);
    for (let k = 0; k < n; k++) { const x = x0 + 50 + k * 64, a = 14, b = hr(x) - 3; ctx.save(); ctx.translate(x, yc); row(ctx, 0, 12, a, b, '#6d7fa3', t, 1.1); ctx.restore();
      txt(ctx, '×1.5', x, yc - hr(x) - 12, VIO, 15, 'center'); }
    // particles crowd together as they move back (higher pressure)
    for (let i = 0; i < 60; i++) { const u = (t * 0.12 + hash(i, 5)) % 1, x = x0 + (x1 - x0) * u, f = hash(i, 6), sg = hash(i, 7) < 0.5 ? -1 : 1, y = yc + sg * (16 + (hr(x) - 20) * f);
      dot(ctx, x, y, mix(COLD, WARM, u), 3.2); }
    txt(ctx, 'p_in', x0, yc + hr(x0) + 26, BLU, 17); txt(ctx, 'p_out = ?', x1, yc + hr(x1) + 26, ORG, 17, 'right');
    // gauge: 0 … 40 times p_in
    const gx = 800, gy = 330, R = 80; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, R, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k <= 40; k += 10) { const a = Math.PI + Math.PI * k / 40; line(ctx, gx + (R - 10) * Math.cos(a), gy + (R - 10) * Math.sin(a), gx + R * Math.cos(a), gy + R * Math.sin(a), INK, 2); txt(ctx, String(k), gx + (R + 14) * Math.cos(a), gy + (R + 14) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    const a = Math.PI + Math.PI * Math.max(0, Math.min(40, v)) / 40; line(ctx, gx, gy, gx + (R - 14) * Math.cos(a), gy + (R - 14) * Math.sin(a), RED, 3); dot(ctx, gx, gy, INK, 5);
    txt(ctx, 'p_out ÷ p_in', gx, gy + 28, SOFT, 15, 'center');
    strip(ctx, 40, 450, 600, 1); };
  // R4: the engine with its parts named
  const r4 = ctx => { const st = engine(ctx, 262, 250, 0.8, { labels:true }); strip(ctx, 10, 410, 485, st); };
  // R5: a slim engine with a fast narrow jet (top) and a big-fan engine with a wide, slower jet (bottom)
  const r5 = ctx => { const t = now(), x = 120, y = 175;
    ctx.fillStyle = '#c9cfdc'; U.rr(ctx, x - 70, y - 26, 200, 52, 14); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffdcb8'; ctx.fillRect(x + 20, y - 14, 70, 28); ctx.fillStyle = '#8d94a6'; ctx.fillRect(x - 60, y - 3, 180, 6);
    ctx.save(); ctx.translate(x, y); [-50, -38, -26, -14, 0].forEach(xx => row(ctx, xx, 6, 3, 20, '#6d7fa3', t, 1.3)); [100, 112].forEach(xx => row(ctx, xx, 6, 3, 20, '#86705f', t, 1.3));
    for (let k = 0; k < 3; k++) { const j = 0.75 + 0.25 * Math.sin(t * 13 + k); ctx.fillStyle = k % 2 ? '#ffb347' : '#ff7a1a'; ctx.beginPath(); ctx.ellipse(38 + k * 18, 0, 12 * j, 7, 0, 0, 7); ctx.fill(); } ctx.restore();
    for (let i = 0; i < 14; i++) { const u = (t * 0.3 + hash(i, 10)) % 1; dot(ctx, x - 110 + 50 * u, y + (hash(i, 11) - 0.5) * 34, mix(COLD, COLD, 0), 3); }
    for (let i = 0; i < 30; i++) { const u = (t * 0.55 + hash(i, 8)) % 1, px = x + 130 + 260 * u, py = y + (hash(i, 9) - 0.5) * 22; ctx.globalAlpha = 1 - u; dot(ctx, px, py, mix(HOT, EXH, u), 3); }
    ctx.globalAlpha = 1; txt(ctx, T('slim engine, fast jet'), 30, 140, INK, 15);
    const st = engine(ctx, 245, 340, 0.62); txt(ctx, T('big fan, slower jet'), 30, 252, INK, 15); return st; };
  // R6: fuel is piped into the combustor; the flame and the power bar follow the slider (MW)
  const r6 = (ctx, v) => { const st = engine(ctx, 330, 290, 0.9, { fuel:true, labels:true, flame:Math.max(0, Math.min(100, v)) / 40 }); strip(ctx, 30, 448, 600, st);
    txt(ctx, T('fuel') + ': 1 kg/s', 368, 132, '#a8740f', 16);
    data(ctx, ['43 MJ/kg'], 660, 240);
    const bx = 700, by = 440, bh = 160, hh = bh * Math.max(0, Math.min(100, v)) / 100; ctx.fillStyle = '#f2f3f8'; ctx.fillRect(bx, by - bh, 60, bh);
    ctx.fillStyle = '#ff8a3a'; ctx.fillRect(bx, by - hh, 60, hh); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by - bh, 60, bh);
    [0, 50, 100].forEach(k => txt(ctx, k + ' MW', bx + 70, by - bh * k / 100 + 5, SOFT, 13)); };

  /* ================= H72 · Turbofan ================= */
  G('w-transport')('H72', 'hsturbo', '🛩️', 'Turbofan', 'Jet Engines: Thrust = ṁ(v_out − v_in)',
    'A jet engine pushes air backwards and the air pushes the engine forwards. The thrust is the <b>mass of air per second times the speed it gains</b>: <b>F = ṁ(v_out − v_in)</b>. Inside, the air is <b>compressed</b> stage by stage (the pressure ratios <b>multiply</b>), burned with fuel in the <b>combustor</b>, and the hot gas spins a <b>turbine</b> that drives the compressor and fan through shafts before leaving through the nozzle. In a <b>turbofan</b> most of the air goes round the core: the <b>bypass ratio</b> is bypass flow ÷ core flow. Moving a lot of air a little faster gives the same thrust as a little air very fast but wastes less energy (½ṁΔv²), so big fans <b>save fuel and are quieter</b>. The fuel\'s heat power is <b>P = fuel flow × energy per kg</b>.',
    'F = ṁ (v_out − v_in)      bypass ratio = ṁ_bypass ÷ ṁ_core      overall pressure ratio = r₁ × r₂ × … = rⁿ (n equal stages)      P_fuel = ṁ_fuel × energy per kg      jet kinetic energy per second = ½ṁΔv²',
    'Thrust uses the speed the air gains, not its exit speed. For the bypass ratio, first find the core flow. Equal stages multiply, so raise the stage ratio to the power of the number of stages. Fuel power is kilograms per second times joules per kilogram.',
    'Hold a hair dryer at arm\'s length on cold and then on hot: you can feel it push back on your hand. A desk fan on a toy car on a smooth floor rolls backwards: the push comes from the air thrown forwards.',
    [ pic('Thrust from a stream', 'At cruise, <b>400 kg</b> of air passes through the engine every second. It enters at <b>200 m/s</b> and leaves at <b>300 m/s</b>. Set the thrust <b>F = ṁ(v_out − v_in)</b>, in kN.', 40, [0, 100, 1, 'thrust (kN)'],
        'F = 400 kg/s × (300 − 200) m/s = 400 × 100 = 40 000 N = 40 kN. Only the speed the engine adds counts: using 300 m/s alone would give 120 kN, three times too much.', r1),
      pic('Bypass ratio', 'The fan swallows <b>500 kg</b> of air every second. <b>450 kg/s</b> flows round the core through the bypass duct and the rest goes through the core. Set the bypass ratio = bypass flow ÷ core flow.', 9, [0, 20, 1, 'bypass ratio'],
        'Core flow = 500 − 450 = 50 kg/s, so the bypass ratio = 450 ÷ 50 = 9: nine kilograms go round the core for every kilogram that passes through it.', r2),
      pic('Squeeze stage by stage', 'The compressor has <b>8 stages</b> and each stage raises the pressure <b>× 1.5</b>. Set the overall pressure ratio p_out ÷ p_in.', 25.6, [0, 40, 0.1, 'pressure ratio'],
        'Equal ratios multiply: 1.5⁸ = 1.5² × 1.5² × 1.5² × 1.5² = 2.25⁴ ≈ 25.6. Adding instead would give only 8 × 1.5 = 12, far too little.', r3),
      chp('What turns the fan?', 'The fan and the compressor need a lot of power to keep spinning. In flight, what drives them?', ['An electric motor in the hub', 'The turbine, using the hot gas', 'The exhaust nozzle', 'The fuel pump'], 2,
        'Hot, high-pressure gas from the combustor pushes on the turbine blades and spins them; shafts carry that power forward to the compressor and the fan. The nozzle only speeds up the gas and the pump only moves fuel.', r4),
      chp('Big fan, less fuel', 'Modern airliners use a huge fan with a high bypass ratio rather than a slim engine with a very fast jet. Why?', ['It makes the engine lighter', 'It heats the air more', 'Lots of air a bit faster uses less fuel', 'It stops ice forming on the wings'], 3,
        'Thrust is ṁΔv but the energy given to the jet is ½ṁΔv². Doubling ṁ and halving Δv keeps the thrust and halves the energy thrown away in the jet; the slower jet is also much quieter.', r5),
      pic('Fuel power', 'The engine burns <b>1 kg</b> of fuel every second and each kilogram releases <b>43 MJ</b> of heat. Set the heat power released in the combustor, in MW.', 43, [0, 100, 1, 'power (MW)'],
        'P = 1 kg/s × 43 MJ/kg = 43 MJ/s = 43 MW. Only roughly a third of it ends up pushing the plane along; the rest leaves as heat in the exhaust.', r6) ]);
})();

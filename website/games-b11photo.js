/* ================= HIGH SCHOOL BIOLOGY · Grade 11 · Photosynthesis in Depth (syllabus topic H221) =================
   Light reactions in the thylakoids make ATP and NADPH and split water; the Calvin cycle in the stroma uses them to
   fix carbon dioxide into sugar. Light, carbon dioxide and temperature limit the rate; C4 plants pump CO2 inwards.
   Eight rounds: where the light reactions happen, CO2 for two glucose, water split for twelve O2, what the Calvin
   cycle takes from the light reactions, ATP for one glucose, the limiting factor on the flat part of a rate curve,
   pondweed bubbles when the lamp comes closer, and why maize thrives in hot sun.
   Animated: stroma particles drifting in a chloroplast, molecules drifting into a leaf, oxygen bubbles leaving a
   membrane, the Calvin cycle wheel turning (with its inputs unlabelled where they are asked), tokens entering the
   wheel, a point running along a rate curve, bubbles rising from pondweed at the given rate, maize swaying in the sun.
   The student's value goes on its own bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Biology · Grade 11 · Photosynthesis';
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
  const LEAF = '#4f9a4a', LEAF_D = '#2f6b2a', STROMA = '#d9efc0', GRANA = '#3f8f3a';
  // small ball-and-stick molecules
  const atom = (ctx, x, y, r, col) => { circ(ctx, x, y, r, col, 'rgba(0,0,0,.35)', 1.2); circ(ctx, x - r * 0.3, y - r * 0.3, r * 0.3, 'rgba(255,255,255,.5)'); };
  const co2 = (ctx, x, y, s = 1) => { line(ctx, x - 14 * s, y, x + 14 * s, y, '#888', 3); atom(ctx, x - 15 * s, y, 7 * s, '#e05050'); atom(ctx, x + 15 * s, y, 7 * s, '#e05050'); atom(ctx, x, y, 8 * s, '#333'); };
  const h2o = (ctx, x, y, s = 1) => { line(ctx, x, y, x - 11 * s, y + 8 * s, '#888', 3); line(ctx, x, y, x + 11 * s, y + 8 * s, '#888', 3); atom(ctx, x - 11 * s, y + 8 * s, 5 * s, '#f4f4f4'); atom(ctx, x + 11 * s, y + 8 * s, 5 * s, '#f4f4f4'); atom(ctx, x, y, 8 * s, '#e05050'); };
  const o2 = (ctx, x, y, s = 1) => { line(ctx, x - 8 * s, y, x + 8 * s, y, '#888', 3); atom(ctx, x - 8 * s, y, 7 * s, '#e05050'); atom(ctx, x + 8 * s, y, 7 * s, '#e05050'); };
  const glucose = (ctx, x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 6; k++) { const a = k / 6 * TAU; k ? ctx.lineTo(22 * s * Math.cos(a), 22 * s * Math.sin(a)) : ctx.moveTo(22 * s, 0); } ctx.stroke();
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; atom(ctx, 22 * s * Math.cos(a), 22 * s * Math.sin(a), 6 * s, k === 5 ? '#e05050' : '#333'); } ctx.restore(); };

  /* ---- a chloroplast: double membrane, stroma, stacks of thylakoid discs joined by lamellae ---- */
  const chloroplast = (ctx, cx, cy, rx, ry, t) => { ell(ctx, cx, cy, rx + 8, ry + 8, 0, '#bfe0a4', '#5c8f3e', 3); ell(ctx, cx, cy, rx, ry, 0, STROMA, '#5c8f3e', 2);
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx - 2, ry - 2, 0, 0, TAU); ctx.clip();
    for (let k = 0; k < 40; k++) { const x = cx - rx + seed(k) * 2 * rx + 6 * Math.sin(t * 0.5 + k), y = cy - ry + seed(k + 40) * 2 * ry + 5 * Math.cos(t * 0.4 + k); circ(ctx, x, y, 2.2, 'rgba(90,140,60,.45)'); }
    ell(ctx, cx + rx * 0.45, cy + ry * 0.35, 26, 14, 0.3, 'rgba(255,255,255,.7)', '#c9c0a0', 1.5);
    const stacks = [-0.62, -0.31, 0, 0.31, 0.62].map((f, i) => [cx + f * rx, cy + (i % 2 ? 16 : -18)]);
    for (let i = 0; i < stacks.length - 1; i++) line(ctx, stacks[i][0], stacks[i][1], stacks[i + 1][0], stacks[i + 1][1], 'rgba(63,143,58,.7)', 4);
    stacks.forEach(([x, y]) => { for (let d = 0; d < 6; d++) { ctx.fillStyle = d % 2 ? GRANA : '#4fa24a'; U.rr(ctx, x - 26, y - 30 + d * 10, 52, 9, 4.5); ctx.fill(); } });
    ctx.restore(); };
  /* R1: a chloroplast inside a leaf cell; labels for the parts; stroma particles drift */
  const r1 = ctx => { const t = now(); ctx.fillStyle = '#eef6e9'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    chloroplast(ctx, 265, 320, 200, 110, t);
    tag(ctx, T('thylakoid stack (granum)'), 170, 196, 230, GRANA, 14); line(ctx, 170, 202, 141, 282, GRANA, 1.5);
    tag(ctx, T('stroma'), 380, 470, 160, '#5c8f3e', 14); line(ctx, 380, 452, 350, 400, '#5c8f3e', 1.5);
    tag(ctx, T('outer membranes'), 400, 196, 180, SOFT, 13); line(ctx, 400, 202, 420, 236, SOFT, 1.5); };

  /* R2: the overall equation, with carbon dioxide and water drifting into a leaf and glucose and oxygen drifting out */
  const EQ = '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂';
  const leafShape = (ctx, x, y, w, h, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = LEAF; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -h, w / 2, 0); ctx.quadraticCurveTo(0, h, -w / 2, 0); ctx.fill();
    line(ctx, -w / 2, 0, w / 2, 0, LEAF_D, 3); for (let k = -2; k <= 2; k++) { line(ctx, k * w / 7, 0, k * w / 7 + w / 9, -h * 0.4, LEAF_D, 1.5); line(ctx, k * w / 7, 0, k * w / 7 + w / 9, h * 0.4, LEAF_D, 1.5); } ctx.restore(); };
  const r2 = (ctx, v) => { given(ctx, [EQ, '2 C₆H₁₂O₆']); const t = now();
    ctx.fillStyle = '#eef6f0'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); leafShape(ctx, 365, 360, 300, 150, 0.05 * Math.sin(t * 0.6));
    for (let k = 0; k < 4; k++) { const q = fr(t / 6 + k / 4); co2(ctx, 70 + q * 150, 240 + k * 22 + 8 * Math.sin(q * 6 + k), 0.9); }
    for (let k = 0; k < 3; k++) { const q = fr(t / 6 + k / 3 + 0.1); h2o(ctx, 80 + q * 140, 420 + k * 24 + 6 * Math.sin(q * 5 + k), 0.9); }
    for (let k = 0; k < 2; k++) { const q = fr(t / 7 + k / 2); glucose(ctx, 520 + q * 110, 420 + 20 * k, 0.8, t * 0.4 + k); }
    for (let k = 0; k < 3; k++) { const q = fr(t / 6 + k / 3 + 0.2); o2(ctx, 520 + q * 130, 250 + k * 25, 0.9); }
    gauge(ctx, v, 40, [0, 10, 20, 30, 40], T('CO₂ molecules needed')); };

  /* R3: a thylakoid membrane: water molecules arrive, are split, and oxygen molecules float away */
  const r3 = (ctx, v) => { given(ctx, ['2H₂O → 4H⁺ + 4e⁻ + O₂', '12 O₂']); const t = now(), my = 380;
    ctx.fillStyle = STROMA; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    ctx.fillStyle = '#4fa24a'; ctx.fillRect(30, my, 670, 40); ctx.fillStyle = '#3f8f3a'; for (let x = 40; x < 700; x += 22) { circ(ctx, x, my + 4, 8, '#5fb35a'); circ(ctx, x, my + 36, 8, '#5fb35a'); }
    [[180, 0], [430, 1.3]].forEach(([px, ph]) => { ctx.fillStyle = '#2f6b2a'; U.rr(ctx, px - 30, my - 14, 60, 68, 14); ctx.fill(); circ(ctx, px, my + 20, 10 + 2 * Math.sin(t * 1.5 + ph), '#9be07a');
      for (let k = 0; k < 2; k++) { const q = fr(t / 4 + k / 2 + ph); h2o(ctx, px - 90 + 70 * q, my + 70 + 20 * k, 0.85); }
      const q = fr(t / 4 + ph * 0.3); o2(ctx, px + 20 + 30 * q, my - 30 - q * 140, 0.9); });
    for (let k = 0; k < 6; k++) { const q = fr(t / 5 + k / 6); U.text(ctx, 'H⁺', 560 + 20 * Math.sin(k + q * 3), my + 90 - q * 40, { size:13, color:'rgba(40,80,160,.8)' }); }
    gauge(ctx, v, 40, [0, 10, 20, 30, 40], T('water molecules split')); };

  /* ---- the Calvin cycle as a turning wheel: CO2 joins at the top, sugar leaves at the right ---- */
  const wheel = (ctx, cx, cy, R, t, inputs) => { const a = t * 0.6;
    ctx.strokeStyle = '#7fb85a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    for (let k = 0; k < 6; k++) { const b = a + k / 6 * TAU; ctx.save(); ctx.translate(cx + R * Math.cos(b), cy + R * Math.sin(b)); ctx.rotate(b + Math.PI / 2); ctx.fillStyle = LEAF_D; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-6, -8); ctx.lineTo(-6, 8); ctx.closePath(); ctx.fill(); ctx.restore(); }
    for (let k = 0; k < 5; k++) { const b = a * 1.0 + k / 5 * TAU + 0.3; circ(ctx, cx + (R - 30) * Math.cos(b), cy + (R - 30) * Math.sin(b), 8, '#f3d36b', '#b8962a', 1.5); }
    const q = fr(t / 3); co2(ctx, cx, cy - R - 70 + 60 * q, 0.9);
    const p = fr(t / 3 + 0.5); glucose(ctx, cx + R + 20 + 60 * p, cy, 0.6, t);
    inputs(cx, cy, R, t); };
  /* R4: the inputs from the light reactions arrive as two unlabelled kinds of token */
  const r4 = ctx => { const t = now(); ctx.fillStyle = '#eef6e9'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    tag(ctx, T('Calvin cycle'), 265, 334, 160, LEAF_D, 16);
    wheel(ctx, 265, 330, 110, t, (cx, cy, R, t) => { for (let k = 0; k < 3; k++) { const q = fr(t / 3 + k / 3); circ(ctx, cx - R - 100 + 85 * q, cy - 40 + 12 * k, 8, ORG, '#a85a1a', 1.5); }
      for (let k = 0; k < 2; k++) { const q = fr(t / 3 + k / 2 + 0.2); ctx.fillStyle = BLU; ctx.fillRect(cx - R - 108 + 85 * q, cy + 30 + 14 * k, 16, 10); } });
    tag(ctx, T('from the light reactions'), 120, 470, 200, SOFT, 13); };
  /* R5: tokens enter the wheel: 1 CO2, 3 ATP and 2 NADPH for every turn */
  const r5 = (ctx, v) => { given(ctx, [T('1 CO₂ per turn'), '3 ATP + 2 NADPH ' + T('per cycle turn')]); const t = now();
    ctx.fillStyle = '#eef6e9'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    wheel(ctx, 380, 370, 90, t, (cx, cy, R, t) => { for (let k = 0; k < 3; k++) { const q = fr(t / 3 + k / 3); circ(ctx, cx - R - 170 + 140 * q, cy - 34 + 12 * k, 8, ORG, '#a85a1a', 1.5); }
      for (let k = 0; k < 2; k++) { const q = fr(t / 3 + k / 2 + 0.2); ctx.fillStyle = BLU; ctx.fillRect(cx - R - 178 + 140 * q, cy + 26 + 14 * k, 16, 10); } });
    U.text(ctx, 'ATP', 50, 330, { size:15, color:ORG }); U.text(ctx, 'NADPH', 50, 418, { size:15, color:BLU });
    gauge(ctx, v, 40, [0, 10, 20, 30, 40], T('ATP for one glucose')); };

  /* R6: a rate graph: rate rises with light, then levels off; a point runs along the curve */
  const COND = '0.04 % CO₂  ·  25 °C';   // symbols and numbers only, no words to translate
  const rateF = I => 12 * (1 - Math.exp(-I / 25));
  const r6 = ctx => { const t = now(), ox = 90, oy = 450, W = 380, Hh = 260;
    ctx.fillStyle = '#fbfdf8'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    line(ctx, ox, oy, ox + W, oy, INK, 2); line(ctx, ox, oy, ox, oy - Hh, INK, 2); U.arrow(ctx, ox + W - 10, oy, ox + W + 6, oy, INK, 2); U.arrow(ctx, ox, oy - Hh + 10, ox, oy - Hh - 6, INK, 2);
    for (let k = 1; k <= 4; k++) line(ctx, ox + k * W / 4, oy, ox + k * W / 4, oy + 6, SOFT, 1.5);
    ctx.strokeStyle = GRN; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 100; i++) { const I = i, x = ox + I / 100 * W, y = oy - rateF(I) / 15 * Hh; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    const I = 50 + 48 * Math.sin(t * 0.5), px = ox + I / 100 * W, py = oy - rateF(I) / 15 * Hh; circ(ctx, px, py, 8, ORG, '#fff', 2);
    word(ctx, T('light intensity'), ox + W / 2, oy + 34, INK, 15, 'center', 300); ctx.save(); ctx.translate(ox - 30, oy - Hh / 2); ctx.rotate(-Math.PI / 2); word(ctx, T('rate of photosynthesis'), 0, 0, INK, 15, 'center', 240); ctx.restore();
    tag(ctx, COND, ox + W * 0.68, oy - Hh - 2, 220, SOFT, 14); };

  /* R7: a pondweed in a beaker by a lamp 40 cm away; bubbles rise at the given 12 a minute; a mark at 20 cm on the bench */
  const r7 = (ctx, v) => { given(ctx, ['40 cm: 12 ' + T('bubbles/min'), T('lamp moved to') + ' 20 cm']); const t = now();
    ctx.fillStyle = '#f4f2ea'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.fillStyle = '#b88a5a'; ctx.fillRect(30, 460, 670, 48);
    const bx = 520, lx = bx - 40 * 9; // 9 px per cm
    for (let c = 0; c <= 40; c += 5) { const x = bx - c * 9; line(ctx, x, 462, x, 470, '#6b4a2a', 2); U.text(ctx, String(c), x, 488, { size:12, color:'#4a3a2a', align:'center' }); }
    ctx.setLineDash([5, 5]); line(ctx, bx - 20 * 9, 300, bx - 20 * 9, 460, 'rgba(120,120,160,.6)', 2); ctx.setLineDash([]);
    ctx.fillStyle = '#555'; ctx.fillRect(lx - 4, 330, 8, 130); ctx.fillStyle = '#777'; ctx.beginPath(); ctx.moveTo(lx - 40, 300); ctx.lineTo(lx + 40, 300); ctx.lineTo(lx + 20, 340); ctx.lineTo(lx - 20, 340); ctx.closePath(); ctx.fill();
    circ(ctx, lx, 336, 12, '#fff4b0'); for (let k = 0; k < 5; k++) { const a = -0.5 + k * 0.25, L = 30 + 6 * Math.sin(t * 1.4 + k); line(ctx, lx + 14 * Math.cos(a), 344 + 14 * Math.sin(a), lx + (14 + L) * Math.cos(a), 344 + (14 + L) * Math.sin(a), 'rgba(255,220,90,.7)', 3); }
    ctx.fillStyle = 'rgba(150,200,240,.45)'; ctx.fillRect(bx - 50, 300, 100, 160); ctx.strokeStyle = '#7f9bb6'; ctx.lineWidth = 3; ctx.strokeRect(bx - 50, 290, 100, 170);
    ctx.strokeStyle = LEAF; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx, 455); ctx.quadraticCurveTo(bx + 10 * Math.sin(t * 0.6), 390, bx - 4, 330); ctx.stroke(); for (let k = 0; k < 7; k++) { const y = 445 - k * 17; ell(ctx, bx - 10 + (k % 2) * 20, y, 12, 4, (k % 2 ? -0.5 : 0.5), LEAF); }
    for (let k = 0; k < 3; k++) { const q = fr(t * (12 / 60) / 3 + k / 3); circ(ctx, bx - 2 + 4 * Math.sin(q * 9), 420 - q * 116, 4, 'rgba(255,255,255,.9)', '#7f9bb6', 1.2); }   // 3 bubbles, each on a 15 s loop: one every 5 s = 12 a minute
    gauge(ctx, v, 80, [0, 20, 40, 60, 80], T('bubbles per minute')); };

  /* R8: maize plants under a strong sun, swaying; heat shimmer above the field */
  const r8 = ctx => { const t = now();
    const g = ctx.createLinearGradient(0, 112, 0, 508); g.addColorStop(0, '#ffe7a6'); g.addColorStop(1, '#fff6dc'); ctx.fillStyle = g; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    circ(ctx, 420, 170, 34, '#ffcf3a'); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + t * 0.15; line(ctx, 420 + 42 * Math.cos(a), 170 + 42 * Math.sin(a), 420 + 56 * Math.cos(a), 170 + 56 * Math.sin(a), '#ffcf3a', 3); }
    ctx.fillStyle = '#c9a25a'; ctx.fillRect(30, 460, 470, 48);
    for (let p = 0; p < 4; p++) { const x = 90 + p * 110, sw = 0.05 * Math.sin(t * 0.8 + p); ctx.save(); ctx.translate(x, 460); ctx.rotate(sw); line(ctx, 0, 0, 0, -230, '#6aa84f', 7);
      for (let k = 0; k < 5; k++) { const y = -50 - k * 38, s = k % 2 ? 1 : -1; ctx.strokeStyle = '#4f9a4a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(s * 50, y - 30, s * 80, y + 10 + 5 * Math.sin(t + k)); ctx.stroke(); }
      ell(ctx, 8, -120, 9, 26, 0.2, '#e8c64a'); line(ctx, 0, -230, 0, -255, '#c9a25a', 3); ctx.restore(); }
    for (let k = 0; k < 4; k++) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = 60 + i * 20, y = 230 + k * 18 + 4 * Math.sin(i * 0.8 + t * 1.5 + k); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } };

  /* ================= H221 · Photosynthesis in Depth ================= */
  G('b-hs')('H221', 'b11photo', '🌿', 'Photosynthesis in Depth', 'Light reactions + Calvin cycle: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
    'Photosynthesis happens in <b>chloroplasts</b> and has two linked stages. Overall: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, so every glucose molecule needs six carbon dioxide molecules. The rate of photosynthesis can be measured by the oxygen a plant gives off, for example by counting bubbles from a water plant. Several factors can control that rate, and scientists study them on rate graphs. In the <b>light-dependent reactions</b>, on the thylakoid membranes, chlorophyll absorbs light, water is split (2H₂O → 4H⁺ + 4e⁻ + O₂), oxygen is released, and the energy is stored in <b>ATP</b> and <b>NADPH</b>. In the <b>Calvin cycle</b>, in the stroma, the enzyme RuBisCO fixes CO₂ one molecule per turn, and ATP and NADPH turn it into sugar: each turn uses 3 ATP and 2 NADPH. A <b>limiting factor</b> is whichever of light, carbon dioxide or temperature is in shortest supply; raising it raises the rate until something else becomes limiting. Light intensity from a lamp falls with the square of the distance. <b>C4 plants</b> such as maize and sugarcane first fix CO₂ in mesophyll cells and pump it into bundle-sheath cells, keeping CO₂ high around RuBisCO, so they waste little energy in hot, bright, dry conditions.',
    '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂      2H₂O → 4H⁺ + 4e⁻ + O₂      per Calvin turn: 1 CO₂, 3 ATP, 2 NADPH      light ∝ 1 ÷ distance²',
    'Use the equation as a ratio: multiply every number by the same factor. Each O₂ comes from two water molecules. Halving the distance to a lamp makes the light four times brighter.',
    'Put a sprig of pondweed in a glass of water by a sunny window and watch for tiny bubbles on the leaves. Move it into shade and compare how many bubbles appear in a minute.',
    [ chp('Where the light works', 'In a chloroplast, where do the <b>light-dependent reactions</b> take place?', ['In the stroma, the fluid around the stacks', 'On the thylakoid membranes in the stacks', 'In the outer double membrane only', 'In the cell nucleus, next to the DNA'], 2,
        'Chlorophyll and the other proteins of the light reactions sit in the thylakoid membranes, stacked into grana to hold as much as possible. There light splits water and the energy is stored in ATP and NADPH. The Calvin cycle runs in the stroma around them.', r1),
      pic('Carbon budget', 'Photosynthesis follows <b>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</b>. How many carbon dioxide molecules does a leaf need to make <b>2</b> glucose molecules?', 12, [0, 40, 1, 'CO₂ molecules needed'],
        'One glucose needs 6 CO₂, so 2 glucose need 2 × 6 = 12 CO₂. Each glucose has 6 carbon atoms, and every one of them came from the air.', r2),
      pic('Oxygen from water', 'Experiments with labelled oxygen show that all the O₂ released comes from <b>water</b>: 2H₂O → 4H⁺ + 4e⁻ + O₂. How many water molecules are split to release <b>12</b> O₂ molecules?', 24, [0, 40, 1, 'water molecules split'],
        'Each O₂ needs 2 H₂O, so 12 O₂ need 12 × 2 = 24 water molecules. The oxygen in the glucose comes from CO₂, not from water.', r3),
      chp('Fuel for the cycle', 'The <b>Calvin cycle</b> needs energy and electrons to turn carbon dioxide into sugar. Which two molecules from the light reactions supply them?', ['Oxygen and water', 'ATP and NADPH', 'Glucose and starch', 'Chlorophyll and light'], 2,
        'The light reactions store energy in ATP and high-energy electrons in NADPH. The Calvin cycle spends both to reduce fixed CO₂ to sugar, and the used ADP and NADP⁺ go back to be recharged.', r4),
      pic('ATP bill', 'Each turn of the Calvin cycle fixes <b>1 CO₂</b> and uses <b>3 ATP</b> and <b>2 NADPH</b>. How many ATP molecules does it take to make one glucose (<b>6</b> carbons)?', 18, [0, 40, 1, 'ATP for one glucose'],
        'One glucose needs 6 carbons, so 6 turns of the cycle, and 6 × 3 = 18 ATP (with 6 × 2 = 12 NADPH). This is why the light reactions must keep running.', r5),
      chp('On the flat part', 'At <b>0.04 % CO₂</b> and <b>25 °C</b>, the rate of photosynthesis rises with light and then <b>levels off</b>. On the flat part, which change would raise the rate?', ['Brighter light from a bigger lamp', 'More carbon dioxide in the air', 'Moving the plant into the shade', 'Watering the leaves from above'], 2,
        'On the flat part, light is no longer limiting: more light changes nothing. The plant is short of carbon dioxide, so raising the CO₂ (as greenhouses do) raises the rate until another factor, such as temperature, limits it.', r6),
      pic('Lamp closer', 'A pondweed <b>40 cm</b> from a lamp gives off <b>12</b> bubbles a minute. The lamp is moved to <b>20 cm</b>, making the light 4 times brighter. If light is the only limiting factor and the rate rises in proportion, how many bubbles a minute now?', 48, [0, 80, 1, 'bubbles per minute'],
        'Halving the distance gives (40 ÷ 20)² = 4 times the light, so the rate becomes 12 × 4 = 48 bubbles a minute. In a real test the rate would level off once CO₂ or temperature became limiting.', r7),
      chp('Hot and sunny', 'Maize and sugarcane are <b>C4 plants</b>. Why do they grow so well in hot, bright, dry places?', ['They have no stomata, so they lose no water', 'They make their sugar only at night', 'They pump CO₂ in to keep it high', 'They do not need any light reactions'], 3,
        'C4 plants first catch CO₂ in mesophyll cells and pump it into bundle-sheath cells, so RuBisCO always has plenty of CO₂, even when stomata partly close to save water. That stops wasteful photorespiration in heat and bright light.', r8) ]);
})();

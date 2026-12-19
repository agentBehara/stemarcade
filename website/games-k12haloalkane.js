/* ================= HIGH SCHOOL · Chemistry · Grade 12 · Haloalkanes: SN1 & SN2 (syllabus topic H215) =================
   A reaction-mechanism bench: a 2-chloropropane model, two boxes of bouncing molecules for the rate-law rounds (the
   student sees the starting and the changed amounts as particle counts), a chiral bromoalkane turning slowly among
   hydroxide ions, a tertiary bromide among water molecules, iodide ions drifting in acetone, a flask beside a turning
   clock for the half-life round, and the ozone layer with a CFC molecule rising into the ultraviolet.
   No picture acts out an answer: there is no back-side attack, no umbrella flip and no carbocation shown (those would
   give away the stereochemistry rounds), and the half-life round shows no decay curve.
   Eight rounds: classify a chloroalkane, SN2 rate change, SN1 rate change, stereochemistry of SN2, stereochemistry
   of SN1, fastest SN2 substrate, how much is left after three half-lives, and ozone destroyed by one CFC molecule.
   No home experiments with chemicals. Chemistry → Organic. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Chemistry · Grade 12 · Haloalkanes: SN1 & SN2';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', GLASS = '#9fb3c8', CC = '#3b3f4a', HC = '#e9ecf2', OC = '#d6453a', CL = '#5cb85c', BR = '#a0522d', IO = '#7b4fb0';
  const hash = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };   // fixed seeded numbers, never random per frame
  const mod = (x, m) => ((x % m) + m) % m;
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const data = (ctx, s, y = 142) => txt(ctx, s, 34, y, VIO, 19);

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

  /* ---- atoms and molecules ---- */
  const atom = (ctx, x, y, col, r) => { circ(ctx, x, y, r, col, 'rgba(40,45,60,.55)', 1.5); circ(ctx, x - r * 0.3, y - r * 0.3, r * 0.3, 'rgba(255,255,255,.45)'); };
  const bond = (ctx, x0, y0, x1, y1) => line(ctx, x0, y0, x1, y1, '#7a7f8c', 4);
  const wedge = (ctx, x0, y0, x1, y1) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * 6, ny = Math.cos(a) * 6; ctx.fillStyle = '#5a5f6c'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + nx, y1 + ny); ctx.lineTo(x1 - nx, y1 - ny); ctx.closePath(); ctx.fill(); };
  const dash = (ctx, x0, y0, x1, y1) => { for (let k = 1; k <= 6; k++) { const f = k / 7, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f, a = Math.atan2(y1 - y0, x1 - x0), w = 1.5 + 5 * f; line(ctx, x - Math.sin(a) * w, y + Math.cos(a) * w, x + Math.sin(a) * w, y - Math.cos(a) * w, '#5a5f6c', 2); } };
  const ion = (ctx, x, y, col, s) => { atom(ctx, x, y, col, 11); txt(ctx, s, x + 13, y - 8, SOFT, 13); };
  const water = (ctx, x, y, a) => { [[-11, 8], [11, 8]].forEach(([u, w]) => { const hx = x + u * Math.cos(a) - w * Math.sin(a), hy = y + u * Math.sin(a) + w * Math.cos(a); line(ctx, x, y, hx, hy, '#7a7f8c', 3); atom(ctx, hx, hy, HC, 5); }); atom(ctx, x, y, OC, 8); };
  // a box of bouncing particles: n1 of kind A (big, brown) and n2 of kind B (small, red); positions bounce off the walls
  const box = (ctx, x, y, w, h, n1, n2, colA, colB, seed) => { const t = now(); ctx.fillStyle = 'rgba(235,240,248,.9)'; U.rr(ctx, x, y, w, h, 12); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.stroke();
    const pos = (i, sp) => { const vx = 30 + 40 * hash(seed + i), vy = 30 + 40 * hash(seed + i + 50), px = mod(hash(seed + i + 100) * (w - 40) * 2 + vx * t * sp, 2 * (w - 40)), py = mod(hash(seed + i + 150) * (h - 40) * 2 + vy * t * sp, 2 * (h - 40));
      return [x + 20 + (px < w - 40 ? px : 2 * (w - 40) - px), y + 20 + (py < h - 40 ? py : 2 * (h - 40) - py)]; };
    for (let i = 0; i < n1; i++) { const [px, py] = pos(i, 0.6); atom(ctx, px, py, colA, 11); }
    for (let i = 0; i < n2; i++) { const [px, py] = pos(i + 40, 0.9); atom(ctx, px, py, colB, 7); } };

  // R1: 2-chloropropane as a ball-and-stick model, rocking gently
  const r1 = ctx => { const t = now(), a = 0.1 * Math.sin(t * 0.9); ctx.save(); ctx.translate(250, 330); ctx.rotate(a);
    const C = [[-90, 20], [0, -10], [90, 20]]; bond(ctx, C[0][0], C[0][1], C[1][0], C[1][1]); bond(ctx, C[1][0], C[1][1], C[2][0], C[2][1]); bond(ctx, C[1][0], C[1][1], 0, -90); bond(ctx, C[1][0], C[1][1], 12, 40);
    [[-130, -10, 0], [-110, 70, 0], [-80, 70, 0], [130, -10, 2], [110, 70, 2], [80, 70, 2]].forEach(([x, y, c], i) => { bond(ctx, C[c][0], C[c][1], x, y); atom(ctx, x + 1.5 * Math.sin(t * 3 + i), y, HC, 9); });
    atom(ctx, 12, 40, HC, 9); C.forEach(c => atom(ctx, c[0], c[1], CC, 15)); atom(ctx, 0, -90, CL, 18); ctx.restore(); };
  // R2: SN2 rate law: two boxes of bouncing molecules: before (4 RX, 4 OH⁻) and after (8 RX, 12 OH⁻)
  const r2 = (ctx, v) => { data(ctx, 'k[RX][OH⁻]      [RX] × 2      [OH⁻] × 3');
    box(ctx, 40, 200, 300, 270, 4, 4, BR, OC, 1); box(ctx, 380, 200, 380, 270, 8, 12, BR, OC, 7);
    txt(ctx, '→', 360, 340, SOFT, 26, 'center'); column(ctx, v, 0, 12, [0, 3, 6, 9, 12], '×'); };
  // R3: SN1 rate law: before (8 RX, 4 Nu⁻) and after (4 RX, 16 Nu⁻)
  const r3 = (ctx, v) => { data(ctx, 'k[RX]      2.0 × 10⁻⁴      [RX] ÷ 2      [Nu⁻] × 4');
    box(ctx, 40, 200, 300, 270, 8, 4, BR, IO, 3); box(ctx, 380, 200, 380, 270, 4, 16, BR, IO, 11);
    txt(ctx, '→', 360, 340, SOFT, 26, 'center'); column(ctx, v, 0, 4, [0, 1, 2, 3, 4], '× 10⁻⁴'); };
  // R4: (R)-2-bromobutane drawn with wedge and dash bonds, swaying gently, with hydroxide ions drifting around it
  const r4 = ctx => { const t = now(), cx = 250, cy = 320, sw = 6 * Math.sin(t * 0.8);
    bond(ctx, cx, cy, cx - 90, cy + 40); bond(ctx, cx, cy, cx + 90, cy + 40); wedge(ctx, cx, cy, cx + 20 + sw, cy - 80); dash(ctx, cx, cy, cx - 30 - sw, cy - 70);
    bond(ctx, cx + 90, cy + 40, cx + 160, cy); atom(ctx, cx - 90, cy + 40, CC, 14); atom(ctx, cx + 90, cy + 40, CC, 14); atom(ctx, cx + 160, cy, CC, 14); atom(ctx, cx - 30 - sw, cy - 70, HC, 10); atom(ctx, cx, cy, CC, 15); atom(ctx, cx + 20 + sw, cy - 80, BR, 18);
    for (let i = 0; i < 5; i++) { const a = hash(i) * TAU + t * 0.15, r = 150 + 40 * hash(i + 3); ion(ctx, cx + r * Math.cos(a), cy + 0.6 * r * Math.sin(a), OC, 'OH⁻'); } };
  // R5: a tertiary bromide (central carbon with three methyl groups) among slowly drifting water molecules
  const r5 = ctx => { const t = now(), cx = 250, cy = 320; [[-80, 50], [80, 50], [0, 90]].forEach(([dx, dy], i) => { bond(ctx, cx, cy, cx + dx, cy + dy); atom(ctx, cx + dx + 1.5 * Math.sin(t * 2.5 + i), cy + dy, CC, 14); });
    bond(ctx, cx, cy, cx, cy - 80); atom(ctx, cx, cy, CC, 15); atom(ctx, cx, cy - 80, BR, 18);
    for (let i = 0; i < 10; i++) { const a = hash(i + 20) * TAU + t * 0.12 * (i % 2 ? 1 : -1), r = 140 + 60 * hash(i + 30); water(ctx, cx + r * Math.cos(a), cy + 0.6 * r * Math.sin(a), t * 0.6 + i); } };
  // R6: a beaker of acetone with iodide ions drifting through it
  const r6 = ctx => { const t = now(); ctx.fillStyle = 'rgba(200,220,245,.5)'; ctx.fillRect(130, 260, 260, 210); ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(126, 200); ctx.lineTo(130, 206); ctx.lineTo(130, 470); ctx.lineTo(390, 470); ctx.lineTo(390, 206); ctx.lineTo(394, 200); ctx.stroke();
    for (let i = 0; i < 10; i++) { const x = 150 + mod(220 * hash(i) + 20 * t * (0.5 + hash(i + 4)), 220), y = 290 + 160 * hash(i + 8) + 10 * Math.sin(t + i); atom(ctx, x, y, IO, 9); } };
  // R7: a flask of a bromoalkane with molecules jiggling, beside a clock whose hand turns steadily
  const r7 = (ctx, v) => { const t = now(); data(ctx, 't½ = 30 min      90 min');
    ctx.fillStyle = 'rgba(200,220,245,.6)'; ctx.beginPath(); ctx.moveTo(180, 230); ctx.lineTo(180, 300); ctx.lineTo(110, 460); ctx.lineTo(310, 460); ctx.lineTo(240, 300); ctx.lineTo(240, 230); ctx.closePath(); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i < 10; i++) atom(ctx, 150 + 120 * hash(i) + 4 * Math.sin(t * 3 + i), 380 + 60 * hash(i + 5) + 4 * Math.cos(t * 2.6 + i), BR, 8);
    circ(ctx, 520, 340, 90, '#fff', NAVY, 4); for (let k = 0; k < 12; k++) { const q = k * TAU / 12; line(ctx, 520 + 78 * Math.cos(q), 340 + 78 * Math.sin(q), 520 + 88 * Math.cos(q), 340 + 88 * Math.sin(q), NAVY, k % 3 ? 2 : 4); }
    const a = -Math.PI / 2 + t * 0.6; line(ctx, 520, 340, 520 + 70 * Math.cos(a), 340 + 70 * Math.sin(a), VIO, 4); circ(ctx, 520, 340, 6, NAVY);
    column(ctx, v, 0, 100, [0, 25, 50, 75, 100], '%'); };
  // R8: the ozone layer as a band above the Earth; ultraviolet rays from the Sun; a CFC molecule rising slowly
  const r8 = (ctx, v) => { const t = now(); data(ctx, 'CCl₂F₂      Cl = 2      1 Cl → 100 000 O₃');
    ctx.fillStyle = '#7fb069'; ctx.beginPath(); ctx.arc(380, 900, 440, Math.PI * 1.1, Math.PI * 1.9); ctx.fill();
    ctx.strokeStyle = 'rgba(120,170,230,.45)'; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(380, 900, 610, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
    circ(ctx, 690, 220, 26, '#ffd25e', '#f0b429', 3);
    for (let k = 0; k < 4; k++) { const p = (t * 0.3 + k / 4) % 1, x0 = 670 - p * 260, y0 = 240 + p * 60; ctx.strokeStyle = 'rgba(150,90,210,' + (0.7 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s <= 10; s++) { const xx = x0 - s * 4, yy = y0 + s * 1 + 4 * Math.sin(s * 1.5); s ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    const p = (t * 0.1) % 1, mx = 300 + 30 * Math.sin(t * 0.7), my = 470 - p * 160; ctx.globalAlpha = Math.min(1, (1 - p) * 4, 1);
    bond(ctx, mx, my, mx - 22, my - 14); bond(ctx, mx, my, mx + 22, my - 14); bond(ctx, mx, my, mx - 18, my + 18); bond(ctx, mx, my, mx + 18, my + 18);
    atom(ctx, mx - 22, my - 14, CL, 10); atom(ctx, mx + 22, my - 14, CL, 10); atom(ctx, mx - 18, my + 18, '#b8e07a', 8); atom(ctx, mx + 18, my + 18, '#b8e07a', 8); atom(ctx, mx, my, CC, 10); ctx.globalAlpha = 1;
    column(ctx, v, 0, 500000, [0, 100000, 200000, 300000, 400000, 500000], ''); };

  /* ================= H215 · Haloalkanes: SN1 & SN2 ================= */
  G('c-org')('H215', 'k12haloalkane', '🧴', 'Halogen Swap', 'Haloalkanes: SN1 & SN2 Mechanisms, Rate Laws & Stereochemistry',
    'In a <b>haloalkane</b> a halogen atom (F, Cl, Br, I) is bonded to an sp³ carbon. The carbon–halogen bond is polar, so the carbon carries a small positive charge that a <b>nucleophile</b> (a species with a lone pair, such as OH⁻, CN⁻ or I⁻) can attack, pushing the halide out: this is <b>nucleophilic substitution</b>. A haloalkane is <b>primary (1°)</b>, <b>secondary (2°)</b> or <b>tertiary (3°)</b> by how many carbon atoms are joined to the carbon that holds the halogen. The rate law of a reaction shows how its rate depends on each concentration, and a first-order reaction has a constant half-life. <b>SN2</b> happens in one step: the nucleophile attacks from the side opposite the halogen while the halide leaves, so <b>rate = k[RX][Nu⁻]</b> and the configuration is turned inside out (<b>Walden inversion</b>). It is fastest for methyl and 1° halides, where crowding is least: CH₃X > 1° > 2° > 3°. <b>SN1</b> happens in two steps: the halide leaves first (slow) to give a flat <b>carbocation</b>, which the nucleophile can attack from either face, so <b>rate = k[RX]</b> only and a chiral starting material gives a nearly <b>racemic</b> mixture. It is fastest for 3° halides, whose carbocations are most stable: 3° > 2° > 1°. Leaving-group ability is I⁻ > Br⁻ > Cl⁻ > F⁻. <b>CFCs</b> such as CCl₂F₂ drift up to the stratosphere, where ultraviolet light frees chlorine atoms that destroy ozone in a chain reaction, which is why they are now banned.',
    'SN2: rate = k[RX][Nu⁻], one step, inversion, CH₃X > 1° > 2° > 3°      SN1: rate = k[RX], carbocation, racemisation, 3° > 2° > 1°      fraction left = (1/2)ⁿ after n half-lives',
    'For a rate law, multiply the rate by the factor each concentration changes by, raised to its order (an order of 0 means no effect). For stereochemistry ask: one step from the back, or a flat carbocation?',
    'Look up which refrigerants and spray propellants have replaced CFCs and find out why they are kinder to the ozone layer.',
    [ chp('What kind of halide?', 'In <b>2-chloropropane</b>, (CH₃)₂CHCl, the chlorine is on the middle carbon. How is this haloalkane classified?', ['A primary (1°) halide', 'A secondary (2°) halide', 'A tertiary (3°) halide', 'An aryl (benzene-ring) halide'], 2,
        'The carbon that holds the Cl is joined to two other carbons (the two CH₃ groups), so it is a secondary (2°) haloalkane.', r1),
      pic('SN2 rate', 'An SN2 reaction follows <b>rate = k[RX][OH⁻]</b>. The concentration of RX is <b>doubled</b> and the concentration of OH⁻ is <b>tripled</b>. By what factor does the rate change?', 6, [0, 12, 1, 'rate changes by (×)'],
        'Both are first order, so the rate is multiplied by 2 × 3 = 6.', r2),
      pic('SN1 rate', 'An SN1 reaction follows <b>rate = k[RX]</b>. Its rate is <b>2.0 × 10⁻⁴</b> mol L⁻¹ s⁻¹. Then [RX] is <b>halved</b> and the nucleophile concentration is made <b>4 times</b> larger. What is the new rate, in units of 10⁻⁴ mol L⁻¹ s⁻¹?', 1, [0, 4, 0.1, 'new rate (× 10⁻⁴ mol/L/s)'],
        'The nucleophile does not appear in the rate law, so only the halving counts: 2.0 × 10⁻⁴ ÷ 2 = 1.0 × 10⁻⁴ mol L⁻¹ s⁻¹.', r3),
      chp('SN2 and the mirror', 'Optically active <b>(R)-2-bromobutane</b> reacts with OH⁻ by a pure <b>SN2</b> mechanism. What is the product?', ['(R)-butan-2-ol only', '(S)-butan-2-ol only', 'A 50:50 racemic mixture', 'But-2-ene only'], 2,
        'In SN2 the OH⁻ attacks from the back as Br⁻ leaves, so the molecule is inverted like an umbrella in the wind. OH takes the place of Br in priority, so (R) becomes (S).', r4),
      chp('SN1 and the mirror', 'Optically active <b>(R)-3-bromo-3-methylhexane</b>, a tertiary bromide, is warmed in water and reacts by <b>SN1</b>. What is the product mostly?', ['The (R)-alcohol only', 'The (S)-alcohol only', 'A racemic mixture', 'No alcohol at all'], 3,
        'Br⁻ leaves first and the carbocation formed is flat. Water can attack either face equally, so the (R) and (S) alcohols form in nearly equal amounts: a racemic mixture.', r5),
      chp('Fastest SN2', 'Each bromide is mixed with sodium iodide in <b>acetone</b>, where the reaction goes by <b>SN2</b>. Which one reacts <b>fastest</b>?', ['2-Bromo-2-methylpropane', '2-Bromopropane', 'Bromoethane', 'Bromomethane'], 4,
        'SN2 needs the nucleophile to reach the back of the carbon. Bromomethane has only small H atoms around that carbon, so it is least crowded and fastest; the tertiary bromide is the slowest.', r6),
      pic('Three half-lives', 'A tertiary bromide is hydrolysed by SN1, which is <b>first order</b> with a half-life of <b>30 min</b>. What percentage of the bromide is left after <b>90 min</b>?', 12.5, [0, 100, 0.5, 'bromide left (%)'],
        '90 min is 90 ÷ 30 = 3 half-lives: 100 → 50 → 25 → 12.5 %, that is (1/2)³ = 1/8.', r7),
      pic('One CFC, many ozones', 'In the stratosphere, ultraviolet light frees both chlorine atoms from a <b>CCl₂F₂</b> molecule. Each Cl atom can destroy about <b>100 000</b> ozone molecules before it is trapped. About how many ozone molecules can one CCl₂F₂ molecule destroy?', 200000, [0, 500000, 10000, 'ozone molecules destroyed'],
        'One CCl₂F₂ gives 2 Cl atoms, so 2 × 100 000 = 200 000 ozone molecules.', r8) ]);
})();

/* ================= HIGH SCHOOL · Chemistry · Grade 10 · Soaps & Detergents (syllabus topic H213) =================
   A soap-maker's bench: a homologous series of alcohols as ball-and-stick chains, a wobbling ketone molecule, a test
   tube warming in a water bath, an acid and an alcohol joining while a water molecule leaves, a pot of oil being
   stirred and heated, soap molecules drifting round an oil drop, a basin of hard water with scum, and a washing drum.
   Motion is calm and the same for every slider value: atoms vibrate, molecules drift, bubbles rise, the drum turns.
   The micelle round does not show the molecules lining up, so the picture never acts out its answer.
   Eight rounds: molecular mass of the third alcohol, the family of propanone, what an acid and an alcohol make, the
   mass of ester, what fat is heated with to make soap, which part of soap holds the oil, soap lost as scum in hard
   water, and why detergents work in hard water. No home experiments with chemicals. Chemistry → Organic. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Chemistry · Grade 10 · Soaps & Detergents';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', GLASS = '#9fb3c8', WATER = 'rgba(110,175,230,.45)', CC = '#3b3f4a', HC = '#e9ecf2', OC = '#d6453a', NA = '#8a63d2';
  const hash = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };   // fixed seeded numbers, never random per frame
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

  /* ---- molecules and glassware ---- */
  const atom = (ctx, x, y, col, r) => { circ(ctx, x, y, r, col, 'rgba(40,45,60,.55)', 1.5); circ(ctx, x - r * 0.3, y - r * 0.3, r * 0.3, 'rgba(255,255,255,.45)'); };
  const bond = (ctx, x0, y0, x1, y1, dbl = false) => { if (!dbl) { line(ctx, x0, y0, x1, y1, '#7a7f8c', 4); return; } const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * 3.5, ny = Math.cos(a) * 3.5; line(ctx, x0 + nx, y0 + ny, x1 + nx, y1 + ny, '#7a7f8c', 3); line(ctx, x0 - nx, y0 - ny, x1 - nx, y1 - ny, '#7a7f8c', 3); };
  // a straight-chain alcohol CnH(2n+1)OH as a zig-zag of carbons with an OH at the right end, vibrating gently
  const alcohol = (ctx, x, y, n, ph = 0) => { const t = now(), P = []; for (let i = 0; i < n; i++) P.push([x + i * 34, y + (i % 2 ? -12 : 12) + 1.5 * Math.sin(t * 3 + i + ph)]);
    const o = [x + n * 34, y + (n % 2 ? -12 : 12)]; P.forEach((p, i) => { bond(ctx, p[0], p[1], (P[i + 1] || o)[0], (P[i + 1] || o)[1]); bond(ctx, p[0], p[1], p[0], p[1] + (i % 2 ? -22 : 22)); }); bond(ctx, o[0], o[1], o[0] + 18, o[1] - 10); bond(ctx, P[0][0], P[0][1], P[0][0] - 20, P[0][1] - 6);
    P.forEach((p, i) => { atom(ctx, p[0], p[1] + (i % 2 ? -22 : 22), HC, 6); }); atom(ctx, P[0][0] - 20, P[0][1] - 6, HC, 6); atom(ctx, o[0] + 18, o[1] - 10, HC, 6);
    P.forEach(p => atom(ctx, p[0], p[1], CC, 9)); atom(ctx, o[0], o[1], OC, 9); };
  const beaker = (ctx, x, yt, w, yb) => { ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 4, yt); ctx.lineTo(x, yt + 6); ctx.lineTo(x, yb); ctx.lineTo(x + w, yb); ctx.lineTo(x + w, yt + 6); ctx.lineTo(x + w + 4, yt); ctx.stroke(); };
  const liquid = (ctx, x, ys, w, yb, col = WATER) => { const t = now(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 2, yb - 2);
    for (let xx = x + 2; xx <= x + w - 2; xx += 5) ctx.lineTo(xx, ys + 1.5 * Math.sin(xx * 0.09 - t * 1.6)); ctx.lineTo(x + w - 2, yb - 2); ctx.closePath(); ctx.fill(); };
  const flame = (ctx, x, y) => { const t = now(); for (let k = 0; k < 3; k++) { const h = 24 + 6 * Math.sin(t * 3 + k * 2); ctx.fillStyle = k === 1 ? 'rgba(70,120,230,.85)' : 'rgba(110,160,240,.6)'; ctx.beginPath(); ctx.moveTo(x - 10 + k * 7, y); ctx.quadraticCurveTo(x - 6 + k * 7, y - h, x - 3 + k * 7, y); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#6d7486'; ctx.fillRect(x - 10, y, 22, 36); };
  const bubbles = (ctx, x0, x1, yTop, yBot, n = 8, s = 0.35) => { const t = now(); for (let i = 0; i < n; i++) { const p = (t * s + i / n) % 1; circ(ctx, x0 + (x1 - x0) * hash(i) + 4 * Math.sin(t * 2 + i), yBot - p * (yBot - yTop), 3 + 2 * hash(i + 5), null, 'rgba(255,255,255,' + (0.9 * (1 - p)).toFixed(2) + ')', 1.5); } };
  // a soap molecule: an ionic head (red) and a zig-zag tail of n segments, at (x, y) pointing at angle a
  const soap = (ctx, x, y, a, n = 6) => { const t = now(); ctx.strokeStyle = '#5b606e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 1; k <= n; k++) { const d = k * 9, w = (k % 2 ? 4 : -4) + Math.sin(t * 3 + k + x) * 1.2; ctx.lineTo(x + d * Math.cos(a) - w * Math.sin(a), y + d * Math.sin(a) + w * Math.cos(a)); } ctx.stroke(); circ(ctx, x, y, 7, OC); };

  // R1: the first four alcohols as chains, the CH2 unit added each time shown with a soft ring
  const r1 = (ctx, v) => { const t = now(); data(ctx, 'CH₃OH = 32 u      CH₂ = 14 u');
    for (let n = 1; n <= 4; n++) { const y = 206 + (n - 1) * 84; alcohol(ctx, 90, y, n, n); if (n > 1) { ctx.strokeStyle = 'rgba(123,92,255,' + (0.35 + 0.15 * Math.sin(t * 1.5 + n)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(90 + (n - 1) * 34, y + ((n - 1) % 2 ? -12 : 12), 22, 32, 0, 0, TAU); ctx.stroke(); } }
    column(ctx, v, 0, 120, [0, 30, 60, 90, 120], 'u'); };
  // R2: propanone, CH3-CO-CH3, as a ball-and-stick model that rocks gently
  const r2 = ctx => { const t = now(), a = 0.12 * Math.sin(t * 0.9); ctx.save(); ctx.translate(260, 330); ctx.rotate(a);
    const C = [[-80, 20], [0, -10], [80, 20]], O = [0, -80];
    bond(ctx, C[0][0], C[0][1], C[1][0], C[1][1]); bond(ctx, C[1][0], C[1][1], C[2][0], C[2][1]); bond(ctx, C[1][0], C[1][1], O[0], O[1], true);
    [[-120, 0], [-90, 62], [-60, 60], [120, 0], [90, 62], [60, 60]].forEach(([x, y], i) => { const c = i < 3 ? C[0] : C[2]; bond(ctx, c[0], c[1], x, y); atom(ctx, x + 1.5 * Math.sin(t * 3 + i), y, HC, 9); });
    C.forEach(c => atom(ctx, c[0], c[1], CC, 15)); atom(ctx, O[0], O[1], OC, 15); ctx.restore(); };
  // R3: a test tube warming in a water bath over a small flame; a faint smell drifts up
  const r3 = ctx => { const t = now(); flame(ctx, 260, 440); ctx.fillStyle = '#6d7486'; ctx.fillRect(170, 400, 180, 6);
    liquid(ctx, 180, 300, 160, 396); beaker(ctx, 180, 250, 160, 396); bubbles(ctx, 190, 330, 304, 392, 6, 0.4);
    ctx.save(); ctx.translate(262, 220); ctx.rotate(0.15); ctx.fillStyle = 'rgba(240,232,200,.9)'; ctx.fillRect(-14, 70, 28, 90); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(-14, 150); ctx.arc(0, 150, 14, Math.PI, 0, true); ctx.lineTo(14, -20); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 4; i++) { const p = (t * 0.22 + i / 4) % 1, x = 250 + 30 * Math.sin(p * 5 + i), y = 190 - p * 70; ctx.strokeStyle = 'rgba(214,120,170,' + (0.6 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 8 + 6 * p, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } };
  // R4: an acid and an alcohol come together and join; a water molecule drifts away (a fixed loop)
  const r4 = (ctx, v) => { const t = now(), p = (t * 0.2) % 1, j = Math.min(1, p * 2.5), w = Math.max(0, (p - 0.4) / 0.6); data(ctx, '30 g      23 g      9 g');
    const ax = 120 + 70 * j, bx = 420 - 70 * j, y = 320;
    // acid CH3-C(=O)-O  (the OH it gives to the water is drawn on the water molecule)
    bond(ctx, ax - 40, y, ax, y); bond(ctx, ax, y, ax, y - 40, true); bond(ctx, ax, y, ax + 36, y); atom(ctx, ax - 40, y, CC, 12); atom(ctx, ax, y - 40, OC, 11); atom(ctx, ax, y, CC, 12); atom(ctx, ax + 36, y, OC, 11);
    // alcohol C2H5 (its H goes to the water)
    bond(ctx, bx, y, bx + 36, y); atom(ctx, bx, y, CC, 12); atom(ctx, bx + 36, y, CC, 12);
    if (j >= 1) bond(ctx, ax + 36, y, bx, y);
    // water: O with two H, moving down and away after the join
    const wx = 270 + 120 * w, wy = 380 + 60 * w; ctx.globalAlpha = p < 0.4 ? 0.25 : 1 - 0.6 * w; atom(ctx, wx, wy, OC, 11); atom(ctx, wx - 16, wy + 10, HC, 7); atom(ctx, wx + 16, wy + 10, HC, 7); ctx.globalAlpha = 1;
    column(ctx, v, 0, 100, [0, 25, 50, 75, 100], 'g'); };
  // R5: a pot of oil over a flame, a paddle stirring, bubbles rising
  const r5 = ctx => { const t = now(); flame(ctx, 250, 450); ctx.fillStyle = '#5a5f6c'; ctx.fillRect(130, 412, 240, 8);
    ctx.fillStyle = '#9aa1b5'; ctx.beginPath(); ctx.moveTo(140, 260); ctx.lineTo(360, 260); ctx.lineTo(350, 410); ctx.lineTo(150, 410); ctx.closePath(); ctx.fill();
    liquid(ctx, 150, 300, 200, 406, 'rgba(240,205,110,.85)'); bubbles(ctx, 160, 340, 304, 400, 8, 0.3);
    const a = t * 1.2, x = 250 + 60 * Math.cos(a); line(ctx, x, 390, x + 60, 190, '#a07a4c', 8); };
  // R6: soap molecules drifting at random round an oil drop in water (they are not shown lining up)
  const r6 = ctx => { const t = now(); liquid(ctx, 60, 190, 420, 480, 'rgba(140,195,235,.35)');
    ctx.fillStyle = 'rgba(240,200,90,.85)'; ctx.beginPath(); ctx.ellipse(270, 340, 46 + 2 * Math.sin(t * 1.3), 40, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 12; i++) { const r = 90 + 60 * hash(i), a0 = hash(i + 4) * TAU + t * 0.12 * (hash(i + 8) > 0.5 ? 1 : -1), x = 270 + r * Math.cos(a0), y = 340 + 0.7 * r * Math.sin(a0); soap(ctx, x, y, hash(i + 12) * TAU + 0.4 * Math.sin(t * 0.8 + i)); }
    for (let i = 0; i < 6; i++) { const x = 90 + 360 * hash(i + 40), y = 220 + 240 * hash(i + 50); circ(ctx, x + 3 * Math.sin(t + i), y, 4, NA); } };
  // R7: a basin of hard water; a soap bar, a little grey scum floating, a few small bubbles
  const r7 = (ctx, v) => { const t = now(); data(ctx, '0.6 g / L      25 L');
    ctx.fillStyle = '#e8ebf2'; ctx.beginPath(); ctx.ellipse(270, 330, 220, 40, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(50, 330); ctx.quadraticCurveTo(70, 470, 270, 470); ctx.quadraticCurveTo(470, 470, 490, 330); ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = 'rgba(140,190,230,.6)'; ctx.beginPath(); ctx.ellipse(270, 336, 200, 32, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 14; i++) { const a = hash(i) * TAU + t * 0.1, r = 150 * Math.sqrt(hash(i + 3)); ctx.fillStyle = 'rgba(190,190,180,.85)'; ctx.beginPath(); ctx.ellipse(270 + r * Math.cos(a), 336 + 0.2 * r * Math.sin(a), 8, 3, a, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#f3d1e0'; U.rr(ctx, 330 + 6 * Math.sin(t * 1.2), 300, 60, 26, 10); ctx.fill(); bubbles(ctx, 320, 400, 260, 300, 5, 0.4);
    column(ctx, v, 0, 40, [0, 10, 20, 30, 40], 'g'); };
  // R8: a washing-machine drum turning slowly with clothes tumbling
  const r8 = ctx => { const t = now(); ctx.fillStyle = '#eef1f6'; U.rr(ctx, 110, 190, 320, 290, 20); ctx.fill(); ctx.strokeStyle = '#b8bfcc'; ctx.lineWidth = 3; ctx.stroke();
    circ(ctx, 270, 345, 110, '#dfe5ee', '#8a93a8', 8); ctx.save(); ctx.beginPath(); ctx.arc(270, 345, 100, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(140,190,230,.5)'; ctx.fillRect(160, 375 + 3 * Math.sin(t * 2), 220, 80);
    const a = t * 0.9; [['#e46a5a', 0], ['#3d7bd1', 2.1], ['#f0b429', 4.2]].forEach(([c, o]) => { const q = a + o; ctx.save(); ctx.translate(270 + 55 * Math.cos(q), 345 + 55 * Math.sin(q)); ctx.rotate(q * 1.5); ctx.fillStyle = c; U.rr(ctx, -26, -14, 52, 28, 8); ctx.fill(); ctx.restore(); });
    bubbles(ctx, 190, 350, 290, 440, 8, 0.4); ctx.restore(); circ(ctx, 380, 215, 8, '#8a93a8'); circ(ctx, 350, 215, 8, '#b8bfcc'); };

  /* ================= H213 · Soaps & Detergents ================= */
  G('c-org')('H213', 'k10soap', '🧼', 'Soap Works', 'Soaps & Detergents: Functional Groups, Esters, Saponification & Micelles',
    'Carbon forms millions of compounds because its atoms join into long chains and rings (<b>catenation</b>) and make four bonds each. A <b>homologous series</b> is a family with the same functional group in which each member has one more <b>–CH₂–</b> unit (14 u) than the one before, so their properties change step by step. In every reaction the total mass stays the same: the mass of the products equals the mass of the reactants. <b>Hard water</b> contains calcium and magnesium ions, which react with soap before it can lather. The <b>functional group</b> decides how a compound reacts: –OH (alcohol), –CHO (aldehyde), >C=O (ketone), –COOH (carboxylic acid). A carboxylic acid and an alcohol, warmed with a little concentrated sulfuric acid, form a sweet-smelling <b>ester</b> and water: this is <b>esterification</b>. Heating an ester such as a fat or oil with sodium hydroxide gives glycerol and the sodium salt of a long-chain acid, which is soap: this is <b>saponification</b>. A soap molecule has an <b>ionic head</b> that likes water and a long <b>hydrocarbon tail</b> that likes oil; in water many of them gather into a <b>micelle</b> with the tails inside, round the oily dirt, and the heads outside, so rinsing carries the dirt away. In hard water soap forms an insoluble <b>scum</b> and is wasted. <b>Detergents</b> are sulfonate or ammonium salts whose calcium salts dissolve, so they clean well in hard water too.',
    'next member = previous + CH₂ (14 u)      acid + alcohol → ester + water      ester (fat) + NaOH → soap + glycerol      micelle: tails in (oil), heads out (water)      mass of reactants = mass of products',
    'For a homologous series add 14 u for each extra CH₂. For mass in a reaction, everything that goes in must come out. For soap, ask which part of the molecule mixes with oil and which mixes with water.',
    'Next time dishes are washed, notice that oily plates come clean with washing-up liquid but not with water alone, and explain why using micelles.',
    [ pic('Next in the series', 'In a homologous series each member has one more <b>CH₂</b> unit (<b>14 u</b>) than the one before. Methanol, CH₃OH, has a molecular mass of <b>32 u</b>. What is the molecular mass of the <b>third</b> member, propanol?', 60, [0, 120, 2, 'molecular mass (u)'],
        'Propanol is two members after methanol, so it has 2 more CH₂ units: 32 + 2 × 14 = 60 u (C₃H₇OH).', r1),
      chp('Name the family', 'The molecule shown is <b>propanone</b>, CH₃COCH₃, with a carbon joined to an oxygen by a <b>double bond</b> in the middle of the chain. Which family does it belong to?', ['Alcohols (–OH)', 'Aldehydes (–CHO)', 'Ketones (>C=O)', 'Carboxylic acids (–COOH)'], 3,
        'A C=O group in the middle of a chain, with carbon on both sides, is a ketone. An aldehyde has its C=O at the end of the chain (–CHO).', r2),
      chp('A sweet smell', 'Ethanoic acid and ethanol are warmed in a water bath with a few drops of <b>concentrated sulfuric acid</b> (a lab-only step). A <b>sweet, fruity smell</b> appears. What has formed?', ['A soap', 'An ester', 'An alkane', 'A metal salt'], 2,
        'An acid and an alcohol join to form an ester and water. This is esterification; esters give many fruits and perfumes their smell.', r3),
      pic('Mass of the ester', '<b>30 g</b> of ethanoic acid reacts completely with <b>23 g</b> of ethanol. <b>9 g</b> of water is formed. What mass of ester (ethyl ethanoate) is formed?', 44, [0, 100, 1, 'ester formed (g)'],
        'Mass is conserved: 30 + 23 = 53 g goes in, so ester = 53 − 9 = 44 g.', r4),
      chp('Making soap', 'Soap is made by heating a fat or oil with a solution of which substance?', ['Ethanol', 'Sodium hydroxide', 'Dilute hydrochloric acid', 'Sugar solution'], 2,
        'Heating a fat (an ester) with sodium hydroxide gives soap and glycerol. This is saponification.', r5),
      chp('Holding the oil', 'In water, soap molecules gather round a drop of oil to form a <b>micelle</b>. Which part of each soap molecule points <b>into the oil</b>?', ['The ionic head', 'The hydrocarbon tail', 'The sodium ion', 'The water molecules'], 2,
        'The long hydrocarbon tail dissolves in oil, so the tails point in; the ionic heads stay outside in the water. Rinsing then carries the micelle and the oil away.', r6),
      pic('Lost as scum', 'In a town\'s hard water, <b>0.6 g</b> of soap is used up as scum in every litre before any lather forms. How many grams of soap are wasted when <b>25 L</b> of this water is used for washing?', 15, [0, 40, 0.5, 'soap lost as scum (g)'],
        'Soap wasted = 0.6 × 25 = 15 g, which turns into scum with the calcium and magnesium ions.', r7),
      chp('Detergents win', 'Why do <b>detergents</b> still clean well in hard water when soap does not?', ['They have no hydrocarbon tail at all', 'They remove all the calcium from water', 'They form no scum with calcium ions', 'They are made only from animal fats'], 3,
        'The calcium and magnesium salts of detergents dissolve in water, so no scum forms and the detergent keeps working. They still have a long tail to hold oil.', r8) ]);
})();

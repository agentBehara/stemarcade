/* ================= HIGH SCHOOL · Chemistry · p- and d-block elements (syllabus topic H53) =================
   The inert pair effect in groups 13 and 14, basicity of the group-15 hydrides, basicity of the oxoacids of
   phosphorus, the shape of XeF₄ from electron pairs, unpaired electrons and the spin-only moment of Mn²⁺, and the
   oxidation state of chromium in K₂Cr₂O₇. Six rounds (slider answer or four-way choice), placed in the Atomic Structure
   & Periodic Table section. Topic notes come from topics-hsblock.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 11–12 · Inorganic Chemistry';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, s = T(o); ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + s, 548, y + 44, { size:s.length > 30 ? 15 : s.length > 22 ? 18 : 21, color:on ? '#fff' : INK }); }); };
    return r; };

  // periodic table, periods 1–6 (lanthanoids folded into La), with the s-, d- and p-blocks shaded
  const PT = [ ['H', ...Array(16).fill(''), 'He'],
    ['Li', 'Be', ...Array(10).fill(''), 'B', 'C', 'N', 'O', 'F', 'Ne'],
    ['Na', 'Mg', ...Array(10).fill(''), 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
    'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' '),
    'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' '),
    'Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn'.split(' ') ];
  const BLK = c => c < 2 ? '#e9e5f5' : c < 12 ? '#d7e5ff' : '#ffe4cf';
  const ptable = (ctx, x0, y0, c, marks = [], legend = true) => {
    PT.forEach((row, p) => row.forEach((s, g) => { if (!s) return; const x = x0 + g * c, y = y0 + p * c, col = s === 'He' ? BLK(0) : BLK(g);
      ctx.fillStyle = col; ctx.fillRect(x, y, c - 2, c - 2); ctx.strokeStyle = '#b9b2d3'; ctx.lineWidth = 1; ctx.strokeRect(x, y, c - 2, c - 2);
      txt(ctx, s, x + (c - 2) / 2, y + c * 0.66, INK, Math.round(c * 0.42), 'center'); }));
    PT.forEach((row, p) => row.forEach((s, g) => { if (s && marks.includes(s)) { ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.strokeRect(x0 + g * c - 1, y0 + p * c - 1, c, c); } }));
    if (legend) [['s-block', 0], ['d-block', 4], ['p-block', 13]].forEach(([n, g]) => { const x = x0 + g * c, y = y0 + 6 * c + 10; ctx.fillStyle = BLK(g); ctx.fillRect(x, y, 16, 16); ctx.strokeStyle = '#b9b2d3'; ctx.strokeRect(x, y, 16, 16); txt(ctx, T(n), x + 22, y + 14, SOFT, 14); }); };

  // an arrow for one electron (up or down)
  const arrow = (ctx, x, y, up, col = INK) => { const d = up ? -1 : 1; line(ctx, x, y - d * 13, x, y + d * 13, col, 3); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y + d * 15); ctx.lineTo(x - 6, y + d * 5); ctx.lineTo(x + 6, y + d * 5); ctx.closePath(); ctx.fill(); };
  // a row of orbital boxes; e[i] = 0 empty, 1 one electron, 2 a pair
  const boxes = (ctx, x, y, e, label, w = 42) => { e.forEach((n, i) => { const bx = x + i * w; ctx.fillStyle = '#fff'; ctx.fillRect(bx, y, w, w); ctx.strokeStyle = '#5b4a8a'; ctx.lineWidth = 2; ctx.strokeRect(bx, y, w, w);
      const b = Math.sin(now() * 2.4 + i * 1.3) * 2.5, yc = y + w / 2;
      if (n === 1) arrow(ctx, bx + w / 2, yc + b, true); if (n === 2) { arrow(ctx, bx + w / 2 - 8, yc + b, true); arrow(ctx, bx + w / 2 + 8, yc - b, false); } });
    txt(ctx, label, x + e.length * w / 2, y - 8, SOFT, 15, 'center'); };
  // a shaded atom
  const atom = (ctx, x, y, R, col, s, size = 18) => { const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R); g.addColorStop(0, '#fff'); g.addColorStop(0.4, col); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(40,30,80,.5)'; ctx.lineWidth = 1.5; ctx.stroke(); if (s) txt(ctx, s, x, y + size * 0.36, INK, size, 'center'); };

  // R1: Tl and Pb in the table, and their 6s / 6p boxes
  const inert = ctx => { ptable(ctx, 40, 96, 24, ['Tl', 'Pb']);
    [['Tl', '[Xe] 4f¹⁴ 5d¹⁰', [1, 0, 0], 330], ['Pb', '[Xe] 4f¹⁴ 5d¹⁰', [1, 1, 0], 420]].forEach(([s, core, p, y]) => {
      txt(ctx, s, 50, y + 30, VIO, 26); txt(ctx, core, 100, y + 28, SOFT, 15); boxes(ctx, 250, y, [2], '6s'); boxes(ctx, 320, y, p, '6p'); }); };

  // R2: NH₃, PH₃ and AsH₃ drawn with their real covalent radii (70, 110, 121 pm); the H–E–H angle is left as "?"
  const hydrides = ctx => { ptable(ctx, 50, 96, 22, ['N', 'P', 'As'], false);
    [['N', 'NH₃', 70, '3.0', 100], ['P', 'PH₃', 110, '2.1', 255], ['As', 'AsH₃', 121, '2.0', 410]].forEach(([e, f, r, en, x]) => { const y = 350, R = r / 4;
      ctx.fillStyle = 'rgba(123,92,255,.18)'; ctx.beginPath(); ctx.ellipse(x, y - R - 16, 13, 20, 0, 0, 7); ctx.fill(); txt(ctx, '••', x, y - R - 10, VIO, 16, 'center');
      const Hs = [[x - 52, y + 46], [x + 52, y + 46], [x + 8, y + 66]].map(([a, b], k) => { const f = 1 + 0.07 * Math.sin(now() * 3.1 + k * 2.1); return [x + (a - x) * f, y + (b - y) * f]; }); Hs.forEach(([a, b]) => line(ctx, x, y, a, b, '#5b4a8a', 3)); atom(ctx, x, y, R, '#b8a6f0', e, 17); Hs.forEach(([a, b]) => atom(ctx, a, b, 10, '#e8e8f0', 'H', 12));
      ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R + 12, Math.atan2(46, 52), Math.atan2(46, -52)); ctx.stroke(); txt(ctx, '?', x - 18, y + R + 28, ORG, 16, 'center');
      txt(ctx, f, x, 450, INK, 20, 'center'); txt(ctx, 'r = ' + r + ' pm', x, 474, SOFT, 14, 'center'); txt(ctx, 'EN ' + en, x, 494, SOFT, 14, 'center'); });
    txt(ctx, T('lone pair'), 100, 262, VIO, 14, 'center'); };

  // R3: the structure of phosphorous acid; the slider puts that many H⁺ into the base
  const acid = (ctx, v) => { const P = [250, 310], col = '#f3c98b';
    const O = [[250, 200], [140, 310], [360, 310]]; line(ctx, P[0] - 6, P[1], O[0][0] - 6, O[0][1], '#5b4a8a', 3); line(ctx, P[0] + 6, P[1], O[0][0] + 6, O[0][1], '#5b4a8a', 3);
    line(ctx, P[0], P[1], 140, 310, '#5b4a8a', 3); line(ctx, P[0], P[1], 360, 310, '#5b4a8a', 3); line(ctx, 140, 310, 70, 310, '#5b4a8a', 3); line(ctx, 360, 310, 430, 310, '#5b4a8a', 3); line(ctx, P[0], P[1], 250, 410, '#5b4a8a', 3);
    atom(ctx, P[0], P[1], 32, col, 'P', 24); O.forEach(([x, y]) => atom(ctx, x, y, 24, '#f19a9a', 'O', 20));
    [[70, 310, -1, 0], [430, 310, 1, 0], [250, 410, 0, 1]].forEach(([x, y, dx, dy], k) => { const w = 5 * Math.sin(now() * 3 + k * 2.1); atom(ctx, x + dx * w, y + dy * w, 17, '#e8e8f0', 'H', 15); });
    txt(ctx, 'H₃PO₃', 250, 140, VIO, 26, 'center'); txt(ctx, T('phosphorous acid'), 250, 466, SOFT, 16, 'center');
    const n = Math.max(0, Math.round(v)); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, 540, 250, 380, 150, 16); ctx.stroke(); txt(ctx, T('H⁺ given to NaOH per molecule'), 730, 236, SOFT, 15, 'center');
    for (let i = 0; i < n; i++) atom(ctx, 600 + i * 86 + 5 * Math.sin(now() * 1.3 + i * 1.7), 325 + 9 * Math.sin(now() * 1.7 + i * 2.3), 26, '#cfe0ff', 'H⁺', 17);
    txt(ctx, 'NaOH : H₃PO₃ = ' + n + ' : 1', 730, 440, INK, 18, 'center'); };

  // R4: Xe with its 8 valence electrons, and 4 separate F atoms (no shape drawn)
  const xenon = ctx => { ptable(ctx, 50, 96, 22, ['Xe', 'F'], false);
    const x = 150, y = 340, ph = now() * 0.6; atom(ctx, x, y, 34, '#cfe0ff', 'Xe', 22);
    const rot = (cx, cy, dx, dy) => { const c = Math.cos(ph), s = Math.sin(ph); return [cx + dx * c - dy * s, cy + dx * s + dy * c]; };
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => [-1, 1].forEach(k => dot(ctx, ...rot(x, y, a * 50 + (b ? k * 9 : 0), b * 50 + (a ? k * 9 : 0)), VIO, 5)));
    txt(ctx, '+  4 ×', 275, 348, INK, 24, 'center'); const fx = 390; atom(ctx, fx, y, 24, '#bfe8c8', 'F', 20);
    [[0, -1], [1, 0], [0, 1]].forEach(([a, b]) => [-1, 1].forEach(k => dot(ctx, ...rot(fx, y, a * 38 + (b ? k * 8 : 0), b * 38 + (a ? k * 8 : 0)), GRN, 4))); dot(ctx, ...rot(fx, y, -38, 0), GRN, 4);
    txt(ctx, T('Xe: 8 valence electrons'), 150, 440, INK, 16, 'center'); txt(ctx, T('F: 7 valence electrons'), 390, 440, INK, 16, 'center'); };

  // R5: Mn in the table, the 3d and 4s boxes of Mn²⁺ filled with n single electrons, and the μ–n curve
  const mn = (ctx, v) => { ptable(ctx, 40, 90, 22, ['Mn']); const n = Math.max(0, Math.round(v));
    txt(ctx, 'Mn²⁺', 50, 336, VIO, 26); txt(ctx, '[Ar]', 135, 334, SOFT, 18);
    boxes(ctx, 190, 306, [0, 1, 2, 3, 4].map(i => i < n ? 1 : 0), '3d', 46); boxes(ctx, 440, 306, [0], '4s', 46);
    if (n > 5) txt(ctx, T('there are only 5 d orbitals'), 305, 380, SOFT, 15, 'center');
    const mu = Math.sqrt(n * (n + 2)); txt(ctx, 'μ = √(n(n + 2)) = ' + fmt(mu) + ' BM', 60, 440, INK, 20);
    const X = k => 560 + k * 42, Y = m => 470 - m * 24; line(ctx, X(0), Y(0), X(8.4), Y(0), SOFT, 2); line(ctx, X(0), Y(0), X(0), Y(10), SOFT, 2);
    for (let k = 0; k <= 8; k++) txt(ctx, String(k), X(k), Y(0) + 20, SOFT, 13, 'center'); [0, 5, 10].forEach(m => txt(ctx, String(m), X(0) - 8, Y(m) + 5, SOFT, 13, 'right'));
    txt(ctx, 'n', X(8.4) + 10, Y(0) + 5, SOFT, 15); txt(ctx, 'μ (BM)', X(0), Y(10) - 10, SOFT, 15, 'center');
    ctx.strokeStyle = '#b9b2d3'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 8; k += 0.1) { const a = X(k), b = Y(Math.sqrt(k * (k + 2))); k ? ctx.lineTo(a, b) : ctx.moveTo(a, b); } ctx.stroke();
    if (now() > 0) { const k = 4 + 4 * Math.sin(now() * 0.7); dot(ctx, X(k), Y(Math.sqrt(k * (k + 2))), '#d7d0ef', 5); }
    dot(ctx, X(n), Y(mu), ORG, 8); };

  // R6: Cr in the table and the charge bars of K₂Cr₂O₇ (2 K, 2 Cr, 7 O)
  const dichromate = (ctx, v) => { ptable(ctx, 40, 90, 22, ['K', 'Cr', 'O'], false); txt(ctx, 'K₂Cr₂O₇', 470, 140, VIO, 26);
    const c = 480, s = 20, X = q => c + q * s, seg = (a, b, y, col, lab) => { if (Math.abs(b - a) < 1e-9) return; const l = Math.min(X(a), X(b)), w = Math.abs(X(b) - X(a)); ctx.fillStyle = col; ctx.fillRect(l, y, w, 40);
      const sx = l + ((now() * 60) % (w + 60)) - 30; ctx.save(); ctx.beginPath(); ctx.rect(l, y, w, 40); ctx.clip(); const gr = ctx.createLinearGradient(sx - 30, 0, sx + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(sx - 30, y, 60, 40); ctx.restore();
      ctx.strokeStyle = '#5b4a8a'; ctx.lineWidth = 1.5; ctx.strokeRect(l, y, w, 40); if (w > 44) txt(ctx, lab, l + w / 2, y + 26, INK, 15, 'center'); };
    line(ctx, c, 290, c, 460, INK, 2); txt(ctx, '0', c, 480, SOFT, 14, 'center');
    seg(0, 2, 310, '#e9e5f5', '2 K'); const cr = 2 * v; if (cr >= 0) seg(2, 2 + cr, 310, '#f6c690', '2 Cr'); else seg(-14, -14 + cr, 390, '#f6c690', '2 Cr');
    seg(0, -14, 390, '#cfe8d8', '7 O'); txt(ctx, T('positive charge'), X(0) + 8, 300, SOFT, 14); txt(ctx, T('negative charge'), X(0) - 8, 380, SOFT, 14, 'right');
    txt(ctx, 'K: +1   O: −2   Cr: ' + (v > 0 ? '+' : '') + fmt(v), 60, 270, INK, 17); };

  /* ================= H53 · p- and d-block elements ================= */
  G('c-atom')('H53', 'hsblock', '🧭', 'Periodic Explorer: p- and d-Block', 'p- and d-Block Elements: Group Trends',
    'Down groups 13 and 14 the <b>inert pair effect</b> grows: the ns² pair is held tightly, so for the heavy elements the oxidation state 2 below the group value becomes the more stable one. In group 15 the size and electronegativity of the central atom decide how freely the <b>lone pair</b> of a hydride EH₃ can take H⁺. In the oxoacids of phosphorus only H in <b>P–OH</b> is acidic; H bonded to P is not. The shape of a molecule such as XeF₄ follows from its <b>bond pairs and lone pairs</b> (VSEPR). Transition metals fill the 3d orbitals; their ions are coloured and paramagnetic, with spin-only moment <b>μ = √(n(n + 2)) BM</b>, and they show many oxidation states up to +7 in KMnO₄.',
    'inert pair: the heavy p-block elements prefer (group oxidation state − 2)      basicity of an oxoacid = number of P–OH      electron pairs = bond pairs + lone pairs: 4 → sp³, 5 → sp³d, 6 → sp³d²      μ = √(n(n + 2)) BM      sum of oxidation states = charge',
    'Count only O–H hydrogens for basicity, count bond pairs plus lone pairs for shape, fill d orbitals singly first (Hund\'s rule), and make the oxidation states add up to the charge.',
    'Dissolve a few crystals of potassium permanganate and of copper sulfate in water. The purple and blue colours come from the d-block ions: Mn in +7 and Cu²⁺ with one unpaired electron.',
    [ chp('The inert pair', 'Thallium (group 13, valence <b>6s² 6p¹</b>) can show +1 or +3, and lead (group 14, valence <b>6s² 6p²</b>) can show +2 or +4. Which oxidation states are the <b>more stable</b> ones for Tl and for Pb?', ['Tl +3 · Pb +4', 'Tl +3 · Pb +2', 'Tl +1 · Pb +2', 'Tl +1 · Pb +4'], 3,
        'Down groups 13 and 14 the 6s² pair is poorly shielded by the 4f and 5d electrons and stays out of bonding (inert pair effect). So Tl⁺ (+1) and Pb²⁺ (+2) are more stable, and Tl³⁺ and Pb⁴⁺ are strong oxidising agents; +3 and +4 suit the lighter Al and C.', inert),
      chp('Lone pair on offer', 'The group 15 hydrides NH₃, PH₃ and AsH₃ are pyramidal, with one <b>lone pair</b> on the central atom. Which order of <b>basic strength</b> is correct?', ['NH₃ > PH₃ > AsH₃', 'AsH₃ > PH₃ > NH₃', 'PH₃ > NH₃ > AsH₃', 'NH₃ = PH₃ = AsH₃'], 1,
        'From N to P to As the atom grows (70, 110, 121 pm) and its electronegativity falls (3.0, 2.1, 2.0), so the lone pair is spread out and less ready to take H⁺: NH₃ > PH₃ > AsH₃. The H–E–H angle falls the same way, 107.8° → 93.6° → 91.8°.', hydrides),
      pic('How many acidic H?', 'In the oxoacids of phosphorus only H atoms on oxygen (<b>P–OH</b>) can be given away as H⁺; H bonded directly to P cannot. Look at the structure of <b>H₃PO₃</b> and set its <b>basicity</b>.', 2, [0, 4, 1, 'basicity'],
        'H₃PO₃ has 2 P–OH groups and 1 P–H bond, so it is dibasic: basicity 2, forming NaH₂PO₃ and Na₂HPO₃. H₃PO₂ (1 P–OH) is monobasic and H₃PO₄ (3 P–OH) is tribasic.', acid),
      chp('Shape of XeF₄', 'Xenon has <b>8</b> valence electrons and forms <b>4</b> Xe–F single bonds in XeF₄. Count the bond pairs and lone pairs on Xe. What are the <b>shape</b> and <b>hybridisation</b>?', ['tetrahedral · sp³', 'square planar · sp³d²', 'see-saw · sp³d', 'octahedral · sp³d²'], 2,
        '4 electrons go into the 4 Xe–F bonds and the other 4 make 2 lone pairs, so Xe has 4 + 2 = 6 electron pairs: sp³d², octahedral arrangement. The 2 lone pairs sit opposite each other, leaving the 4 F atoms in a square plane; octahedral counts the lone pairs as atoms.', xenon),
      pic('Unpaired electrons', 'Manganese (Z = 25) is <b>[Ar] 3d⁵ 4s²</b>. <b>Mn²⁺</b> forms when both 4s electrons are lost. Fill its 3d orbitals by Hund\'s rule and set <b>n</b>, the number of unpaired electrons.', 5, [0, 8, 1, 'unpaired electrons n'],
        'Mn²⁺ is [Ar] 3d⁵: the 5 electrons go one into each of the 5 d orbitals with parallel spins, so n = 5. Its spin-only moment is μ = √(5 × 7) = √35 ≈ 5.92 BM, the same as Fe³⁺, which is also 3d⁵.', mn),
      pic('Orange oxidiser', 'In potassium dichromate <b>K₂Cr₂O₇</b> each K is <b>+1</b>, each O is <b>−2</b>, and the compound is neutral. Set the <b>oxidation state</b> of chromium.', 6, [-2, 8, 1, 'oxidation state of Cr'],
        '2(+1) + 2x + 7(−2) = 0, so 2x = 14 − 2 = 12 and x = +6. Chromium (3d⁵ 4s¹) has used all 6 of its valence electrons; in KMnO₄ manganese reaches +7 the same way.', dichromate) ]);
})();

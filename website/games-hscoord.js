/* ================= HIGH SCHOOL · Chemistry · Coordination compounds (syllabus topic H34) =================
   Oxidation state of the central metal, coordination number with bidentate ligands, Werner's AgCl test,
   unpaired electrons and the spin-only magnetic moment, strong- and weak-field ligands (low and high spin),
   and cis–trans isomers of an octahedral complex.
   Six rounds (slider answer or four-way choice), placed in the Chemical Bonding section. Topic notes come from topics-hscoord.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 12 · Coordination Compounds';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // a four-way choice with a picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 400, 72, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i] + '    ' + T(o), 548, y + 46, { size:21, color:on ? '#fff' : INK }); }); };
    return r; };
  // a shaded sphere (metal ion or donor atom)
  const ball = (ctx, x, y, R, col, alpha = 1) => { ctx.save(); ctx.globalAlpha = alpha; const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R);
    g.addColorStop(0, '#fff'); g.addColorStop(0.35, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(40,30,80,.55)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); };
  // orbital-set name with a lowered small letter (there is no Unicode subscript g)
  const sub = (ctx, a, b, x, y) => { txt(ctx, a, x, y, VIO, 19); ctx.save(); ctx.font = '800 19px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(a).width; ctx.restore(); txt(ctx, b, x + w + 1, y + 6, VIO, 14); };
  const sgn = n => n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0';
  // the six octahedral positions: 0 top, 1 bottom, 2 left, 3 right, 4 back, 5 front (equatorial plane drawn as a parallelogram)
  const OCT = [[0, -1], [0, 1], [-0.95, 0.06], [0.95, -0.06], [0.38, -0.34], [-0.38, 0.34]];
  const octXY = (cx, cy, R) => OCT.map(([a, b]) => [cx + a * R, cy + b * R]);
  // octahedral complex: L = [[label, colour, alpha]] for the 6 positions, M = metal label
  const V3 = [[0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, 0, 1], [0, 0, -1]];
  const oct = (ctx, cx, cy, R, L, M, rM = 30, rot = 0) => { let p = octXY(cx, cy, R), depth = [0, 0, 0, 0, 1, -1];
    if (rot) { const c = Math.cos(rot), sn = Math.sin(rot); depth = []; p = V3.map(([X, Y, Z]) => { const x = X * c + Z * sn, z = -X * sn + Z * c; depth.push(z); return [cx + (0.95 * x + 0.38 * z) * R, cy + (Y - 0.06 * x - 0.34 * z) * R]; }); }
    p = p.map(([x, y], i) => { const f = 1 + 0.035 * Math.sin(now() * 3 + i * 1.9); return [cx + (x - cx) * f, cy + (y - cy) * f]; });
    if (rot) { ctx.setLineDash([5, 6]); ctx.strokeStyle = '#b9aedb'; ctx.lineWidth = 2; ctx.beginPath(); [2, 4, 3, 5, 2].forEach((i, j) => j ? ctx.lineTo(...p[i]) : ctx.moveTo(...p[i])); ctx.stroke(); ctx.setLineDash([]);
      p.forEach(([x, y]) => line(ctx, cx, cy, x, y, '#5b4a8a', 4));
      const order = [0, 1, 2, 3, 4, 5].sort((a, b) => depth[b] - depth[a]), dr = i => { const [x, y] = p[i], [lab, col, al] = L[i]; ball(ctx, x, y, 26 - 3 * Math.max(0, depth[i]), col, al == null ? 1 : al); txt(ctx, lab, x, y + 6, INK, 16, 'center'); };
      order.filter(i => depth[i] > 0.05).forEach(dr); ball(ctx, cx, cy, rM, '#c7a3ff'); txt(ctx, M, cx, cy + 7, INK, 19, 'center'); order.filter(i => depth[i] <= 0.05).forEach(dr); return; }
    ctx.setLineDash([5, 6]); ctx.strokeStyle = '#b9aedb'; ctx.lineWidth = 2; ctx.beginPath(); [2, 4, 3, 5, 2].forEach((i, j) => j ? ctx.lineTo(...p[i]) : ctx.moveTo(...p[i])); ctx.stroke(); ctx.setLineDash([]);
    p.forEach(([x, y]) => line(ctx, cx, cy, x, y, '#5b4a8a', 4));
    const draw = i => { const [x, y] = p[i], [lab, col, al] = L[i]; ball(ctx, x, y, i === 4 ? 23 : 26, col, al == null ? 1 : al); txt(ctx, lab, x, y + 6, INK, 16, 'center'); };
    draw(4); ball(ctx, cx, cy, rM, '#c7a3ff'); txt(ctx, M, cx, cy + 7, INK, 19, 'center'); [0, 2, 3, 5, 1].forEach(draw); };
  // orbital box with 0, 1 (up) or 2 (up + down) electrons
  const box = (ctx, x, y, n, w = 60, h = 50) => { ctx.fillStyle = '#fff'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#5b4a8a'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
    const arrow = (ax, up) => { const d = 2.5 * Math.sin(now() * 2.4 + ax * 0.05) * (up ? 1 : -1), t = (up ? y + 8 : y + h - 8) + d, b = (up ? y + h - 8 : y + 8) + d; line(ctx, ax, b, ax, t, up ? ORG : BLU, 3);
      ctx.fillStyle = up ? ORG : BLU; ctx.beginPath(); ctx.moveTo(ax, t); ctx.lineTo(ax - 6, t + (up ? 10 : -10)); ctx.lineTo(ax + 6, t + (up ? 10 : -10)); ctx.closePath(); ctx.fill(); };
    if (n === 1) arrow(x + w / 2, true); if (n === 2) { arrow(x + w / 2 - 10, true); arrow(x + w / 2 + 10, false); } };
  // octahedral splitting: eg row at yE, t2g row at yT; t = [3 t2g fillings], e = [2 eg fillings]
  const split = (ctx, x0, yE, yT, t, e, w = 60, jump = false) => { const gap = 12;
    e.forEach((n, i) => box(ctx, x0 + w / 2 + i * (w + gap) + gap / 2, yE, n, w)); t.forEach((n, i) => box(ctx, x0 + i * (w + gap), yT, n, w));
    const xr = x0 + 3 * w + 2 * gap + 22; sub(ctx, 'e', 'g', xr, yE + 32); sub(ctx, 't₂', 'g', xr, yT + 32);
    const xa = x0 - 22; line(ctx, xa, yT, xa, yE + 50, '#7b6aa8', 2); [[yE + 50, 1], [yT, -1]].forEach(([y, d]) => { ctx.fillStyle = '#7b6aa8'; ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xa - 6, y + d * 10); ctx.lineTo(xa + 6, y + d * 10); ctx.closePath(); ctx.fill(); });
    txt(ctx, 'Δₒ', xa - 10, (yT + yE + 50) / 2 + 6, '#7b6aa8', 18, 'right');
    if (jump && now() > 0) { const u = (1 - Math.cos(now() * Math.PI * 2 / 3)) / 2; dot(ctx, xa, yT - 6 - (yT - yE - 62) * u, ORG, 5); } };

  // R1: [Fe(CN)₆]³⁻ with three K⁺ ions; the slider sets x and the charge balance is checked live
  const ferri = (ctx, v) => { oct(ctx, 300, 260, 150, Array(6).fill(['CN⁻', '#9fd3c7']), 'Fe', 30, 1e-6 + now() * 0.5);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 90); ctx.lineTo(115, 90); ctx.lineTo(115, 430); ctx.lineTo(130, 430); ctx.moveTo(470, 90); ctx.lineTo(485, 90); ctx.lineTo(485, 430); ctx.lineTo(470, 430); ctx.stroke(); txt(ctx, '3−', 492, 100, INK, 20);
    [0, 1, 2].forEach(i => { const dx = 8 * Math.sin(now() * 1.2 + i * 2.1), dy = 5 * Math.sin(now() * 1.5 + i * 1.3); ball(ctx, 600 + dx, 250 + i * 62 + dy, 22, '#ffd27a'); txt(ctx, 'K⁺', 600 + dx, 256 + i * 62 + dy, INK, 16, 'center'); });
    const s = v - 6, ok = s === -3; txt(ctx, 'x + 6 × (−1) = ' + sgn(s), 300, 478, INK, 22, 'center');
    txt(ctx, T('must equal the ion charge, −3'), 300, 506, ORG, 17, 'center'); };

  // R2: trans-[Co(en)₂Cl₂]⁺; en joins two neighbouring positions; the slider lights that many donor atoms
  const ORDER = [0, 2, 1, 3, 4, 5];
  const enCo = (ctx, v) => { const cx = 320, cy = 260, R = 150, p = octXY(cx, cy, R), lit = Math.round(v);
    const L = [['N', BLU], ['N', BLU], ['N', BLU], ['N', BLU], ['Cl', '#7fc79a'], ['Cl', '#7fc79a']];
    ORDER.forEach((pos, j) => { if (j < lit) L[pos] = [L[pos][0], GRN]; });
    [[0, 2], [1, 3]].forEach(([a, b]) => { const [x1, y1] = p[a], [x2, y2] = p[b], mx = (x1 + x2) / 2 + (a ? 46 : -46), my = (y1 + y2) / 2 + (a ? 46 : -46);
      ctx.strokeStyle = ORG; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx + (a ? 30 : -30), my + (a ? 30 : -30), x2, y2); ctx.stroke(); txt(ctx, 'en', mx + (a ? 22 : -22), my + (a ? 30 : -18), ORG, 20, 'center'); });
    oct(ctx, cx, cy, R, L, 'Co');
    ORDER.forEach((pos, j) => { if (j < lit) { const [a, b] = OCT[pos], d = Math.hypot(a, b), x = cx + a * R + a / d * 40, y = cy + b * R + b / d * 40; txt(ctx, String(j + 1), x, y + 6, GRN, 18, 'center'); } });
    txt(ctx, T('donor atoms counted') + ': ' + lit, 690, 300, INK, 20, 'center');
    if (lit > 6) txt(ctx, T('only 6 atoms touch the cobalt!'), 690, 336, RED, 18, 'center'); };

  // R3: a test tube of the complex with excess AgNO₃; the white AgCl layer grows with the slider
  const tube = (ctx, v) => { const x = 200, w = 110, top = 110, bot = 430;
    ctx.fillStyle = '#e6f2ff'; ctx.fillRect(x, top + 60, w, bot - top - 60 - w / 2); ctx.beginPath(); ctx.arc(x + w / 2, bot - w / 2, w / 2, 0, Math.PI); ctx.fill();
    const hP = Math.min(4, v) * 42; if (hP > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x, bot - hP, w, hP); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(x, bot - hP, w, hP); ctx.beginPath(); ctx.arc(x + w / 2, bot - w / 2, w / 2, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#c9c9d6'; for (let i = 0; i < 70 * Math.min(4, v); i++) { const px = x + 6 + ((i * 37) % (w - 12)), py = bot - 6 - ((i * 53) % Math.max(8, hP - 8)); dot(ctx, px, py, '#c9c9d6', 2.4); } ctx.restore(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot - w / 2); ctx.arc(x + w / 2, bot - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w, top); ctx.stroke();
    for (let k = 1; k <= 3; k++) { const y = bot - k * 42; line(ctx, x + w, y, x + w + 14, y, SOFT, 2); txt(ctx, k + ' mol', x + w + 20, y + 6, SOFT, 15); }
    txt(ctx, 'CoCl₃·5NH₃  (1 mol)', 255, 80, VIO, 20, 'center');
    ctx.fillStyle = '#d8d8e4'; ctx.fillRect(420, 140, 30, 60); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(420, 140, 30, 60); line(ctx, 435, 200, 435, 230, '#9ab', 3);
    { const u = (now() / 2.2) % 1, fall = u > 0.6 ? (u - 0.6) / 0.4 : 0, r = u < 0.6 ? 3 + 3 * u / 0.6 : 6; ctx.save(); ctx.globalAlpha = 1 - fall; dot(ctx, 435, 236 + r - 6 + 4 + 70 * fall * fall, '#cfe3ff', r); ctx.restore(); }
    txt(ctx, T('excess AgNO₃'), 435, 128, INK, 16, 'center');
    txt(ctx, T('white AgCl'), 470, 432, SOFT, 17); line(ctx, 464, 426, x + w - 8, bot - 16, SOFT, 1.5);
    txt(ctx, 'Ag⁺ + Cl⁻ → AgCl↓', 360, 480, INK, 20, 'center'); };

  // R4: Cr³⁺ (3d³) in an octahedral field; the slider places that many unpaired electrons
  const cr3 = (ctx, v) => { const n = Math.round(v), t = [0, 1, 2].map(i => i < n ? 1 : 0), e = [0, 1].map(i => i + 3 < n ? 1 : 0);
    split(ctx, 140, 120, 280, t, e, 70, true); txt(ctx, 'Cr³⁺ : 3d³', 175, 400, VIO, 22, 'center');
    const mu = Math.sqrt(n * (n + 2)); txt(ctx, 'μ = √(n(n + 2)) = √' + (n * (n + 2)) + ' = ' + mu.toFixed(2) + ' BM', 360, 450, INK, 22, 'center');
    txt(ctx, T('measured') + ': 3.87 BM', 360, 486, ORG, 18, 'center');
    if (n > 3) txt(ctx, T('Cr³⁺ has only 3 d electrons!'), 520, 400, RED, 18, 'center'); };

  // R5: the two iron complexes, each with its Δₒ drawn to (rough) scale and the empty d boxes
  const twoFe = ctx => { split(ctx, 60, 120, 330, [0, 0, 0], [0, 0], 42, true); split(ctx, 300, 255, 330, [0, 0, 0], [0, 0], 42, true);
    txt(ctx, '[Fe(CN)₆]⁴⁻', 120, 430, INK, 20, 'center'); txt(ctx, 'Fe²⁺ : 3d⁶', 120, 460, VIO, 18, 'center');
    txt(ctx, '[FeF₆]³⁻', 360, 430, INK, 20, 'center'); txt(ctx, 'Fe³⁺ : 3d⁵', 360, 460, VIO, 18, 'center');
    txt(ctx, T('large Δₒ'), 120, 96, SOFT, 16, 'center'); txt(ctx, T('small Δₒ'), 360, 230, SOFT, 16, 'center'); };

  // R6: an octahedral [MA₄B₂] skeleton: the first B is on top, the other five places are numbered
  const isomer = ctx => { const L = [['B', ORG], ['6', '#cfd6ea'], ['2', '#cfd6ea'], ['3', '#cfd6ea'], ['4', '#cfd6ea', 0.85], ['5', '#cfd6ea']];
    oct(ctx, 250, 260, 160, L, 'M'); txt(ctx, '[MA₄B₂]  =  [Co(NH₃)₄Cl₂]⁺', 250, 462, INK, 20, 'center');
    txt(ctx, T('where can the second B go?'), 250, 500, VIO, 18, 'center'); };

  /* ================= H34 · Coordination compounds ================= */
  G('c-bond')('H34', 'hscoord', '🧪', 'Complex Builder', 'Coordination Compounds & Transition Metals',
    'In a <b>coordination compound</b> a central metal atom or ion is bonded to a fixed number of <b>ligands</b>, each giving a lone pair. The number of donor atoms bonded to the metal is the <b>coordination number</b>: a bidentate ligand such as en or oxalate counts twice. Werner showed that the ligands inside the square brackets (the coordination sphere) do not ionise, so only the chloride ions outside are precipitated by AgNO₃. In an octahedral field the five d orbitals split into a lower <b>t₂g</b> set and a higher <b>eg</b> set, separated by Δₒ. <b>Strong-field</b> ligands like CN⁻ make Δₒ large, so electrons pair up (low spin); <b>weak-field</b> ligands like F⁻ leave them unpaired (high spin). The spin-only magnetic moment is <b>μ = √(n(n+2)) BM</b>, and complexes such as [MA₂B₂] (square planar) and [MA₄B₂] (octahedral) show <b>cis–trans isomerism</b>.',
    'oxidation state: x + Σ(ligand charges) = charge of the complex      coordination number = number of donor atoms (en, C₂O₄²⁻ count 2)      only ions outside [ ] react with AgNO₃      μ = √(n(n + 2)) BM      CN⁻ > en > NH₃ > H₂O > F⁻ > Cl⁻ (field strength)      [MA₄B₂], [MA₂B₂] square planar: cis + trans',
    'Neutral ligands (NH₃, H₂O, en) carry 0 charge; CN⁻, Cl⁻ and F⁻ carry −1 and oxalate −2. Count donor atoms, not ligands, for the coordination number.',
    'Make an octahedron from six marshmallows and toothpicks around a central ball. Colour two marshmallows and find every different way to place them: you will only ever find cis or trans.',
    [ pic('Charge of the metal', 'Potassium ferricyanide is <b>K₃[Fe(CN)₆]</b>. Each CN⁻ ligand carries <b>−1</b>, and the three K⁺ ions show that the complex ion carries <b>−3</b>. Set the <b>oxidation state</b> x of iron.', 3, [0, 8, 1, 'oxidation state of Fe'],
        'x + 6 × (−1) = −3, so x = −3 + 6 = +3. The iron is Fe³⁺, which is why the compound is also called potassium hexacyanoferrate(III).', ferri),
      pic('Two-handed ligands', 'In <b>[Co(en)₂Cl₂]⁺</b>, each ethane-1,2-diamine (en, H₂N–CH₂–CH₂–NH₂) binds through <b>both</b> nitrogen atoms. Set the <b>coordination number</b> of cobalt.', 6, [0, 10, 1, 'coordination number'],
        'Each en gives 2 donor N atoms: 2 × 2 = 4, plus 2 Cl⁻ makes 6, an octahedron. Counting 4 ligands instead of 6 donor atoms is the usual mistake.', enCo),
      pic('Werner\'s silver test', 'Cobalt has coordination number <b>6</b> in <b>CoCl₃·5NH₃</b>. One mole of it is treated with <b>excess AgNO₃</b>. Only chloride ions outside the coordination sphere are precipitated. How many moles of <b>AgCl</b> form?', 2, [0, 4, 1, 'moles of AgCl'],
        'The 5 NH₃ and 1 Cl fill the 6 places, so the formula is [Co(NH₃)₅Cl]Cl₂. Only the 2 ionic Cl⁻ outside react, giving 2 mol AgCl. CoCl₃·6NH₃ gives 3 mol and CoCl₃·4NH₃ gives 1 mol.', tube),
      pic('Magnetic moment', 'The complex <b>[Cr(NH₃)₆]³⁺</b> has a measured magnetic moment of <b>3.87 BM</b>. Using the spin-only formula <b>μ = √(n(n + 2))</b>, set <b>n</b>, the number of unpaired electrons.', 3, [0, 5, 1, 'unpaired electrons'],
        'μ = √(3 × 5) = √15 ≈ 3.87 BM, so n = 3. Cr³⁺ is 3d³: its 3 electrons occupy the three t₂g orbitals singly with parallel spins (Hund\'s rule).', cr3),
      chp('Strong or weak field?', 'CN⁻ is a <b>strong-field</b> ligand and F⁻ a <b>weak-field</b> ligand. What are the spin states of <b>[Fe(CN)₆]⁴⁻</b> (Fe²⁺, 3d⁶) and <b>[FeF₆]³⁻</b> (Fe³⁺, 3d⁵), in that order?', ['low-spin · high-spin', 'high-spin · low-spin', 'both high-spin', 'both low-spin'], 1,
        'Large Δₒ with CN⁻ makes the 6 electrons pair in t₂g (t₂g⁶, 0 unpaired, diamagnetic). Small Δₒ with F⁻ lets the 5 electrons spread out as t₂g³eg² (5 unpaired, μ ≈ 5.92 BM).', twoFe),
      chp('Cis or trans?', 'In the octahedral complex <b>[Co(NH₃)₄Cl₂]⁺</b> (type [MA₄B₂]), how many <b>geometrical isomers</b> are there, and what are they called?', ['1 · no isomers', '2 · cis and trans', '2 · fac and mer', '3 · cis, trans, fac'], 2,
        'Put one Cl on top. The second Cl is either next to it (places 2 to 5, all the same after rotation: cis, 90°) or opposite it (place 6: trans, 180°), so there are 2 isomers. fac and mer belong to [MA₃B₃].', isomer) ]);
})();

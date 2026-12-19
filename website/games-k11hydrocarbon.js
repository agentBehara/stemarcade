/* ================= HIGH SCHOOL · Chemistry · Grade 11 · Hydrocarbons (syllabus topic H214) =================
   A hydrocarbon bench: carbon and hydrogen atoms drifting, a propene model rocking, a hexane chain wriggling, a
   butane flame drawing in O₂ and giving off CO₂ and H₂O, a gas burner with CO₂ rising, a tube of bromine water with
   gas bubbling through, methane and chlorine molecules in sunlight, and a benzene ring beside bromine water.
   Motion is calm and the same for every slider value: atoms vibrate, molecules drift, flames flicker, bubbles rise.
   No picture counts out an answer (the alkyne round shows the student's carbons, not the hydrogens joined to them),
   and the benzene round shows the alternating-bond drawing, not electrons running round the ring.
   Eight rounds: carbons in an alkyne with 8 H, naming C₃H₆, isomers of hexane, balancing butane combustion, CO₂
   from ethane, the type of reaction of ethene with bromine, the products of methane with chlorine in light, and why
   benzene resists addition. No home experiments with chemicals. Chemistry → Organic. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'High School Chemistry · Grade 11 · Hydrocarbons';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const NAVY = '#26324d', GLASS = '#9fb3c8', CC = '#3b3f4a', HC = '#e9ecf2', OC = '#d6453a', CL = '#5cb85c';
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

  /* ---- atoms, bonds, small molecules ---- */
  const atom = (ctx, x, y, col, r) => { circ(ctx, x, y, r, col, 'rgba(40,45,60,.55)', 1.5); circ(ctx, x - r * 0.3, y - r * 0.3, r * 0.3, 'rgba(255,255,255,.45)'); };
  const bond = (ctx, x0, y0, x1, y1, n = 1) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), off = n === 1 ? [0] : n === 2 ? [-3.5, 3.5] : [-5, 0, 5];
    off.forEach(o => line(ctx, x0 + nx * o, y0 + ny * o, x1 + nx * o, y1 + ny * o, '#7a7f8c', n === 1 ? 4 : 2.5)); };
  const o2 = (ctx, x, y, a = 0) => { const dx = 11 * Math.cos(a), dy = 11 * Math.sin(a); bond(ctx, x - dx, y - dy, x + dx, y + dy, 2); atom(ctx, x - dx, y - dy, OC, 9); atom(ctx, x + dx, y + dy, OC, 9); };
  const co2 = (ctx, x, y, a = 0) => { const dx = 20 * Math.cos(a), dy = 20 * Math.sin(a); bond(ctx, x - dx, y - dy, x + dx, y + dy, 2); atom(ctx, x - dx, y - dy, OC, 8); atom(ctx, x + dx, y + dy, OC, 8); atom(ctx, x, y, CC, 9); };
  const h2o = (ctx, x, y, a = 0) => { const p = [[-12, 9], [12, 9]].map(([u, w]) => [x + u * Math.cos(a) - w * Math.sin(a), y + u * Math.sin(a) + w * Math.cos(a)]); p.forEach(q => { bond(ctx, x, y, q[0], q[1]); atom(ctx, q[0], q[1], HC, 6); }); atom(ctx, x, y, OC, 9); };
  const cl2 = (ctx, x, y, a = 0) => { const dx = 12 * Math.cos(a), dy = 12 * Math.sin(a); bond(ctx, x - dx, y - dy, x + dx, y + dy); atom(ctx, x - dx, y - dy, CL, 10); atom(ctx, x + dx, y + dy, CL, 10); };
  const ch4 = (ctx, x, y, a = 0) => { for (let k = 0; k < 4; k++) { const q = a + k * TAU / 4; bond(ctx, x, y, x + 20 * Math.cos(q), y + 20 * Math.sin(q)); atom(ctx, x + 20 * Math.cos(q), y + 20 * Math.sin(q), HC, 6); } atom(ctx, x, y, CC, 10); };
  const flame = (ctx, x, y, s = 1) => { const t = now(); for (let k = 0; k < 3; k++) { const h = (34 + 8 * Math.sin(t * 3 + k * 2)) * s; ctx.fillStyle = k === 1 ? 'rgba(70,120,230,.85)' : 'rgba(110,160,240,.6)'; ctx.beginPath(); ctx.moveTo(x - 14 * s + k * 9 * s, y); ctx.quadraticCurveTo(x - 9 * s + k * 9 * s, y - h, x - 4 * s + k * 9 * s, y); ctx.closePath(); ctx.fill(); } };
  const tube = (ctx, x, yt, L, col, w = 50) => { const t = now(), yb = yt + L; ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, yt); ctx.lineTo(x - w / 2, yb - w / 2); ctx.arc(x, yb - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, yt); ctx.closePath(); ctx.clip();
    ctx.fillStyle = col; ctx.fillRect(x - w / 2, yt + L * 0.3 + 2 * Math.sin(t * 1.4), w, L); ctx.restore();
    ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2, yt); ctx.lineTo(x - w / 2, yb - w / 2); ctx.arc(x, yb - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w / 2, yt); ctx.stroke(); };

  // R1: eight hydrogen atoms drift; the student's number of carbon atoms stand in a row (no bonds are drawn, nothing is matched up)
  const r1 = (ctx, v) => { const t = now(); data(ctx, 'CₙH₂ₙ₋₂      H = 8');
    for (let i = 0; i < 8; i++) atom(ctx, 90 + (i % 4) * 110 + 14 * Math.sin(t * 0.9 + i), 220 + Math.floor(i / 4) * 60 + 10 * Math.cos(t * 0.7 + i * 1.3), HC, 11);
    const n = Math.max(0, Math.round(v)); for (let i = 0; i < n; i++) atom(ctx, 70 + i * 52, 400 + 4 * Math.sin(t * 2 + i), CC, 17);
    line(ctx, 40, 360, 680, 360, '#d4cfe6', 2); column(ctx, v, 0, 12, [0, 3, 6, 9, 12], 'C'); };
  // R2: a propene model (CH2=CH–CH3) rocking gently
  const r2 = ctx => { const t = now(), a = 0.1 * Math.sin(t * 0.9); ctx.save(); ctx.translate(260, 330); ctx.rotate(a);
    const C = [[-90, 10], [0, -20], [90, 10]]; bond(ctx, C[0][0], C[0][1], C[1][0], C[1][1], 2); bond(ctx, C[1][0], C[1][1], C[2][0], C[2][1]);
    [[-130, -20, 0], [-120, 60, 0], [0, -70, 1], [130, -20, 2], [120, 60, 2], [95, 70, 2]].forEach(([x, y, c], i) => { bond(ctx, C[c][0], C[c][1], x, y); atom(ctx, x + 1.5 * Math.sin(t * 3 + i), y, HC, 9); });
    C.forEach(c => atom(ctx, c[0], c[1], CC, 15)); ctx.restore(); };
  // R3: a straight hexane chain wriggling (only one shape is shown)
  const r3 = (ctx, v) => { const t = now(); data(ctx, 'C₆H₁₄');
    const P = []; for (let i = 0; i < 6; i++) P.push([110 + i * 80, 320 + (i % 2 ? -26 : 26) + 6 * Math.sin(t * 1.6 + i * 0.9)]);
    P.forEach((p, i) => { if (i) bond(ctx, P[i - 1][0], P[i - 1][1], p[0], p[1]); const up = i % 2 ? -1 : 1; [[-14, 30], [14, 30]].forEach(([dx, dy]) => { bond(ctx, p[0], p[1], p[0] + dx, p[1] + up * dy); atom(ctx, p[0] + dx, p[1] + up * dy, HC, 7); }); });
    bond(ctx, P[0][0], P[0][1], P[0][0] - 32, P[0][1] - 10); atom(ctx, P[0][0] - 32, P[0][1] - 10, HC, 7); bond(ctx, P[5][0], P[5][1], P[5][0] + 32, P[5][1] + 10); atom(ctx, P[5][0] + 32, P[5][1] + 10, HC, 7);
    P.forEach(p => atom(ctx, p[0], p[1], CC, 15)); column(ctx, v, 0, 8, [0, 2, 4, 6, 8], ''); };
  // R4: a butane flame: O2 molecules drift in from the sides, CO2 and H2O drift up and away
  const r4 = (ctx, v) => { const t = now(); data(ctx, '2 C₄H₁₀ + ? O₂ → 8 CO₂ + 10 H₂O');
    ctx.fillStyle = '#6d7486'; U.rr(ctx, 230, 420, 60, 60, 8); ctx.fill(); flame(ctx, 262, 420, 1.6);
    for (let i = 0; i < 6; i++) { const p = (t * 0.25 + i / 6) % 1, s = i % 2 ? 1 : -1, x = 262 + s * (200 - 170 * p), y = 400 - 40 * hash(i) + 10 * Math.sin(t + i); ctx.globalAlpha = Math.min(1, (1 - p) * 4); o2(ctx, x, y, t + i); ctx.globalAlpha = 1; }
    for (let i = 0; i < 6; i++) { const p = (t * 0.22 + i / 6) % 1, x = 262 + (hash(i + 9) - 0.5) * 160 * p, y = 350 - p * 160; ctx.globalAlpha = Math.min(1, p * 5, (1 - p) * 3); i % 2 ? co2(ctx, x, y, t * 0.6 + i) : h2o(ctx, x, y, t * 0.6 + i); ctx.globalAlpha = 1; }
    column(ctx, v, 0, 20, [0, 5, 10, 15, 20], 'O₂'); };
  // R5: a gas burner burning ethane; CO2 molecules rise from the flame
  const r5 = (ctx, v) => { const t = now(); data(ctx, '3 mol C₂H₆      CO₂ = 44 g/mol');
    ctx.fillStyle = '#4a4f5f'; ctx.fillRect(120, 440, 300, 14); for (let k = 0; k < 9; k++) flame(ctx, 160 + k * 28, 438, 0.9);
    for (let i = 0; i < 8; i++) { const p = (t * 0.2 + i / 8) % 1, x = 140 + 260 * hash(i) + 10 * Math.sin(t + i), y = 400 - p * 200; ctx.globalAlpha = Math.min(1, p * 5, (1 - p) * 3); co2(ctx, x, y, t * 0.5 + i); ctx.globalAlpha = 1; }
    column(ctx, v, 0, 400, [0, 100, 200, 300, 400], 'g'); };
  // R6: a tube of orange bromine water with a gas bubbling through it from a delivery tube
  const r6 = ctx => { const t = now(); tube(ctx, 260, 200, 260, 'rgba(214,130,50,.65)', 70);
    line(ctx, 120, 170, 250, 170, GLASS, 8); line(ctx, 250, 170, 250, 420, GLASS, 8);
    for (let i = 0; i < 8; i++) { const p = (t * 0.45 + i / 8) % 1; circ(ctx, 250 + 10 * Math.sin(p * 9 + i), 420 - p * 140, 5, null, 'rgba(255,255,255,.9)', 2); }
    for (let i = 0; i < 3; i++) { const p = (t * 0.3 + i / 3) % 1, x = 60 + p * 180; ctx.globalAlpha = 0.85; atom(ctx, x, 150 + 6 * Math.sin(t + i), CC, 8); atom(ctx, x + 18, 150 + 6 * Math.sin(t + i), CC, 8); ctx.globalAlpha = 1; } };
  // R7: methane and chlorine molecules drifting under sunlight
  const r7 = ctx => { const t = now(); circ(ctx, 440, 200, 30, '#ffd25e', '#f0b429', 3);
    for (let k = 0; k < 8; k++) { const q = t * 0.3 + k * TAU / 8; line(ctx, 440 + 40 * Math.cos(q), 200 + 40 * Math.sin(q), 440 + 54 * Math.cos(q), 200 + 54 * Math.sin(q), '#f0b429', 4); }
    for (let k = 0; k < 3; k++) { const p = (t * 0.25 + k / 3) % 1; ctx.strokeStyle = 'rgba(240,180,41,' + (0.7 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; const x = 410 - p * 220, y = 230 + p * 140; line(ctx, x, y, x - 26, y + 16, ctx.strokeStyle, 3); }
    for (let i = 0; i < 4; i++) ch4(ctx, 90 + 90 * i + 14 * Math.sin(t * 0.8 + i), 300 + 90 * hash(i) + 10 * Math.cos(t * 0.6 + i), t * 0.5 + i);
    for (let i = 0; i < 4; i++) cl2(ctx, 110 + 90 * i + 14 * Math.cos(t * 0.7 + i), 420 + 30 * hash(i + 6) + 8 * Math.sin(t * 0.9 + i), t * 0.4 + i); };
  // R8: benzene drawn with alternating single and double bonds, vibrating gently, beside a tube of bromine water
  const r8 = ctx => { const t = now(), cx = 200, cy = 320, R = 80, P = [];
    for (let k = 0; k < 6; k++) { const q = -Math.PI / 2 + k * TAU / 6, r = R + 2 * Math.sin(t * 2.5 + k); P.push([cx + r * Math.cos(q), cy + r * Math.sin(q), q]); }
    P.forEach((p, k) => { const q = P[(k + 1) % 6]; bond(ctx, p[0], p[1], q[0], q[1], k % 2 ? 1 : 2); });
    P.forEach(p => { const hx = p[0] + 40 * Math.cos(p[2]), hy = p[1] + 40 * Math.sin(p[2]); bond(ctx, p[0], p[1], hx, hy); atom(ctx, hx, hy, HC, 9); });
    P.forEach(p => atom(ctx, p[0], p[1], CC, 14)); tube(ctx, 420, 220, 240, 'rgba(214,130,50,.65)', 56); };

  /* ================= H214 · Hydrocarbons ================= */
  G('c-org')('H214', 'k11hydrocarbon', '⛽', 'Hydrocarbon Garage', 'Hydrocarbons: Alkanes, Alkenes, Alkynes, Combustion & Benzene',
    '<b>Hydrocarbons</b> contain only carbon and hydrogen. Each carbon makes four bonds, so the number of hydrogens follows from the number of carbons and the kind of bonds. Molecules with the same formula but different structures are <b>isomers</b>; the number of isomers grows quickly as the chain gets longer. In any balanced equation the number of each kind of atom is the same on both sides. <b>Alkanes</b> have only single bonds, CₙH₂ₙ₊₂ (methane, ethane, propane, butane); <b>alkenes</b> have one C=C, CₙH₂ₙ (ethene, propene); <b>alkynes</b> have one C≡C, CₙH₂ₙ₋₂ (ethyne, propyne). Names show the number of carbons (meth-1, eth-2, prop-3, but-4, pent-5, hex-6) and the ending shows the bond (-ane, -ene, -yne). Complete <b>combustion</b> gives carbon dioxide and water: each carbon becomes one CO₂ and every two hydrogens become one H₂O. Alkanes react by <b>substitution</b>: with chlorine in light an H is swapped for a Cl. Alkenes and alkynes react by <b>addition</b> across the multiple bond, which is why they quickly decolourise bromine water. <b>Benzene</b>, C₆H₆, is a flat ring whose six π electrons are spread evenly round the ring (delocalised); this makes it extra stable, so it prefers substitution to addition.',
    'alkane CₙH₂ₙ₊₂      alkene CₙH₂ₙ      alkyne CₙH₂ₙ₋₂      CₓHᵧ + (x + y/4) O₂ → x CO₂ + (y/2) H₂O      alkane: substitution      alkene/alkyne: addition',
    'Count atoms: each C gives one CO₂, every two H give one H₂O, then count the oxygen atoms needed. For isomers, draw the longest chain first, then move one or two carbons to branches.',
    'Look at the labels on a gas cylinder or a lighter and find which hydrocarbon it holds, then write its formula and the balanced equation for its complete combustion.',
    [ pic('Count the carbons', 'An <b>alkyne</b> follows the formula <b>CₙH₂ₙ₋₂</b>. One alkyne molecule has <b>8</b> hydrogen atoms. How many carbon atoms does it have?', 5, [0, 12, 1, 'carbon atoms'],
        '2n − 2 = 8, so 2n = 10 and n = 5. The molecule is C₅H₈ (pentyne).', r1),
      chp('Name it', 'A hydrocarbon has the formula <b>C₃H₆</b> and one <b>C=C double bond</b>. What is its name?', ['Propane', 'Propyne', 'Propene', 'Butene'], 3,
        'Three carbons give the stem prop-, and a C=C double bond gives the ending -ene: propene, CH₂=CH–CH₃. Propane is C₃H₈ and propyne C₃H₄.', r2),
      pic('Hexane shapes', 'Hexane, <b>C₆H₁₄</b>, can be built as a straight chain or with branches. How many different <b>structural isomers</b> does it have?', 5, [0, 8, 1, 'isomers of hexane'],
        'Straight hexane; 2-methylpentane; 3-methylpentane; 2,2-dimethylbutane; 2,3-dimethylbutane. That is 5 isomers.', r3),
      pic('Balance the burn', 'Complete the equation for burning butane: <b>2 C₄H₁₀ + ? O₂ → 8 CO₂ + 10 H₂O</b>. What number goes in front of O₂?', 13, [0, 20, 1, 'O₂ needed (mol)'],
        'Oxygen atoms on the right: 8 × 2 + 10 × 1 = 26. Each O₂ has 2, so 26 ÷ 2 = 13 O₂.', r4),
      pic('CO₂ from ethane', '<b>3 mol</b> of ethane, C₂H₆, burn completely: <b>2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O</b>. One mole of CO₂ has a mass of <b>44 g</b>. What mass of CO₂ is formed?', 264, [0, 400, 4, 'CO₂ formed (g)'],
        'Each C₂H₆ gives 2 CO₂, so 3 mol gives 3 × 2 = 6 mol CO₂, and 6 × 44 = 264 g.', r5),
      chp('Bromine water test', 'Ethene gas is bubbled through orange <b>bromine water</b> in the lab, and the orange colour quickly disappears as <b>1,2-dibromoethane</b> forms. What type of reaction is this?', ['Substitution', 'Combustion', 'Addition', 'Elimination'], 3,
        'Br₂ adds across the C=C double bond, so both bromine atoms join the molecule and nothing is given off. That is addition, the typical reaction of alkenes.', r6),
      chp('Methane in sunlight', 'Methane and chlorine are mixed in <b>sunlight</b> in a lab. In the first step <b>one hydrogen atom</b> of methane is replaced. What are the products of this step?', ['CH₄Cl₂ alone', 'CH₂Cl₂ and H₂', 'CH₃Cl and HCl', 'Carbon, HCl and H₂'], 3,
        'This is substitution: one Cl takes the place of one H, giving chloromethane, CH₃Cl, and the H that left joins the other Cl as HCl.', r7),
      chp('A stubborn ring', 'Benzene, <b>C₆H₆</b>, is often drawn with <b>three C=C double bonds</b>, yet it does <b>not</b> quickly decolourise bromine water as alkenes do. Why?', ['It is really a saturated alkane with a ring', 'Its π electrons spread round the whole ring', 'Its hydrogen atoms block the bromine from it', 'Bromine water cannot dissolve any benzene'], 2,
        'The six π electrons are delocalised round the ring, which makes benzene extra stable. Addition would break this ring of electrons, so benzene prefers substitution.', r8) ]);
})();

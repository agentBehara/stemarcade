/* ================= HIGH SCHOOL · Chemistry: polymers and biomolecules (syllabus topic H52) =================
   Six rounds at the chain-building bench: matching polymers with their monomers, addition versus condensation,
   the number-average molecular mass of a small sample of chains, reducing and non-reducing sugars,
   base pairing in DNA (Chargaff's rule) and vitamins with their deficiency diseases.
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, line } = H;
  const CH = 'High School Chemistry · Polymers & Biomolecules';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawings (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; pictures for choice rounds stay left of x 470) ---- */
  const FONT = z => '800 ' + z + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const width = (ctx, s, z) => { ctx.save(); ctx.font = FONT(z); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // text that shrinks until it fits in w pixels
  const fit = (ctx, s, x, y, w, z, o = {}) => { while (z > 10 && width(ctx, s, z) > w) z--; U.text(ctx, s, x, y, Object.assign({ size:z }, o)); };
  // one monomer bead, with an optional letter inside
  const bead = (ctx, x, y, r, col, s, tc = '#fff') => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(40,40,60,.55)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.3, 0, 7); ctx.fill();
    if (s) U.text(ctx, s, x, y + r * 0.42, { align:'center', size:Math.round(r * 1.1), color:tc }); };
  // a straight chain of n linked beads starting at x0
  // wig > 0 makes the chain wriggle gently (thermal motion), the same way for every chain
  const strand = (ctx, x0, y, n, gap, r, col, wig = 0) => { const a = x0 + gap / 2, t = ANIM_NOW(), Y = i => y + wig * Math.sin(t * 2.2 + i * 0.9 + y * 0.05);
    if (n > 1) { ctx.strokeStyle = '#6d7388'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < n; i++) i ? ctx.lineTo(a + i * gap, Y(i)) : ctx.moveTo(a, Y(0)); ctx.stroke(); }
    for (let i = 0; i < n; i++) bead(ctx, a + i * gap, Y(i), r, col); return x0 + n * gap; };
  // reagent bottle: body colour col, a white label with one or two lines
  const bottle = (ctx, x, by, w, h, col, l1, l2) => { ctx.fillStyle = col; U.rr(ctx, x - w / 2, by - h, w, h, 10); ctx.fill(); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(x - w * 0.2, by - h - 14, w * 0.4, 14); ctx.strokeRect(x - w * 0.2, by - h - 14, w * 0.4, 14);
    ctx.fillStyle = '#3b3f4c'; U.rr(ctx, x - w * 0.26, by - h - 26, w * 0.52, 13, 4); ctx.fill();
    ctx.fillStyle = '#fff'; U.rr(ctx, x - w / 2 + 6, by - h * 0.72, w - 12, l2 ? 50 : 34, 6); ctx.fill();
    fit(ctx, l1, x, by - h * 0.72 + 24, w - 16, 20, { align:'center', color:INK }); if (l2) fit(ctx, l2, x, by - h * 0.72 + 43, w - 16, 13, { align:'center', color:SOFT }); };
  const shelf = (ctx, x0, x1, y) => { ctx.fillStyle = '#c89b6d'; ctx.fillRect(x0, y, x1 - x0, 12); ctx.fillStyle = '#8f6640'; ctx.fillRect(x0, y + 12, x1 - x0, 6); };
  // sugar ring (pyranose): five carbons and one ring oxygen; returns the corner points
  const ring = (ctx, cx, cy, R, col = INK) => { const P = [0, 1, 2, 3, 4, 5].map(k => [cx + R * Math.cos(Math.PI / 6 + k * Math.PI / 3), cy - R * Math.sin(Math.PI / 6 + k * Math.PI / 3) * 0.62]);
    ctx.fillStyle = 'rgba(255,236,190,.55)'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 6; k++) { const a = P[k], b = P[(k + 1) % 6]; line(ctx, a[0], a[1], b[0], b[1], col, k === 3 || k === 4 ? 5 : 2.5); }
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(P[1][0], P[1][1], 11, 0, 7); ctx.fill(); U.text(ctx, 'O', P[1][0], P[1][1] + 7, { align:'center', size:19, color:RED }); return P; };

  /* ---- round pictures ---- */
  // 1: loose monomer beads that keep clicking onto a growing chain
  const builder = ctx => { const t = (ANIM_NOW() * 1000 / 700), k = Math.floor(t) % 7, f = t % 1;
    fit(ctx, T('monomers'), 40, 120, 200, 18, { color:SOFT });
    [[70, 170], [150, 196], [230, 164], [310, 192], [390, 170]].forEach(([x, y], i) => { const dy = 5 * Math.sin(t * 2 + i); bead(ctx, x, y + dy, 16, i % 2 ? ORG : BLU);
      line(ctx, x - 26, y + dy, x - 17, y + dy, '#6d7388', 3); line(ctx, x + 17, y + dy, x + 26, y + dy, '#6d7388', 3); });
    U.arrow(ctx, 230, 232, 230, 286, VIO, 3);
    fit(ctx, T('polymer'), 40, 312, 200, 18, { color:SOFT });
    const n = 3 + k, x0 = 50, gap = 44, y = 380, Y = i => y + (i % 2 ? 14 : -14);
    line(ctx, x0 - 24, Y(1), x0, Y(0), '#6d7388', 3); for (let i = 0; i < n - 1; i++) line(ctx, x0 + i * gap, Y(i), x0 + (i + 1) * gap, Y(i + 1), '#6d7388', 3);
    for (let i = 0; i < n; i++) bead(ctx, x0 + i * gap, Y(i), 16, i % 2 ? ORG : BLU);
    const xn = x0 + n * gap; if (n < 10) bead(ctx, xn + 40 * (1 - f), y + (n % 2 ? 14 : -14) - 30 * (1 - f), 16, n % 2 ? ORG : BLU);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; [[x0 - 34, 1], [x0 + gap + 32, -1]].forEach(([x, s]) => { ctx.beginPath(); ctx.moveTo(x + 8 * s, 336); ctx.lineTo(x, 336); ctx.lineTo(x, 424); ctx.lineTo(x + 8 * s, 424); ctx.stroke(); });
    U.text(ctx, 'n', x0 + gap + 38, 436, { size:20, color:INK }); };
  // 2: addition (C=C opens, nothing lost) and condensation (a water molecule leaves at the new link)
  const twoWays = ctx => { const f = ((ANIM_NOW() * 1000 / 1600)) % 1;
    fit(ctx, T('addition'), 30, 118, 420, 20, { color:VIO });
    bead(ctx, 60, 172, 20, BLU, 'M'); U.text(ctx, '=', 60, 210, { align:'center', size:18, color:INK }); U.text(ctx, '+', 104, 180, { align:'center', size:24, color:INK });
    bead(ctx, 148, 172, 20, BLU, 'M'); U.text(ctx, '=', 148, 210, { align:'center', size:18, color:INK }); U.arrow(ctx, 186, 172, 236, 172, VIO, 3);
    line(ctx, 240, 172, 400, 172, '#6d7388', 3); [270, 320, 370].forEach(x => bead(ctx, x, 172, 20, BLU, 'M'));
    line(ctx, 20, 252, 460, 252, '#d8d2ea', 2);
    fit(ctx, T('condensation'), 30, 298, 420, 20, { color:VIO });
    bead(ctx, 60, 352, 20, ORG, 'A'); U.text(ctx, '–OH', 84, 358, { size:15, color:RED }); U.text(ctx, '+', 140, 360, { align:'center', size:24, color:INK });
    U.text(ctx, 'H–', 160, 358, { size:15, color:RED }); bead(ctx, 200, 352, 20, GRN, 'B'); U.arrow(ctx, 228, 352, 268, 352, VIO, 3);
    line(ctx, 300, 352, 400, 352, '#6d7388', 3); bead(ctx, 300, 352, 20, ORG, 'A'); bead(ctx, 350, 352, 20, GRN, 'B'); bead(ctx, 400, 352, 20, ORG, 'A');
    const wy = 392 + 56 * f; ctx.globalAlpha = 1 - 0.6 * f; bead(ctx, 326, wy, 13, '#8fc3f0'); U.text(ctx, 'H₂O', 346, wy + 6, { size:16, color:BLU }); ctx.globalAlpha = 1; };
  // 3: five chains drawn one bead per 1,000 u; the bottom chain follows the slider
  const chains = (ctx, v) => { const gap = 17, r = 7.5, x0 = 40;
    [10, 10, 10, 25, 25].forEach((n, i) => { const y = 120 + i * 34, xe = strand(ctx, x0, y, n, gap, r, i < 3 ? BLU : ORG, 2.5); U.text(ctx, (n * 1000).toLocaleString('en-US') + ' u', xe + 10, y + 6, { size:16, color:SOFT }); });
    fit(ctx, T('1 bead = 1,000 u'), 40, 302, 420, 16, { color:SOFT });
    line(ctx, 30, 326, 660, 326, '#d8d2ea', 2);
    fit(ctx, T('average chain'), 40, 366, 420, 18, { color:VIO });
    const n = Math.max(1, Math.min(30, Math.round(v / 1000))); strand(ctx, x0, 410, n, gap, r, '#9a8fd0', 2.5);
    ctx.strokeStyle = '#b9b0d8'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(x0, 440); ctx.lineTo(x0 + 29 * gap, 440); ctx.stroke(); ctx.setLineDash([]);
    [0, 10, 20, 30].forEach(k => { line(ctx, x0 + k * gap, 434, x0 + k * gap, 446, '#b9b0d8', 1.5); U.text(ctx, String(k * 1000).replace(/(\d)(?=(\d{3})+$)/g, '$1,'), x0 + k * gap, 466, { align:'center', size:13, color:SOFT }); }); };
  // 4: a glucose ring opening to the open chain with a free CHO, and two rings joined by a glycosidic link
  const sugars = ctx => { const P = ring(ctx, 120, 190, 70); U.text(ctx, 'OH', P[0][0] + 10, P[0][1] + 6, { size:17, color:RED }); U.text(ctx, '1', P[0][0] - 4, P[0][1] - 14, { size:14, color:SOFT });
    U.text(ctx, 'CH₂OH', P[2][0] - 46, P[2][1] - 18, { size:15, color:INK });
    fit(ctx, T('ring'), 120, 268, 150, 17, { align:'center', color:SOFT });
    U.text(ctx, '⇌', 236, 200, { align:'center', size:34, color:VIO });
    { const u = (ANIM_NOW() / 2.4) % 1; ctx.fillStyle = 'rgba(123,92,255,.75)'; [[224 + 36 * u, 180], [260 - 36 * u, 212]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fill(); }); }
    ['CHO', 'CHOH', 'CHOH', 'CHOH', 'CHOH', 'CH₂OH'].forEach((s, i) => { const y = 122 + i * 30; if (i) line(ctx, 316, y - 19, 316, y - 9, INK, 2); U.text(ctx, s, 309, y + 6, { size:17, color:i ? INK : RED }); });
    fit(ctx, T('open chain'), 340, 300, 200, 17, { align:'center', color:SOFT });
    const Q1 = ring(ctx, 120, 390, 52), Q2 = ring(ctx, 320, 390, 52);
    line(ctx, Q1[0][0], Q1[0][1], 211, 402, INK, 2.5); line(ctx, 229, 402, Q2[3][0], Q2[3][1], INK, 2.5); U.text(ctx, 'O', 220, 409, { align:'center', size:18, color:RED });
    fit(ctx, T('glycosidic link'), 220, 470, 300, 16, { align:'center', color:SOFT }); };
  // 5: a ten-rung DNA ladder; the number of G–C rungs follows the slider
  const COL = { A:ORG, T:BLU, G:GRN, C:VIO }, ORDER = [3, 7, 0, 5, 9, 1, 6, 2, 8, 4];
  const dna = (ctx, v) => { const gc = Math.max(0, Math.min(10, Math.round(v / 5))), x0 = 70, gap = 60, t = (ANIM_NOW() * 1000 / 2500);
    U.text(ctx, 'A = 30%', 40, 120, { size:22, color:INK });
    [['A', 'T'], ['G', 'C']].forEach(([a, b], i) => { const x = 330 + i * 120; bead(ctx, x, 114, 12, COL[a], a); line(ctx, x + 12, 114, x + 36, 114, '#6d7388', 2); bead(ctx, x + 48, 114, 12, COL[b], b); });
    const yT = i => 236 + 16 * Math.sin(i * 0.7 + t), yB = i => 404 - 16 * Math.sin(i * 0.7 + t);
    for (let i = 0; i < 10; i++) { const x = x0 + i * gap, isGC = ORDER.indexOf(i) < gc, top = isGC ? (i % 2 ? 'G' : 'C') : (i % 3 ? 'A' : 'T'), bot = { A:'T', T:'A', G:'C', C:'G' }[top], ym = (yT(i) + yB(i)) / 2;
      line(ctx, x, yT(i), x, ym - 3, COL[top], 9); line(ctx, x, ym + 3, x, yB(i), COL[bot], 9);
      bead(ctx, x, yT(i) + 26, 13, COL[top], top); bead(ctx, x, yB(i) - 26, 13, COL[bot], bot); }
    [yT, yB].forEach(Y => { ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 6; ctx.beginPath(); for (let k = 0; k <= 90; k++) { const i = -0.5 + k / 9; k ? ctx.lineTo(x0 + i * gap, Y(i)) : ctx.moveTo(x0 + i * gap, Y(i)); } ctx.stroke(); }); };
  // 6: an X-ray of soft, bowed leg bones and a shelf of vitamin bottles
  const bones = ctx => { ctx.fillStyle = '#1f2a3a'; U.rr(ctx, 30, 100, 200, 370, 16); ctx.fill();
    fit(ctx, T('X-ray'), 130, 130, 180, 16, { align:'center', color:'#c9d6ea' });
    { const yb = 70 + ((ANIM_NOW() * 70) % 460), g = ctx.createLinearGradient(0, yb - 30, 0, yb + 30); g.addColorStop(0, 'rgba(160,200,255,0)'); g.addColorStop(0.5, 'rgba(160,200,255,.22)'); g.addColorStop(1, 'rgba(160,200,255,0)');
      ctx.save(); ctx.beginPath(); U.rr(ctx, 30, 100, 200, 370, 16); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(30, yb - 30, 200, 60); ctx.restore(); }
    ctx.strokeStyle = '#e9eef6'; ctx.lineCap = 'round'; [[1, 98], [-1, 162]].forEach(([s, x]) => { ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(x, 156); ctx.quadraticCurveTo(x - s * 40, 300, x, 444); ctx.stroke();
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + s * 14, 190); ctx.quadraticCurveTo(x - s * 22, 300, x + s * 14, 420); ctx.stroke(); });
    ctx.lineCap = 'butt';
    shelf(ctx, 250, 465, 440); [['A', '#f4d9a8'], ['B₁', '#d7e6c8'], ['C', '#f6c9a3'], ['D', '#cfe0f4']].forEach(([s, c], i) => bottle(ctx, 278 + i * 54, 440, 46, 104, c, s));
    fit(ctx, T('vitamins'), 358, 300, 200, 17, { align:'center', color:SOFT }); };

  // four options to the right of a picture; long text shrinks to fit
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 512, y + 42, { size:20, color:on ? '#fff' : VIO }); fit(ctx, T(o), 542, y + 41, 366, 19, { color:on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ================= H52 · Polymers and biomolecules ================= */
  G('c-org')('H52', 'hspolybio', '🧬', 'Chain Builder', 'Polymers & Biomolecules',
    'A <b>polymer</b> is a giant molecule made by linking many small <b>monomers</b>. In <b>addition polymerisation</b> the C=C bonds of monomers such as ethene, vinyl chloride (PVC) or tetrafluoroethene (Teflon) open up and join with nothing lost; in <b>condensation polymerisation</b> two different monomers, such as hexamethylenediamine and adipic acid (nylon-6,6), join and lose a small molecule like water at every link. A polymer sample has chains of different lengths, so we quote an average: the <b>number-average molecular mass</b> M̄ₙ = ΣNᵢMᵢ ÷ ΣNᵢ. Living things are built from biomolecules: <b>carbohydrates</b> (a sugar is <b>reducing</b> if it has a free aldehyde or ketone group; sucrose is not), <b>nucleic acids</b> (in DNA, A pairs with T and G with C) and <b>vitamins</b>, whose lack causes deficiency diseases.',
    'n CH₂=CHCl → –[CH₂–CHCl]ₙ–      n H₂N(CH₂)₆NH₂ + n HOOC(CH₂)₄COOH → –[NH(CH₂)₆NH–CO(CH₂)₄CO]ₙ– + 2n H₂O      M̄ₙ = ΣNᵢMᵢ ÷ ΣNᵢ      DNA: %A = %T, %G = %C, %A + %G = 50%      sucrose → glucose + fructose',
    'A C=C that opens up means addition; two monomers that join and lose water means condensation. M̄ₙ is the total mass of the chains divided by the number of chains. In DNA, A pairs with T and G with C, so %A + %G = 50. A sugar is reducing if one of its rings can still open to a free CHO or C=O group.',
    'Model a polymer with paper clips: each clip is a monomer. Link clips of two colours one after the other to model nylon-6,6, or clips of one colour to model PVC, and count how many clips make each chain.',
    [ chp('Pick the monomers', 'Every polymer is built by linking many small <b>monomer</b> units. Which polymer is matched with its <b>correct monomers</b>?',
        ['PVC: ethene, CH₂=CH₂', 'Teflon: chloroprene', 'Nylon-6,6: hexamethylenediamine + adipic acid', 'Buna-S: 1,3-butadiene + acrylonitrile'], 3,
        'Nylon-6,6 is made from hexamethylenediamine and adipic acid, each with 6 carbon atoms. The others are wrong: PVC comes from vinyl chloride (ethene gives polythene), Teflon from tetrafluoroethene (chloroprene gives neoprene), and Buna-S from 1,3-butadiene and styrene (with acrylonitrile it is Buna-N).',
        builder),
      chp('Add or condense?', 'Some polymers form when monomers simply add together; others lose a <b>small molecule such as water</b> at each new link. Which of these is a <b>condensation polymer</b>?',
        ['Polythene', 'Terylene (Dacron)', 'Polystyrene', 'Teflon'], 2,
        'Terylene forms when ethylene glycol and terephthalic acid join, losing a water molecule at every ester link, so it is a condensation polymer. Polythene, polystyrene and Teflon form by addition: the C=C bonds of their monomers open up and link with nothing lost.',
        twoWays),
      pic('Average chain', 'A small polymer sample contains <b>3 chains of 10,000 u</b> and <b>2 chains of 25,000 u</b>. What is its number-average molecular mass, M̄ₙ?', 16000, [5000, 30000, 1000, 'average mass M̄ₙ (u)'],
        'M̄ₙ = ΣNᵢMᵢ ÷ ΣNᵢ = (3 × 10,000 + 2 × 25,000) ÷ (3 + 2) = 80,000 ÷ 5 = 16,000 u. Every chain counts once, however long it is.',
        chains),
      chp('No red precipitate', 'Four sugar solutions are warmed with <b>Fehling\'s solution</b>. Which sugar is <b>non-reducing</b>, so it gives no red precipitate?',
        ['Sucrose', 'Glucose', 'Maltose', 'Lactose'], 1,
        'In sucrose, C1 of glucose and C2 of fructose are both used in the glycosidic link, so no free aldehyde or ketone group can form and Fehling\'s solution is not reduced. Glucose has a free aldehyde group, and in maltose and lactose one ring keeps a free C1, so all three are reducing sugars.',
        sugars),
      pic('Pair the bases', 'A sample of double-stranded DNA has <b>30% adenine (A)</b> among all its bases. What percentage of its bases is <b>guanine (G)</b>?', 20, [0, 50, 5, 'guanine G (%)'],
        'A pairs with T and G pairs with C, so T = 30% and A + T = 60%. The remaining 40% is shared equally by G and C, so G = 20%.',
        dna),
      chp('Missing vitamin', 'A young child has <b>soft leg bones that bend outward</b>: the disease is <b>rickets</b>. A lack of which vitamin causes it?',
        ['Vitamin A', 'Vitamin B₁', 'Vitamin C', 'Vitamin D'], 4,
        'Vitamin D helps the body take up calcium and phosphate for strong bones, so its lack causes rickets in children. A lack of vitamin A causes night blindness, of vitamin B₁ beriberi, and of vitamin C scurvy.',
        bones) ]);
})();

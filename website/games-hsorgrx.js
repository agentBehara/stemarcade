/* ================= HIGH SCHOOL · Chemistry: organic reactions (syllabus topic H33) =================
   Six rounds at the lab bench, predicting what an organic reaction makes: Markovnikov addition and the peroxide
   effect, SN1 and SN2 reactivity of haloalkanes, the Hoffmann bromamide reaction, aldol versus Cannizzaro,
   telling an aldehyde from a ketone with Tollens' reagent, and the Wurtz reaction.
   (Functional groups and naming are covered by the separate game "organic".)
   Built on the same round builder as the high-school maths games (games-hs1.js / games-hs2.js). */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { CONTROLS, ch, T } = K2, { pic, dot, line } = H;
  const CH = 'High School Chemistry · Organic Reactions';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawings (canvas 960 × 520; the value badge sits at x 700–920, y 90–186; pictures for choice rounds stay left of x 470) ---- */
  const FONT = z => '800 ' + z + 'px "Nunito", Nunito, "Noto Sans", sans-serif';
  const width = (ctx, s, z) => { ctx.save(); ctx.font = FONT(z); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // text that shrinks until it fits in w pixels
  const fit = (ctx, s, x, y, w, z, o = {}) => { while (z > 10 && width(ctx, s, z) > w) z--; U.text(ctx, s, x, y, Object.assign({ size:z }, o)); };
  // lab bench across [x0, x1]
  const bench = (ctx, x0, x1, y = 468) => { ctx.fillStyle = '#c89b6d'; ctx.fillRect(x0, y, x1 - x0, 14); ctx.fillStyle = '#8f6640'; ctx.fillRect(x0, y + 14, x1 - x0, 7);
    ctx.fillStyle = '#a77b52'; [x0 + 14, x1 - 28].forEach(x => ctx.fillRect(x, y + 21, 14, 31)); };
  // conical flask standing on y = by; s = size, liq = liquid colour, lvl = fraction of the body filled
  const flask = (ctx, cx, by, s, liq, lvl = 0.5) => { const nw = 0.13 * s, nh = 0.4 * s, bh = 0.62 * s, hw = 0.5 * s, L = lvl * bh, lw = hw - (hw - nw) * lvl;
    ctx.fillStyle = 'rgba(225,238,255,.45)'; ctx.beginPath(); ctx.moveTo(cx - nw, by - bh - nh); ctx.lineTo(cx - nw, by - bh); ctx.lineTo(cx - hw, by); ctx.lineTo(cx + hw, by); ctx.lineTo(cx + nw, by - bh); ctx.lineTo(cx + nw, by - bh - nh); ctx.closePath(); ctx.fill();
    if (liq) { ctx.fillStyle = liq; ctx.beginPath(); ctx.moveTo(cx - hw + 2, by - 2); ctx.lineTo(cx + hw - 2, by - 2); ctx.lineTo(cx + lw - 2, by - L); ctx.lineTo(cx - lw + 2, by - L); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(cx - nw - 5, by - bh - nh); ctx.lineTo(cx - nw, by - bh - nh); ctx.lineTo(cx - nw, by - bh); ctx.lineTo(cx - hw, by); ctx.lineTo(cx + hw, by); ctx.lineTo(cx + nw, by - bh); ctx.lineTo(cx + nw, by - bh - nh); ctx.lineTo(cx + nw + 5, by - bh - nh); ctx.stroke();
    return { top:by - bh - nh, liq:by - L, mid:by - bh * 0.35 }; };
  // reagent bottle: body colour col, a white label with one or two lines
  const bottle = (ctx, x, by, w, h, col, l1, l2) => { ctx.fillStyle = col; U.rr(ctx, x - w / 2, by - h, w, h, 10); ctx.fill(); ctx.strokeStyle = '#4a4f5c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(x - w * 0.2, by - h - 14, w * 0.4, 14); ctx.strokeRect(x - w * 0.2, by - h - 14, w * 0.4, 14);
    ctx.fillStyle = '#3b3f4c'; U.rr(ctx, x - w * 0.26, by - h - 26, w * 0.52, 13, 4); ctx.fill();
    ctx.fillStyle = '#fff'; U.rr(ctx, x - w / 2 + 6, by - h * 0.72, w - 12, l2 ? 50 : 34, 6); ctx.fill();
    fit(ctx, l1, x, by - h * 0.72 + 24, w - 16, 18, { align:'center', color:INK }); if (l2) fit(ctx, l2, x, by - h * 0.72 + 43, w - 16, 13, { align:'center', color:SOFT }); };
  // test tube standing in a rack
  const tube = (ctx, x, top, h, liq) => { ctx.fillStyle = 'rgba(225,238,255,.5)'; U.rr(ctx, x - 11, top, 22, h, 11); ctx.fill();
    if (liq) { ctx.fillStyle = liq; U.rr(ctx, x - 9, top + h * 0.55, 18, h * 0.45 - 2, 9); ctx.fill(); }
    ctx.strokeStyle = '#5b6378'; ctx.lineWidth = 2.5; U.rr(ctx, x - 11, top, 22, h, 11); ctx.stroke(); };
  // gas bubbles rising between y0 (bottom) and y1 (surface)
  const bubbles = (ctx, x, y0, y1, n = 5) => { const t = (ANIM_NOW() * 1000 / 1400); for (let k = 0; k < n; k++) { const f = (t + k / n) % 1;
    ctx.strokeStyle = 'rgba(70,90,130,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + 6 * Math.sin(7 * f + k), y0 - (y0 - y1) * f, 3 + 2 * f, 0, 7); ctx.stroke(); } };
  /* structural formula: atoms [label, x, y, colour], bonds [i, j, order]; bonds stop at the edge of each label */
  const mol = (ctx, A, B, z = 20) => { const R = (a, ux, uy) => { const rx = width(ctx, a[0], z) / 2 + 5, ry = z * 0.62; return 1 / Math.hypot(ux / rx, uy / ry); };
    B.forEach(([i, j, n = 1, col]) => { const a = A[i], b = A[j], d = Math.hypot(b[1] - a[1], b[2] - a[2]), ux = (b[1] - a[1]) / d, uy = (b[2] - a[2]) / d, r1 = R(a, ux, uy), r2 = R(b, ux, uy);
      (n === 2 ? [-3.5, 3.5] : [0]).forEach(o => line(ctx, a[1] + ux * r1 - uy * o, a[2] + uy * r1 + ux * o, b[1] - ux * r2 - uy * o, b[2] - uy * r2 + ux * o, col || INK, 2.5)); });
    A.forEach(([s, x, y, c]) => U.text(ctx, s, x, y + z * 0.36, { align:'center', size:z, color:c || INK })); };
  // thermal vibration: every atom of a structure wobbles by the same small amount, each with its own phase
  const jig = (A, amp = 2) => { const t = ANIM_NOW(); return A.map(([s, x, y, c], i) => [s, x + amp * Math.sin(t * 3.1 + i * 2.3), y + amp * Math.cos(t * 2.7 + i * 1.9), c]); };
  /* a straight chain of groups joined by bonds; carbon groups get a numbered pill so they can be counted */
  const chain = (ctx, x0, y, groups, z = 20) => { let x = x0, n = 0; const xs = [];
    groups.forEach((g, i) => { const w = width(ctx, g, z) + 14, isC = g[0] === 'C';
      if (isC) { n++; ctx.fillStyle = '#efe9ff'; U.rr(ctx, x, y - 20, w, 40, 12); ctx.fill(); ctx.strokeStyle = '#b9a8ef'; ctx.lineWidth = 1.5; ctx.stroke(); U.text(ctx, String(n), x + w / 2, y + 38, { align:'center', size:13, color:VIO }); }
      U.text(ctx, g, x + w / 2, y + z * 0.36, { align:'center', size:z, color:isC ? INK : ORG }); xs.push(x + w / 2); x += w;
      if (i < groups.length - 1) { line(ctx, x + 2, y, x + 16, y, INK, 2.5); x += 18; } });
    return xs; };
  // four options to the right of a picture; long text shrinks to fit
  const pchoices = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 110 + i * 84; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 490, y, 430, 66, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 512, y + 42, { size:20, color:on ? '#fff' : VIO }); fit(ctx, T(o), 542, y + 41, 366, 19, { color:on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); pchoices(ctx, opts, p.o); } });

  /* ---- round pictures ---- */
  // 1: propene and HBr bubbled into two flasks, B with peroxide
  const hbrFlasks = ctx => { mol(ctx, [['H₃C', 95, 128], ['CH', 185, 128], ['CH₂', 270, 128]], [[0, 1], [1, 2, 2]], 24); U.text(ctx, '+  HBr', 330, 137, { size:24, color:VIO });
    bench(ctx, 20, 465);
    [[130, 'A', T('no peroxide'), 'rgba(200,220,240,.6)'], [345, 'B', T('with peroxide'), 'rgba(255,214,150,.6)']].forEach(([x, L, s, c]) => { const f = flask(ctx, x, 466, 180, c, 0.55);
      line(ctx, x, 196, x, f.liq + 30, '#7a8296', 5); U.text(ctx, 'HBr', x + 10, 214, { size:15, color:SOFT }); U.arrow(ctx, x - 20, 200, x - 20, 236, SOFT, 2);
      bubbles(ctx, x, f.liq + 28, f.liq + 4); U.text(ctx, L, x - 48, f.top + 30, { align:'center', size:30, color:INK }); fit(ctx, s, x, 458, 150, 16, { align:'center', color:INK }); }); };
  // 2: methyl and tert-butyl bromide with the nucleophile coming from the back, and four bottles
  const halides = ctx => { const dn = 4 * Math.sin(ANIM_NOW() * 1.8);   // the same approach for both: no hint which reacts faster
    U.text(ctx, 'Nu⁻', 34 + dn, 190, { size:18, color:BLU }); U.arrow(ctx, 40 + dn, 202, 72 + dn, 202, BLU, 2.5);
    mol(ctx, [['C', 128, 200], ['Br', 196, 200], ['H', 104, 156], ['H', 104, 244], ['H', 92, 200]], [[0, 1], [0, 2], [0, 3], [0, 4]], 22);
    U.text(ctx, 'Nu⁻', 236 + dn, 190, { size:18, color:BLU }); U.arrow(ctx, 242 + dn, 202, 268 + dn, 202, BLU, 2.5);
    mol(ctx, [['C', 370, 200], ['Br', 432, 200], ['CH₃', 336, 146], ['CH₃', 336, 254], ['CH₃', 304, 200]], [[0, 1], [0, 2], [0, 3], [0, 4]], 20);
    bench(ctx, 20, 465);
    [['CH₃', 'CH₃Br'], ['1°', 'CH₃CH₂Br'], ['2°', '(CH₃)₂CHBr'], ['3°', '(CH₃)₃CBr']].forEach(([a, b], i) => bottle(ctx, 78 + i * 104, 466, 90, 126, ['#d8e6f5', '#cfe3d6', '#f3dfc3', '#ecd2d2'][i], a, b)); };
  // 3 and 6: a flask on the right of the bench, reagent bottles beside it
  const rightBench = (ctx, liq, items) => { bench(ctx, 560, 940); const f = flask(ctx, 840, 466, 170, liq, 0.5); items(f); };
  // 3: hexanamide over the amine whose carbon count follows the slider
  const amide = (ctx, v) => { const xs = chain(ctx, 30, 140, ['CH₃', 'CH₂', 'CH₂', 'CH₂', 'CH₂', 'C', 'NH₂'], 20);
    mol(ctx, [['C', xs[5], 140, 'rgba(0,0,0,0)'], ['O', xs[5], 86, RED]], [[0, 1, 2]], 20);
    U.arrow(ctx, 120, 196, 120, 266, VIO, 3); U.text(ctx, 'Br₂ + NaOH(aq)', 140, 238, { size:17, color:VIO });
    const n = Math.max(1, Math.min(8, Math.round(v))); chain(ctx, 30, 312, ['CH₃'].concat(Array(n - 1).fill('CH₂'), ['NH₂']), 20);
    rightBench(ctx, 'rgba(210,225,240,.6)', f => { bubbles(ctx, 840, 450, f.liq + 4, 3); bottle(ctx, 610, 466, 70, 120, '#c9783c', 'Br₂'); bottle(ctx, 700, 466, 76, 120, '#e3e7ee', 'NaOH', 'aq'); }); };
  // 4: a generic aldehyde with its α-carbon marked, four sample bottles and dilute alkali
  const alpha = ctx => { mol(ctx, jig([['R', 70, 160], ['C', 150, 160], ['H', 150, 104, RED], ['H', 150, 216, RED], ['C', 240, 160], ['O', 240, 100], ['H', 315, 160]]),
      [[0, 1], [1, 2, 1, RED], [1, 3, 1, RED], [1, 4], [4, 5, 2], [4, 6]], 24);
    U.text(ctx, 'α', 174, 140, { size:22, color:RED }); U.text(ctx, 'α-H', 186, 112, { size:16, color:RED }); U.text(ctx, 'C=O', 262, 110, { size:16, color:SOFT });
    bench(ctx, 20, 465);
    ['A', 'B', 'C', 'D'].forEach((s, i) => bottle(ctx, 62 + i * 82, 466, 64, 100, ['#e8eef7', '#efe6d4', '#e4f0e4', '#f0e4ec'][i], s));
    bottle(ctx, 405, 466, 96, 150, '#e3e7ee', 'NaOH', T('dilute')); };
  // 5: propanal and propanone, two unlabelled bottles and three test reagents
  const carbonyls = ctx => { mol(ctx, jig([['CH₃', 46, 160], ['CH₂', 118, 160], ['C', 184, 160], ['O', 184, 102, RED], ['H', 236, 160]]), [[0, 1], [1, 2], [2, 3, 2], [2, 4]], 20);
    mol(ctx, jig([['CH₃', 300, 160], ['C', 360, 160], ['O', 360, 102, RED], ['CH₃', 420, 160]]), [[0, 1], [1, 2, 2], [1, 3]], 20);
    U.text(ctx, 'C₃H₆O', 140, 214, { align:'center', size:16, color:SOFT }); U.text(ctx, 'C₃H₆O', 360, 214, { align:'center', size:16, color:SOFT });
    bench(ctx, 20, 465);
    bottle(ctx, 60, 466, 70, 120, '#e8eef7', '?', 'C₃H₆O'); bottle(ctx, 140, 466, 70, 120, '#e8eef7', '?', 'C₃H₆O');
    ctx.fillStyle = '#b98a5e'; ctx.fillRect(196, 398, 66, 10); [212, 246].forEach(x => tube(ctx, x, 330, 132, 'rgba(235,240,250,.8)')); ctx.fillStyle = '#b98a5e'; ctx.fillRect(196, 440, 66, 8);
    [[300, '#d7dbe2', T('Tollens\'')], [364, '#7fb0e8', T('Fehling\'s')], [428, '#f2b36b', '2,4-DNP']].forEach(([x, c, s]) => bottle(ctx, x, 466, 60, 110, c, s)); };
  // 6: two propyl groups joined by sodium; the alkane's carbon count follows the slider
  const wurtz = (ctx, v) => { const e1 = '2 CH₃CH₂CH₂Br  +  2 Na', x1 = 30 + width(ctx, e1, 22) + 14; U.text(ctx, e1, 30, 130, { size:22, color:INK }); U.arrow(ctx, x1, 122, x1 + 44, 122, VIO, 3); U.text(ctx, '?  +  2 NaBr', x1 + 58, 130, { size:22, color:VIO });
    chain(ctx, 30, 196, ['CH₃', 'CH₂', 'CH₂', 'Br'], 17);
    U.arrow(ctx, 330, 206, 330, 276, VIO, 3);
    const n = Math.max(1, Math.min(10, Math.round(v))); chain(ctx, 30, 316, n === 1 ? ['CH₄'] : ['CH₃'].concat(Array(n - 2).fill('CH₂'), ['CH₃']), 18);
    rightBench(ctx, 'rgba(235,240,250,.7)', f => { const t = ANIM_NOW(); ctx.strokeStyle = 'rgba(120,130,160,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = 788 + i * 5.2, yy = f.liq + 1.5 * Math.sin(i * 0.9 - t * 2.2); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
      [[812, f.liq + 16], [846, f.liq + 26], [872, f.liq + 12]].map(([x, y], k) => [x, y + 2 * Math.sin(t * 1.5 + k * 2)]).forEach(([x, y]) => { ctx.fillStyle = '#cfd3da'; ctx.fillRect(x - 8, y - 6, 16, 12); ctx.strokeStyle = '#7a8296'; ctx.lineWidth = 1.5; ctx.strokeRect(x - 8, y - 6, 16, 12); });
      U.text(ctx, 'Na', 744, 452, { align:'center', size:16, color:SOFT }); fit(ctx, T('dry ether'), 840, 458, 140, 15, { align:'center', color:INK }); bottle(ctx, 640, 466, 76, 120, '#e8d9c4', 'Br', 'C₃H₇'); }); };

  /* ================= H33 · Organic reactions ================= */
  G('c-org')('H33', 'hsorgrx', '🔍', 'Reaction Detective', 'Organic Reactions & Named Tests',
    'An organic reaction becomes predictable once you know the <b>functional group</b> and the path the electrons take. HBr adds to an unsymmetrical alkene by <b>Markovnikov\'s rule</b> (H goes to the carbon that already has more H, through the more stable carbocation), unless a peroxide switches it to a free-radical path (<b>peroxide effect</b>). Haloalkanes are substituted by <b>SN1</b> (through a carbocation, fastest for 3°) or by <b>SN2</b> (one-step attack from the back, fastest for CH₃ and 1°). The <b>Hoffmann bromamide</b> reaction makes an amine with one carbon fewer than the amide, and the <b>Wurtz</b> reaction joins two alkyl groups. Aldehydes and ketones with an α-hydrogen give <b>aldol</b> condensation; aldehydes without one give the <b>Cannizzaro</b> reaction. Aldehydes are easily oxidised, so <b>Tollens\'</b> and <b>Fehling\'s</b> tests pick them out from ketones.',
    'CH₃CH=CH₂ + HBr → CH₃CHBrCH₃      RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O      2RX + 2Na → R–R + 2NaX      2CH₃CHO → CH₃CH(OH)CH₂CHO      RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag + 2H₂O + 4NH₃',
    'Markovnikov: the H goes where the H already is. SN1 likes crowded 3° carbons (stable carbocation); SN2 likes open CH₃ and 1° carbons. Hoffmann bromamide: one carbon fewer. Wurtz: two alkyl groups joined. Aldol needs an α-hydrogen; no α-hydrogen means Cannizzaro.',
    'Ask your teacher to show the silver mirror test: a little glucose solution (an aldehyde) warmed with Tollens\' reagent in a very clean test tube coats the glass with shiny silver.',
    [ chp('Markovnikov or not?', 'Propene, <b>CH₃CH=CH₂</b>, is bubbled with HBr gas in two flasks. Flask A has <b>no peroxide</b>; flask B contains <b>benzoyl peroxide</b>. Which major product forms in each flask?',
        ['Flask A: CH₃CH₂CH₂Br, flask B: CH₃CH(Br)CH₃', 'Flask A: CH₃CH(Br)CH₃, flask B: CH₃CH₂CH₂Br', 'Both flasks: CH₃CH(Br)CH₃', 'Both flasks: CH₃CH₂CH₂Br'], 2,
        'In flask A, H⁺ adds to the end CH₂ carbon (the one with more H) to give the more stable 2° carbocation, so Br ends up on the middle carbon: 2-bromopropane (Markovnikov). Peroxide in flask B makes HBr add by a free-radical path, so Br goes to the end carbon: 1-bromopropane (peroxide or Kharasch effect).',
        hbrFlasks),
      chp('SN1 or SN2?', 'Four bromides stand on the bench: <b>CH₃Br</b> (methyl), <b>CH₃CH₂Br</b> (1°), <b>(CH₃)₂CHBr</b> (2°) and <b>(CH₃)₃CBr</b> (3°). Which pair of reactivity orders (fastest first) is correct?',
        ['SN1: CH₃ > 1° > 2° > 3° · SN2: 3° > 2° > 1° > CH₃', 'Both: CH₃ > 1° > 2° > 3°', 'Both: 3° > 2° > 1° > CH₃', 'SN1: 3° > 2° > 1° > CH₃ · SN2: CH₃ > 1° > 2° > 3°'], 4,
        'SN1 goes through a carbocation, and a 3° carbocation is the most stable, so (CH₃)₃CBr reacts fastest by SN1. SN2 needs the nucleophile to attack from the back in one step, so the least crowded CH₃Br is fastest and the bulky 3° bromide is slowest.',
        halides),
      pic('One carbon short', 'Hexanamide, <b>CH₃CH₂CH₂CH₂CH₂CONH₂</b>, is warmed with <b>Br₂ and aqueous NaOH</b> (Hoffmann bromamide reaction). How many carbon atoms does the amine product have?', 5, [1, 8, 1, 'carbon atoms in the amine'],
        'The amide has 6 carbons. In the Hoffmann bromamide reaction the C=O carbon leaves as carbonate (Na₂CO₃), so the amine has one carbon fewer: 6 − 1 = 5. The product is pentan-1-amine, CH₃CH₂CH₂CH₂CH₂NH₂.',
        amide),
      chp('Aldol or Cannizzaro?', 'Each of four aldehydes is shaken with <b>dilute NaOH</b>. Which one undergoes <b>aldol condensation</b>?',
        ['HCHO (methanal)', 'C₆H₅CHO (benzaldehyde)', 'CH₃CHO (ethanal)', '(CH₃)₃CCHO (2,2-dimethylpropanal)'], 3,
        'Aldol condensation needs an α-hydrogen on the carbon next to the C=O group. Ethanal has 3 α-hydrogens, so two molecules join to give 3-hydroxybutanal (aldol). Methanal, benzaldehyde and 2,2-dimethylpropanal have no α-hydrogen, so with concentrated alkali they undergo the Cannizzaro reaction instead.',
        alpha),
      chp('Silver mirror', 'Two unlabelled bottles hold <b>propanal, CH₃CH₂CHO</b>, and <b>propanone, CH₃COCH₃</b>. Both are C₃H₆O. Which test tells them apart?',
        ['Tollens\' reagent: silver mirror with propanone only', '2,4-DNP: orange precipitate with propanal only', 'Tollens\' reagent: silver mirror with propanal only', 'Fehling\'s solution: red precipitate with propanone only'], 3,
        'Aldehydes are easily oxidised: propanal reduces Tollens\' reagent to metallic silver, which coats the tube as a mirror. Ketones such as propanone resist mild oxidising agents, so they give no silver mirror and no red Cu₂O with Fehling\'s solution. Both compounds have C=O, so both give an orange 2,4-DNP precipitate.',
        carbonyls),
      pic('Wurtz joins two', '1-Bromopropane, <b>CH₃CH₂CH₂Br</b>, is heated with <b>sodium in dry ether</b> (Wurtz reaction). How many carbon atoms does the alkane formed have?', 6, [1, 10, 1, 'carbon atoms in the alkane'],
        'The Wurtz reaction joins two alkyl groups: 2 CH₃CH₂CH₂Br + 2 Na → CH₃CH₂CH₂–CH₂CH₂CH₃ + 2 NaBr. Two propyl groups of 3 carbons each give 3 + 3 = 6 carbons: hexane.',
        wurtz) ]);
})();

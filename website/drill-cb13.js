// Exam Drill chapter: Group 13 Elements, the Boron family (AP Inter 1st year chemistry / JEE Main). Questions are generated from fact banks.
(function () {
  let nx = 1; const R = {};
  const f = h => R['f' + h] || (R['f' + h] = { h, k: 'cb13-' + h, x: nx++ });
  const wd = (k, L) => R['w' + k] || (R['w' + k] = { L, k: 'cb13-w-' + k, x: nx++ });

  // ---------- 1. oxidation state, inert pair effect ----------
  const OS1 = ['TlCl', 'Tl₂O', 'TlOH', 'Tl₂SO₄', 'TlNO₃'];
  const OS3 = ['BCl₃', 'AlCl₃', 'GaCl₃', 'InCl₃', 'Al₂O₃', 'B₂O₃', 'Ga₂O₃', 'TlCl₃', 'H₃BO₃'];

  // ---------- 2. names, formulas, uses ----------
  const CN = ['borax', 'orthoboric acid', 'metaboric acid', 'boron trioxide', 'diborane', 'borazine (inorganic benzene)', 'alumina', 'potash alum', 'sodium borohydride', 'lithium aluminium hydride', 'anhydrous aluminium chloride', 'boron'];
  const CF = ['Na₂B₄O₇·10H₂O', 'H₃BO₃', 'HBO₂', 'B₂O₃', 'B₂H₆', 'B₃N₃H₆', 'Al₂O₃', 'K₂SO₄·Al₂(SO₄)₃·24H₂O', 'NaBH₄', 'LiAlH₄', 'AlCl₃', 'B'];
  // uses: [compound index, use, compounds that must not appear as wrong options]
  const CU = [[0, 'used in the bead test for coloured metal ions', []], [1, 'used as a mild antiseptic', [0]], [7, 'used to purify (clear) drinking water', []],
    [9, 'used as a reducing agent in organic chemistry', [4, 8]], [10, 'used as a catalyst in Friedel–Crafts reactions', []], [11, 'used (as ¹⁰B) to absorb neutrons in nuclear reactors', []]];
  const CGRP = [[0, 1, 2, 3], [4, 5, 8, 9], [6, 7, 10], [11]];

  // ---------- 3. comparisons ----------
  // trap 0 = {rv}, 1 = middle member, 2 = {sx}
  const CMPR = [
    { p: 'strongest Lewis acid character', sp: ['BF₃', 'BCl₃', 'BBr₃', 'BI₃'], a: 3, wr: [[0, 0], [1, 1], [2, 1]], tr: 'Back-bonding from the halogen into the empty p orbital of B is strongest for small F and weakest for I. Lewis acid strength: BF₃ < BCl₃ < BBr₃ < BI₃.', rv: 'F is the most electronegative, but strong F→B back-bonding makes BF₃ the weakest Lewis acid.', sx: '' },
    { p: 'weakest Lewis acid character', sp: ['BF₃', 'BCl₃', 'BBr₃', 'BI₃'], a: 0, wr: [[3, 0], [1, 1], [2, 1]], tr: 'Back-bonding from the halogen into the empty p orbital of B is strongest for small F and weakest for I. Lewis acid strength: BF₃ < BCl₃ < BBr₃ < BI₃.', rv: 'Reversed: BI₃ has the weakest back-bonding, so it is the strongest Lewis acid.', sx: '' },
    { p: 'most acidic nature', sp: ['B₂O₃', 'Al₂O₃', 'Ga₂O₃', 'Tl₂O₃'], a: 0, wr: [[3, 0], [1, 2], [2, 1]], tr: 'Metallic character increases down group 13: B₂O₃ is acidic, Al₂O₃ and Ga₂O₃ are amphoteric, oxides of In and Tl are basic.', rv: 'Reversed: Tl is the most metallic, so its oxide is basic.', sx: 'Al₂O₃ is amphoteric, not acidic.' },
    { p: 'smallest atomic radius', sp: ['Al', 'Ga', 'In', 'Tl'], a: 1, wr: [[3, 0], [0, 2], [2, 1]], tr: 'Ga (135 pm) is smaller than Al (143 pm): its 3d¹⁰ electrons shield poorly, so the effective nuclear charge is higher.', rv: 'Tl is the largest of these.', sx: 'Al is above Ga, but Ga is smaller because of poor shielding by its 3d electrons.' },
    { p: 'lowest melting point', sp: ['B', 'Al', 'Ga', 'In'], a: 2, wr: [[0, 0], [1, 1], [3, 2]], tr: 'Ga melts at only about 303 K (it can melt in the hand). B has a very high melting point (about 2453 K).', rv: 'Reversed: B has the highest melting point (giant covalent structure).', sx: 'In melts at about 430 K, higher than Ga.' },
    { p: 'most stable +1 oxidation state', sp: ['Al', 'Ga', 'In', 'Tl'], a: 3, wr: [[0, 0], [1, 1], [2, 2]], tr: 'Inert pair effect: down the group the ns² pair takes less part in bonding, so +1 becomes more stable. For Tl, +1 (Tl⁺) is more stable than +3.', rv: 'Reversed: for Al the stable state is +3; +1 hardly matters.', sx: 'In shows +1, but +3 is still more stable for In. Only for Tl is +1 more stable.' },
    { p: 'highest first ionisation enthalpy', sp: ['B', 'Al', 'Ga', 'Tl'], a: 0, wr: [[3, 0], [1, 1], [2, 2]], tr: 'B is the smallest; its ionisation enthalpy (801 kJ mol⁻¹) is far above those of Al, Ga, In and Tl (about 560–590 kJ mol⁻¹).', rv: 'Tl rises a little (poor shielding by 4f and 5d electrons), but stays far below B.', sx: 'Ga is slightly above Al, but far below B.' }
  ];

  // ---------- 4. counting in diborane and boric acid ----------
  const CNT = [
    { p: 'bridging H atoms in B₂H₆', a: 2, wr: [[4, 0], [6, 1], [3, 2]] },
    { p: 'terminal H atoms in B₂H₆', a: 4, wr: [[2, 0], [6, 1], [3, 3]] },
    { p: '3-centre–2-electron (banana) bonds in B₂H₆', a: 2, wr: [[4, 4], [6, 1], [3, 2]] },
    { p: 'normal 2-centre–2-electron B–H bonds in B₂H₆', a: 4, wr: [[2, 5], [6, 1], [5, 3]] },
    { p: 'valence electrons in one B₂H₆ molecule', a: 12, wr: [[16, 6], [8, 7], [6, 7]] },
    { p: 'electrons holding one B–H–B bridge', a: 2, wr: [[3, 6], [4, 6], [6, 6]] },
    { p: 'H⁺ ions one H₃BO₃ molecule can give in water (its basicity)', a: 1, wr: [[3, 8], [2, 8], [0, 9]] }
  ];

  // ---------- 5. hybridisation ----------
  const HY = [['B', 'BF₃', 3], ['B', 'BCl₃', 3], ['B', 'H₃BO₃', 3], ['B', 'B₃N₃H₆', 3], ['B', 'B₂H₆', 4], ['B', '[BF₄]⁻', 4], ['B', '[BH₄]⁻', 4],
    ['B', '[B(OH)₄]⁻', 4], ['B', 'H₃N→BF₃', 4], ['Al', '[AlCl₄]⁻', 4], ['Al', 'Al₂Cl₆', 4], ['Al', '[Al(OH)₄]⁻', 4]];
  const HL = ['sp', 'sp²', 'sp³', 'sp³d'].map(h => f(h));

  // ---------- 6. acidic / amphoteric / basic ----------
  const NAT = [
    wd('acidic', { en: 'acidic', te: 'ఆమ్ల', ta: 'அமிலத்தன்மை', kn: 'ಆಮ್ಲೀಯ', ml: 'അമ്ലസ്വഭാവം' }),
    wd('amph', { en: 'amphoteric', te: 'ద్విస్వభావ (ఆంఫోటెరిక్)', ta: 'ஈரியல்பு (ஆம்போடெரிக்)', kn: 'ಉಭಯವರ್ತಿ (ಆಂಫೋಟೆರಿಕ್)', ml: 'ഉഭയസ്വഭാവം (ആംഫോടെറിക്)' }),
    wd('basic', { en: 'basic', te: 'క్షార', ta: 'காரத்தன்மை', kn: 'ಪ್ರತ್ಯಾಮ್ಲೀಯ', ml: 'ക്ഷാരസ്വഭാവം' }),
    wd('neutral', { en: 'neutral', te: 'తటస్థ', ta: 'நடுநிலை', kn: 'ತಟಸ್ಥ', ml: 'നിർവീര്യം' })
  ];
  const NB = [['B₂O₃', 0], ['H₃BO₃', 0], ['Al₂O₃', 1], ['Al(OH)₃', 1], ['Ga₂O₃', 1], ['Ga(OH)₃', 1], ['In₂O₃', 2], ['Tl₂O', 2], ['TlOH', 2]];

  const cb13 = [
    { id: 'cb131', type: 'mcq', make(r) {
        const one = r() < 0.6, A = one ? OS1 : OS3, B = one ? OS3 : OS1;
        const w = r.shuffle(B).slice(0, 3);
        return { v: { os: one ? '+1' : '+3', ot: one ? '+3' : '+1', o0: w[0], o1: w[1], o2: w[2] }, ans: f(r.pick(A)), wr: w.map((o, k) => [f(o), k]) };
      },
      T: { en: { q: 'In which of these compounds is the group 13 element in the <b>{os}</b> oxidation state?',
        s: 'Inert pair effect: down the group the ns² pair takes less part in bonding, so only Tl prefers +1 (Tl⁺ is more stable than Tl³⁺). B, Al, Ga and In compounds are normally +3. Answer: {ans}.',
        t: ['In {o0} the oxidation state is {ot}, not {os}.', 'In {o1} the oxidation state is {ot}, not {os}.', 'In {o2} the oxidation state is {ot}, not {os}.'] } } },

    { id: 'cb132', type: 'mcq', make(r) {
        const use = r() < 0.4, u = use ? r.int(0, CU.length - 1) : -1;
        const i = use ? CU[u][0] : r.int(0, CF.length - 2), ban = use ? CU[u][2] : [];
        const grp = CGRP.find(g => g.includes(i)), ok = j => j !== i && !ban.includes(j);
        let w = r.shuffle(grp.filter(ok));
        w = w.concat(r.shuffle(CF.map((x, j) => j).filter(j => ok(j) && !w.includes(j)))).slice(0, 3);
        return { v: { pI: use ? CF.length + u : i, nmI: i, n0I: w[0], n1I: w[1], n2I: w[2], exI: use ? 1 + u : 0 }, ans: f(CF[i]), wr: w.map((j, k) => [f(CF[j]), k]) };
      },
      T: { en: { w: { p: CN.map(n => 'What is the chemical formula of <b>' + n + '</b>?').concat(CU.map(u => 'Which substance is <b>' + u[1] + '</b>?')),
          nm: CN, n0: CN, n1: CN, n2: CN, ex: [''].concat(CU.map(u => 'It is ' + u[1] + '.')) },
        q: '{p}',
        s: '{nm} = {ans}. {ex}',
        t: ['That is the formula of {n0}.', 'That is the formula of {n1}.', 'That is the formula of {n2}.'] } } },

    { id: 'cb133', type: 'mcq', make(r) {
        const i = r.int(0, CMPR.length - 1), e = CMPR[i];
        return { v: { pI: i, trI: i, rvI: i, sxI: i }, ans: f(e.sp[e.a]), wr: e.wr.map(([j, t]) => [f(e.sp[j]), t]) };
      },
      T: { en: { w: { p: CMPR.map(e => e.p), tr: CMPR.map(e => e.tr), rv: CMPR.map(e => e.rv), sx: CMPR.map(e => e.sx) },
        q: 'Which of these has the <b>{p}</b>?',
        s: '{tr} Answer: {ans}.',
        t: ['{rv}', 'A middle member is not the extreme here; check the order in the solution.', '{sx}'] } } },

    { id: 'cb134', type: 'num', make(r) {
        const i = r.int(0, CNT.length - 1), e = CNT[i];
        return { v: { pI: i }, ans: e.a, wr: e.wr };
      },
      T: { en: { w: { p: CNT.map(e => e.p) },
        q: 'Find the number of <b>{p}</b>.',
        s: 'B₂H₆: each B has 2 terminal H (4 in all) in one plane; 2 H form B–H–B bridges above and below that plane. Each bridge is one 3-centre–2-electron bond. Valence electrons = 2 × 3 + 6 × 1 = 12. H₃BO₃ is a weak monobasic Lewis acid: B(OH)₃ + 2H₂O → [B(OH)₄]⁻ + H₃O⁺. Answer: {ans}.',
        t: ['Terminal and bridging H mixed up: 4 terminal H, 2 bridging H.', 'That counts all 6 H atoms of B₂H₆.', 'Each B–H–B bridge is one 3-centre bond; there are only 2 bridges.', 'B₂H₆ has no B–B bond; it is not H₃B–BH₃. Each B has 2 terminal H.', 'That is the number of normal 2-centre B–H bonds.', 'That is the number of 3-centre bridge bonds.', 'A 3-centre bond holds only 2 electrons, shared by 3 atoms.', 'Count all valence electrons: 2 × 3 (B) + 6 × 1 (H) = 12.', 'Boric acid does not give its own 3 H⁺; it accepts one OH⁻ from water, releasing one H⁺.', 'Boric acid is a weak acid, not neutral: it releases one H⁺ by accepting OH⁻.'] } } },

    { id: 'cb135', type: 'mcq', make(r) {
        const [c, sp, n] = r.pick(HY), a = n - 2;
        return { v: { c, sp, n }, ans: HL[a], wr: [0, 1, 2, 3].filter(j => j !== a).map(j => [HL[j], j]) };
      },
      T: { en: { q: 'What is the hybridisation of <b>{c}</b> in <b>{sp}</b>?',
        s: 'Count the electron pairs around {c} (σ bonds + lone pairs; a bridge bond or a donated pair counts as one). {c} in {sp} has {n} pairs → {ans}.',
        t: ['sp needs only 2 electron pairs around the central atom; {c} here has {n}.', 'Count the extra pair too (a donated lone pair or bridge bond): {n} pairs means sp³.', '{c} here has only 3 bond pairs and an empty p orbital, so it is sp², not sp³.', 'sp³d needs 5 electron pairs; {c} here has only {n}.'] } } },

    { id: 'cb136', type: 'mcq', make(r) {
        const [sp, a] = r.pick(NB);
        return { v: { sp }, ans: NAT[a], wr: [0, 1, 2, 3].filter(j => j !== a).map(j => [NAT[j], j]) };
      },
      T: { en: { q: 'What is the nature of <b>{sp}</b>?',
        s: 'Metallic character increases down group 13. Oxide and hydroxide of B are acidic (H₃BO₃ is a weak Lewis acid), those of Al and Ga are amphoteric (react with both acids and alkalis), those of In and Tl are basic. {sp}: {ans}.',
        t: ['Only boron, the non-metal of the group, gives an acidic oxide or hydroxide.', 'Amphoteric (reacting with both acids and alkalis) are only the oxides and hydroxides of Al and Ga.', 'Basic oxides and hydroxides come only at the bottom of the group (In, Tl).', 'Neutral oxides (like CO, NO, N₂O) react with neither acids nor alkalis; group 13 oxides are not neutral.'] } } }
  ];
  DR.add('cb13', { subj: 'chemistry', name: { en: 'Group 13: Boron Family' }, sub: { en: 'Inert pair effect, borax and boric acid, diborane, Lewis acidity, amphoteric Al₂O₃, uses' } }, cb13);
})();

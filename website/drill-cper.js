// Exam Drill chapter: Classification of Elements and Periodicity (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const W = (k, x, L) => ({ L, k, x });
  const BL = 'spdf';
  const pos = (P, G, b) => W('pos' + P + '-' + G + b, P * 1000 + G * 10 + BL.indexOf(b), {
    en: 'Period ' + P + ', group ' + G + ', ' + b + '-block', te: P + 'వ పీరియడ్, ' + G + 'వ గ్రూపు, ' + b + '-బ్లాక్',
    ta: P + '-ஆம் தொடர், ' + G + '-ஆம் தொகுதி, ' + b + '-தொகுப்பு', kn: P + 'ನೇ ಆವರ್ತ, ' + G + 'ನೇ ಗುಂಪು, ' + b + '-ಖಂಡ',
    ml: 'പീരിയഡ് ' + P + ', ഗ്രൂപ്പ് ' + G + ', ' + b + '-ബ്ലോക്ക്' });
  // [Z, symbol, configuration, period, group, block, d electrons]
  const PT = [
    [21, 'Sc', '[Ar] 3d¹ 4s²', 4, 3, 'd', 1], [22, 'Ti', '[Ar] 3d² 4s²', 4, 4, 'd', 2], [23, 'V', '[Ar] 3d³ 4s²', 4, 5, 'd', 3],
    [24, 'Cr', '[Ar] 3d⁵ 4s¹', 4, 6, 'd', 5], [25, 'Mn', '[Ar] 3d⁵ 4s²', 4, 7, 'd', 5], [26, 'Fe', '[Ar] 3d⁶ 4s²', 4, 8, 'd', 6],
    [27, 'Co', '[Ar] 3d⁷ 4s²', 4, 9, 'd', 7], [28, 'Ni', '[Ar] 3d⁸ 4s²', 4, 10, 'd', 8], [29, 'Cu', '[Ar] 3d¹⁰ 4s¹', 4, 11, 'd', 10],
    [30, 'Zn', '[Ar] 3d¹⁰ 4s²', 4, 12, 'd', 10], [40, 'Zr', '[Kr] 4d² 5s²', 5, 4, 'd', 2], [42, 'Mo', '[Kr] 4d⁵ 5s¹', 5, 6, 'd', 5],
    [47, 'Ag', '[Kr] 4d¹⁰ 5s¹', 5, 11, 'd', 10], [48, 'Cd', '[Kr] 4d¹⁰ 5s²', 5, 12, 'd', 10],
    [31, 'Ga', '[Ar] 3d¹⁰ 4s² 4p¹', 4, 13, 'p'], [32, 'Ge', '[Ar] 3d¹⁰ 4s² 4p²', 4, 14, 'p'], [33, 'As', '[Ar] 3d¹⁰ 4s² 4p³', 4, 15, 'p'],
    [34, 'Se', '[Ar] 3d¹⁰ 4s² 4p⁴', 4, 16, 'p'], [35, 'Br', '[Ar] 3d¹⁰ 4s² 4p⁵', 4, 17, 'p'], [49, 'In', '[Kr] 4d¹⁰ 5s² 5p¹', 5, 13, 'p'],
    [50, 'Sn', '[Kr] 4d¹⁰ 5s² 5p²', 5, 14, 'p'], [51, 'Sb', '[Kr] 4d¹⁰ 5s² 5p³', 5, 15, 'p'], [53, 'I', '[Kr] 4d¹⁰ 5s² 5p⁵', 5, 17, 'p']
  ];
  const ROOT = ['nil', 'un', 'bi', 'tri', 'quad', 'pent', 'hex', 'sept', 'oct', 'enn'];
  const iupac = Z => {
    const d = String(Z).split('').map(Number); // Z may be a digit string
    let nm = d.map(x => ROOT[x]).join('').replace('nnn', 'nn') + 'ium';
    nm = nm.replace(/iium$/, 'ium');
    const sym = d.map(x => ROOT[x][0]).join('');
    return { name: nm[0].toUpperCase() + nm.slice(1), sym: sym[0].toUpperCase() + sym.slice(1), roots: d.map(x => ROOT[x]).join(' + ') };
  };
  const sv = s => ({ h: s, k: 's' + s, x: s.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 1000003 });
  const ZOF = { Li: 3, Be: 4, B: 5, C: 6, N: 7, O: 8, F: 9, Ne: 10, Na: 11, Mg: 12, Al: 13, Si: 14, P: 15, S: 16, Cl: 17, K: 19, Ca: 20, Br: 35, I: 53, Cs: 55, Ba: 56 };
  const el = s => ({ h: s, k: 'e' + s, x: ZOF[s] });
  // [property index, answer, [[wrong, trap]...], data line]
  const TR = [
    [2, 'N', [['O', 0], ['C', 1], ['B', 1]], 'IE₁ (kJ mol⁻¹): N 1402 > O 1314 > C 1086 > B 801'],
    [2, 'Mg', [['Al', 0], ['Na', 1], ['K', 2]], 'IE₁ (kJ mol⁻¹): Mg 737 > Al 577 > Na 496 > K 419'],
    [2, 'P', [['S', 0], ['Si', 1], ['Al', 1]], 'IE₁ (kJ mol⁻¹): P 1012 > S 1000 > Si 786 > Al 577'],
    [2, 'Be', [['B', 0], ['Li', 1], ['Na', 2]], 'IE₁ (kJ mol⁻¹): Be 899 > B 801 > Li 520 > Na 496'],
    [2, 'N', [['O', 0], ['P', 2], ['S', 2]], 'IE₁ (kJ mol⁻¹): N 1402 > O 1314 > P 1012 > S 1000'],
    [3, 'Cs', [['K', 2], ['Ba', 1], ['Ca', 1]], 'IE₁ (kJ mol⁻¹): Cs 376 < K 419 < Ba 503 < Ca 590'],
    [3, 'Al', [['Mg', 0], ['Si', 1], ['P', 1]], 'IE₁ (kJ mol⁻¹): Al 577 < Mg 737 < Si 786 < P 1012'],
    [3, 'O', [['N', 0], ['F', 1], ['Ne', 4]], 'IE₁ (kJ mol⁻¹): O 1314 < N 1402 < F 1681 < Ne 2080'],
    [4, 'Cl', [['F', 3], ['Br', 2], ['I', 2]], 'ΔegH (kJ mol⁻¹): Cl −349, F −328, Br −325, I −295'],
    [4, 'Cl', [['F', 3], ['S', 1], ['O', 3]], 'ΔegH (kJ mol⁻¹): Cl −349, F −328, S −200, O −141'],
    [4, 'F', [['O', 1], ['C', 1], ['Ne', 4]], 'ΔegH (kJ mol⁻¹): F −328, O −141, C −122, Ne +116'],
    [5, 'F', [['O', 1], ['Cl', 5], ['Br', 2]], 'χ (Pauling): F 4.0 > O 3.5 > Cl 3.0 > Br 2.8'],
    [5, 'Cl', [['Br', 2], ['S', 1], ['P', 1]], 'χ (Pauling): Cl 3.0 > Br 2.8 > S 2.5 > P 2.1'],
    [5, 'O', [['S', 2], ['N', 1], ['C', 1]], 'χ (Pauling): O 3.5 > N 3.0 > C 2.5, S 2.5'],
    [0, 'K', [['Na', 2], ['Ca', 1], ['Mg', 1]], 'r (pm): K 231 > Ca 197 > Na 186 > Mg 160'],
    [0, 'Li', [['Be', 1], ['B', 1], ['C', 1]], 'r (pm): Li 152 > Be 111 > B 88 > C 77'],
    [1, 'Be', [['Li', 1], ['Mg', 2], ['Na', 2]], 'r (pm): Be 111 < Li 152 < Mg 160 < Na 186'],
    [1, 'F', [['O', 1], ['Cl', 2], ['N', 1]], 'r (pm): F 64 < O 66 < N 74 < Cl 99']
  ];
  const ISO = [
    [['N³⁻', 7, 3], ['O²⁻', 8, 2], ['F⁻', 9, 1], ['Na⁺', 11, 1], ['Mg²⁺', 12, 2], ['Al³⁺', 13, 3]],
    [['P³⁻', 15, 3], ['S²⁻', 16, 2], ['Cl⁻', 17, 1], ['K⁺', 19, 1], ['Ca²⁺', 20, 2]]
  ];
  const OXC = [
    W('w-acidic', 201, { en: 'acidic', te: 'ఆమ్ల', ta: 'அமிலத்தன்மை', kn: 'ಆಮ್ಲೀಯ', ml: 'അമ്ലസ്വഭാവം' }),
    W('w-basic', 202, { en: 'basic', te: 'క్షార', ta: 'காரத்தன்மை', kn: 'ಪ್ರತ್ಯಾಮ್ಲೀಯ', ml: 'ക്ഷാരസ്വഭാവം' }),
    W('w-ampho', 203, { en: 'amphoteric', te: 'ద్విస్వభావ (ఆంఫోటెరిక్)', ta: 'ஈரியல்பு', kn: 'ಉಭಯಧರ್ಮೀಯ', ml: 'ഉഭയസ്വഭാവം (ആംഫോട്ടെറിക്)' }),
    W('w-neutral', 204, { en: 'neutral', te: 'తటస్థ', ta: 'நடுநிலை', kn: 'ತಟಸ್ಥ', ml: 'നിർവീര്യം' })
  ];
  // oxide, character index (0 acidic, 1 basic, 2 amphoteric, 3 neutral)
  const OX = [['Na₂O', 1], ['K₂O', 1], ['MgO', 1], ['CaO', 1], ['Bi₂O₃', 1], ['BeO', 2], ['Al₂O₃', 2], ['Ga₂O₃', 2], ['ZnO', 2], ['SnO₂', 2], ['PbO', 2], ['As₂O₃', 2],
    ['B₂O₃', 0], ['CO₂', 0], ['SiO₂', 0], ['N₂O₅', 0], ['P₄O₁₀', 0], ['SO₃', 0], ['Cl₂O₇', 0], ['CO', 3], ['NO', 3], ['N₂O', 3]];

  DR.add('cper', { subj: 'chemistry', name: { en: 'Classification of Elements and Periodicity' }, sub: { en: 'Position from Z, IUPAC names, size, ionisation enthalpy, electron gain enthalpy, oxides' } }, [
    { id: 'cper1', type: 'mcq', make(r) {
        const [Z, sym, cfg, P, G, b, nd] = r.pick(PT);
        const wr = b === 'd' ? [[pos(P, nd, 'd'), 1], [pos(P - 1, G, 'd'), 2], [pos(P, G, 's'), 3]]
          : [[pos(P, G - 10, 'p'), 0], [pos(P - 1, G, 'p'), 2], [pos(P, G, 'd'), 3]];
        return { v: { Z, sym, cfg }, ans: pos(P, G, b), wr };
      },
      T: { en: { q: 'Where is the element with atomic number <b>Z = {Z}</b> placed in the long form of the periodic table?',
        s: 'Z = {Z} is {sym}: {cfg}. Answer: {ans}.',
        t: ['For the p-block, group = 10 + number of ns and np electrons.', 'For the d-block, group = number of (n − 1)d + ns electrons.', 'The period is the highest principal quantum number (outermost shell), not that of the inner d subshell.', 'The block is the subshell that receives the last (differentiating) electron.'] } } },

    { id: 'cper2', type: 'mcq', make(r) {
        for (;;) {
          const Z = r.int(102, 139); const s = String(Z), rev = s.split('').reverse().join('');
          if (s[0] === s[2]) continue;
          const a = iupac(Z), three = a.name.slice(0, 3), rv = iupac(rev).sym, nb = iupac(Z % 10 === 9 ? Z - 1 : Z + 1).sym;
          return { v: { Z, name: a.name, roots: a.roots }, ans: sv(a.sym), wr: [[sv(three), 0], [sv(rv), 1], [sv(nb), 2], [sv(iupac(Z - 1).sym), 2]] };
        }
      },
      T: { en: { q: 'What is the IUPAC temporary (systematic) symbol of the element with <b>Z = {Z}</b>?',
        s: 'Digit roots: {roots} → name {name}. Symbol = first letter of each root: {ans}.',
        t: ['The symbol uses the first letter of each digit root (one letter per digit), not the first three letters of the name.', 'Read the digits in order: hundreds, tens, then units.', 'Check each root: 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn.'] } } },

    { id: 'cper3', type: 'mcq', make(r) {
        const [p, a, wr, d] = r.pick(TR);
        return { v: { propI: p, d, s4: r.shuffle([a].concat(wr.map(w => w[0]))).join(', ') }, ans: el(a), wr: wr.map(([s, t]) => [el(s), t]) };
      },
      T: { en: { w: { prop: ['the largest atomic radius', 'the smallest atomic radius', 'the highest first ionisation enthalpy', 'the lowest first ionisation enthalpy', 'the most negative electron gain enthalpy', 'the highest electronegativity'] },
        q: 'Among <b>{s4}</b>, which has {prop}?',
        s: '{d}. Answer: {ans}.',
        t: ['Half-filled (N, P) and fully filled (Be, Mg) subshells are extra stable: N > O, P > S, Be > B, Mg > Al in ionisation enthalpy.', 'Across a period, nuclear charge rises: size falls, ionisation enthalpy and electronegativity rise, and electron gain enthalpy becomes more negative.', 'Down a group, atoms get bigger: ionisation enthalpy and electronegativity fall, and electron gain enthalpy becomes less negative (Cl is the exception, above F).', 'Small F and O repel an incoming electron: Cl and S have more negative electron gain enthalpy than F and O.', 'Noble gases have full shells: their ionisation enthalpy is the highest in the period and their electron gain enthalpy is positive.', 'Electronegativity is not electron gain enthalpy: F is the most electronegative element even though Cl has the more negative ΔegH.'] } } },

    { id: 'cper4', type: 'mcq', make(r) {
        const set = r.pick(ISO), ne = set === ISO[0] ? 10 : 18;
        for (;;) {
          const four = r.shuffle(set).slice(0, 4).sort((x, y) => x[1] - y[1]); // by Z: largest ion first
          const gt = r() < .5, sg = gt ? ' > ' : ' < ';
          const mk = arr => { const a = gt ? arr : arr.slice().reverse(); return { h: a.map(s => s[0]).join(sg), k: 'o' + a.map(s => s[1]).join('-') + sg, x: a.reduce((t, s) => t * 100 + s[1], 0) }; };
          const byQ = four.slice().sort((x, y) => (y[2] - x[2]) || (x[1] - y[1]));
          const sw = (i) => { const a = four.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; };
          const ans = mk(four);
          const wr = [[mk(four.slice().reverse()), 0], [mk(byQ), 1], [mk(sw(1)), 2], [mk(sw(0)), 2], [mk(sw(2)), 2]];
          if (new Set([ans.k].concat(wr.map(w => w[0].k))).size < 4) continue;
          return { v: { ne, zs: four.map(s => s[0] + ' (Z = ' + s[1] + ')').join(', ') }, ans, wr };
        }
      },
      T: { en: { q: 'These ions all have <b>{ne}</b> electrons. Which order of ionic radius is correct?',
        s: 'Same number of electrons, so more protons pull them closer. Nuclear charge: {zs}. Higher Z → smaller ion: {ans}.',
        t: ['Reversed: with the same electrons, the ion with more protons is the smallest.', 'Size is not set by the size of the charge: in an isoelectronic series, more protons → smaller ion.', 'Check by atomic number: each extra proton makes the ion smaller.'] } } },

    { id: 'cper5', type: 'num', make(r) {
        const k = r.int(1, 3), e = [r.pick([500, 580, 620, 740, 800])];
        for (let i = 1; i < 4; i++) e.push(Math.round(e[i - 1] * (i === k ? r.int(50, 80) / 10 : r.int(15, 22) / 10) / 10) * 10);
        return { v: { e1: e[0], e2: e[1], e3: e[2], e4: e[3], j: '₁₂₃₄₅'[k], i: '₁₂₃₄'[k - 1], k }, ans: k, wr: [[k + 1, 0], [4, 1]] };
      },
      T: { en: { q: 'Successive ionisation enthalpies of an element (kJ mol⁻¹): IE₁ = <b>{e1}</b>, IE₂ = <b>{e2}</b>, IE₃ = <b>{e3}</b>, IE₄ = <b>{e4}</b>. How many valence electrons does it have?',
        s: 'The big jump is from IE{i} to IE{j}: after {k} electrons, the next one comes from a stable inner (noble gas) shell. Valence electrons = {ans}.',
        t: ['The jump happens at the first inner-shell electron: count the IEs before the jump, not up to it.', 'Not all listed electrons are valence electrons: only those removed before the big jump.'] } } },

    { id: 'cper6', type: 'mcq', make(r) {
        const [f, c] = r.pick(OX);
        return { v: { f }, ans: OXC[c], wr: [0, 1, 2, 3].filter(i => i !== c).map(i => [OXC[i], i]) };
      },
      T: { en: { q: 'What is the nature of the oxide <b>{f}</b>?',
        s: 'Across a period oxides change from basic (metals) through amphoteric to acidic (non-metals); CO, NO, N₂O are neutral. {f} is {ans}.',
        t: ['Acidic oxides come from non-metals; but CO, NO and N₂O are neutral.', 'Basic oxides come from strongly metallic elements (groups 1 and 2 except Be, and heavy Bi).', 'Amphoteric oxides belong to borderline elements: BeO, Al₂O₃, Ga₂O₃, ZnO, SnO₂, PbO, As₂O₃.', 'Only a few oxides are neutral: CO, NO and N₂O.'] } } }
  ]);
})();

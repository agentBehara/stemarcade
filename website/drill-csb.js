// Exam Drill chapter: s-Block Elements (AP Inter 1st year chemistry / JEE Main). Questions are generated from fact banks.
(function () {
  // option registry: every formula / word gets one fixed key and a distinct number
  let nx = 1; const R = {};
  const f = h => R['f' + h] || (R['f' + h] = { h, k: 'csb-' + h, x: nx++ });
  const wd = (k, L) => R['w' + k] || (R['w' + k] = { L, k: 'csb-w-' + k, x: nx++ });
  const pickW = (r, pool, ans, n) => r.shuffle(pool.filter(j => j !== ans)).slice(0, n);

  // ---------- 1. flame colours ----------
  const COL = [
    wd('crimson', { en: 'crimson red', te: 'ముదురు ఎరుపు (క్రిమ్సన్)', ta: 'கருஞ்சிவப்பு', kn: 'ಕಡುಗೆಂಪು', ml: 'കടുംചുവപ്പ്' }),
    wd('yellow', { en: 'golden yellow', te: 'బంగారు పసుపు', ta: 'பொன் மஞ்சள்', kn: 'ಚಿನ್ನದ ಹಳದಿ', ml: 'സ്വർണമഞ്ഞ' }),
    wd('violet', { en: 'violet (lilac)', te: 'ఊదా (లేత ఊదా)', ta: 'ஊதா (இளஞ்சிவப்பு ஊதா)', kn: 'ನೇರಳೆ (ತಿಳಿ ನೇರಳೆ)', ml: 'വയലറ്റ് (ഇളം വയലറ്റ്)' }),
    wd('redviolet', { en: 'red-violet', te: 'ఎరుపు-ఊదా', ta: 'சிவப்பு-ஊதா', kn: 'ಕೆಂಪು-ನೇರಳೆ', ml: 'ചുവപ്പ്-വയലറ്റ്' }),
    wd('blue', { en: 'blue', te: 'నీలం', ta: 'நீலம்', kn: 'ನೀಲಿ', ml: 'നീല' }),
    wd('brick', { en: 'brick red', te: 'ఇటుక ఎరుపు', ta: 'செங்கல் சிவப்பு', kn: 'ಇಟ್ಟಿಗೆ ಕೆಂಪು', ml: 'ഇഷ്ടികച്ചുവപ്പ്' }),
    wd('apple', { en: 'apple green', te: 'ఆపిల్ ఆకుపచ్చ', ta: 'ஆப்பிள் பச்சை', kn: 'ಸೇಬು ಹಸಿರು', ml: 'ആപ്പിൾ പച്ച' }),
    wd('nocol', { en: 'no flame colour', te: 'జ్వాలకు రంగు ఇవ్వదు', ta: 'சுடருக்கு நிறம் தராது', kn: 'ಜ್ವಾಲೆಗೆ ಬಣ್ಣ ನೀಡುವುದಿಲ್ಲ', ml: 'ജ്വാലയ്ക്ക് നിറം നൽകുന്നില്ല' })
  ];
  const OWN = ['Li, Sr', 'Na', 'K', 'Rb', 'Cs', 'Ca', 'Ba'];
  const FL = [['Li', 0], ['Na', 1], ['K', 2], ['Rb', 3], ['Cs', 4], ['Ca', 5], ['Sr', 0], ['Ba', 6], ['Be', 7], ['Mg', 7]];

  // ---------- 2. important compounds ----------
  const CMP = ['Na₂CO₃·10H₂O', 'NaHCO₃', 'CaSO₄·½H₂O', 'CaSO₄·2H₂O', 'CaO', 'Ca(OH)₂', 'CaCO₃', 'NaOH', 'MgSO₄·7H₂O', 'Na₂CO₃', 'CaSO₄', 'KOH'];
  const CMPN = ['washing soda', 'baking soda', 'plaster of Paris', 'gypsum', 'quicklime', 'slaked lime', 'limestone', 'caustic soda', 'Epsom salt', 'soda ash', 'dead burnt plaster', 'caustic potash'];
  const CGRP = [[0, 1, 9, 7, 11], [2, 3, 10], [4, 5, 6], [8]];

  // ---------- 3. periodic trends ----------
  const G = { 1: ['Li', 'Na', 'K', 'Rb', 'Cs'], 2: ['Be', 'Mg', 'Ca', 'Sr', 'Ba'] };
  const ION = { 1: ['Li⁺', 'Na⁺', 'K⁺', 'Rb⁺', 'Cs⁺'], 2: ['Be²⁺', 'Mg²⁺', 'Ca²⁺', 'Sr²⁺', 'Ba²⁺'] };
  const TR = [
    { g: [1, 2], ion: 0, end: 4, p: 'largest atomic radius', tr: 'Atomic radius increases down a group as new shells are added.', rv: 'Reversed: the radius grows down the group, so the top element is the smallest.' },
    { g: [1, 2], ion: 0, end: 0, p: 'smallest atomic radius', tr: 'Atomic radius increases down a group as new shells are added.', rv: 'Reversed: the bottom element has the most shells, so it is the largest.' },
    { g: [1, 2], ion: 0, end: 0, p: 'highest first ionisation enthalpy', tr: 'Ionisation enthalpy decreases down a group: the outer electron is farther from the nucleus.', rv: 'Reversed: the bottom element loses its electron most easily (lowest ionisation enthalpy).' },
    { g: [1, 2], ion: 0, end: 4, p: 'lowest first ionisation enthalpy', tr: 'Ionisation enthalpy decreases down a group: the outer electron is farther from the nucleus.', rv: 'Reversed: the top element holds its electron most tightly (highest ionisation enthalpy).' },
    { g: [1, 2], ion: 1, end: 0, p: 'highest hydration enthalpy (magnitude)', tr: 'Hydration enthalpy decreases down the group as the ion gets bigger; the smallest ion is hydrated most.', rv: 'Reversed: the largest ion is hydrated least.' },
    { g: [1], ion: 1, end: 0, p: 'largest size of the hydrated ion in water', tr: 'Li⁺ is the smallest bare ion, so it holds the most water: hydrated size Li⁺ > Na⁺ > K⁺ > Rb⁺ > Cs⁺.', rv: 'Reversed: Cs⁺ is the largest bare ion but it is hydrated least, so its hydrated ion is the smallest.' },
    { g: [1], ion: 0, end: 0, p: 'strongest reducing power in water', tr: 'In water Li is the strongest reducing agent (most negative E°): the very large hydration enthalpy of small Li⁺ outweighs its high ionisation enthalpy.', rv: 'Cs has the lowest ionisation enthalpy, but in water Li wins because of its very large hydration enthalpy.' },
    { g: [2], ion: 0, end: 4, p: 'strongest reducing power in water', tr: 'In group 2, E° becomes more negative down the group, so reducing power increases: Ba is the strongest.', rv: 'Reversed: Be has the highest ionisation enthalpy and the least negative E°, so it is the weakest reducing agent.' },
    { g: [1], ion: 0, end: 0, p: 'highest melting point', tr: 'Metallic bonding weakens down group 1 as atoms get bigger, so the melting point falls: Li is highest.', rv: 'Reversed: Cs has the weakest metallic bonding and the lowest melting point.' }
  ];

  // ---------- 4. diagonal relationship ----------
  // [element, partner, same group, same period, other diagonal element, its partner, pair label]
  const DG = [['Li', 'Mg', 'Na', 'Be', 'Al', 'Be', 'Li–Mg'], ['Mg', 'Li', 'Be', 'Na', 'B', 'Si', 'Li–Mg'], ['Be', 'Al', 'Mg', 'B', 'Si', 'B', 'Be–Al'],
    ['Al', 'Be', 'B', 'Mg', 'Li', 'Mg', 'Be–Al'], ['B', 'Si', 'Al', 'C', 'Mg', 'Li', 'B–Si'], ['Si', 'B', 'C', 'Al', 'Be', 'Al', 'B–Si']];

  // ---------- 5. stability / solubility of compounds ----------
  const SET = {
    S: ['BeSO₄', 'MgSO₄', 'CaSO₄', 'SrSO₄', 'BaSO₄'], H: ['Be(OH)₂', 'Mg(OH)₂', 'Ca(OH)₂', 'Sr(OH)₂', 'Ba(OH)₂'], C: ['BeCO₃', 'MgCO₃', 'CaCO₃', 'SrCO₃', 'BaCO₃'],
    C1: ['Li₂CO₃', 'Na₂CO₃', 'K₂CO₃', 'Rb₂CO₃', 'Cs₂CO₃'], H1: ['LiOH', 'NaOH', 'KOH', 'RbOH', 'CsOH']
  };
  const CT = [
    { s: 'S', end: 0, p: 'most soluble in water', tr: 'Solubility of group 2 sulphates decreases down the group: hydration enthalpy falls faster than lattice enthalpy.', rv: 'Reversed: BaSO₄ is almost insoluble.' },
    { s: 'S', end: 4, p: 'least soluble in water', tr: 'Solubility of group 2 sulphates decreases down the group: hydration enthalpy falls faster than lattice enthalpy.', rv: 'Reversed: BeSO₄ and MgSO₄ dissolve readily (small, highly hydrated ions).' },
    { s: 'H', end: 4, p: 'most soluble in water', tr: 'Solubility of group 2 hydroxides increases down the group: lattice enthalpy falls faster than hydration enthalpy.', rv: 'Reversed: Be(OH)₂ and Mg(OH)₂ are almost insoluble.' },
    { s: 'H', end: 0, p: 'least soluble in water', tr: 'Solubility of group 2 hydroxides increases down the group: lattice enthalpy falls faster than hydration enthalpy.', rv: 'Reversed: Ba(OH)₂ is the most soluble of them.' },
    { s: 'C', end: 4, p: 'most stable to heat', tr: 'Thermal stability of carbonates increases down the group: a bigger cation polarises the CO₃²⁻ ion less.', rv: 'Reversed: BeCO₃ is the least stable (small Be²⁺ polarises CO₃²⁻ strongly).' },
    { s: 'C', end: 0, p: 'least stable to heat', tr: 'Thermal stability of carbonates increases down the group: a bigger cation polarises the CO₃²⁻ ion less.', rv: 'Reversed: BaCO₃ needs the highest temperature to decompose.' },
    { s: 'H', end: 4, p: 'strongest base', tr: 'Basic strength of group 2 hydroxides increases down the group; Be(OH)₂ is amphoteric.', rv: 'Reversed: Be(OH)₂ is amphoteric, the weakest base.' },
    { s: 'C1', end: 0, p: 'least stable to heat', tr: 'Only Li₂CO₃ decomposes easily on heating (Li₂CO₃ → Li₂O + CO₂): small Li⁺ polarises CO₃²⁻. Stability increases down group 1.', rv: 'Reversed: Cs₂CO₃ is the most stable.' },
    { s: 'H1', end: 4, p: 'strongest base', tr: 'Basic strength of alkali metal hydroxides increases down the group: CsOH is the strongest.', rv: 'Reversed: LiOH is the weakest base of group 1.' }
  ];

  // ---------- 6. burning in O₂ / N₂ ----------
  // [metal, gas, answer, [[wrong, trap]...], explanation index, ion charge]
  const OX = M => [M + '₂O', M + '₂O₂', M + 'O₂', M + 'O'];
  const BN = [['Li', 'O₂', 0, 0], ['Na', 'O₂', 1, 1], ['K', 'O₂', 2, 2], ['Rb', 'O₂', 2, 2], ['Cs', 'O₂', 2, 2]]
    .map(([M, g, a, e]) => [M, g, OX(M)[a], OX(M).map((o, i) => [o, i]).filter(o => o[1] !== a), e, '⁺'])
    .concat([['Li', 'N₂', 'Li₃N', [['LiN', 4], ['Li₃N₂', 4], ['LiN₃', 5]], 3, '⁺'],
      ['Mg', 'N₂', 'Mg₃N₂', [['Mg₃N', 4], ['Mg₂N₃', 4], ['Mg(N₃)₂', 5]], 4, '²⁺'],
      ['Ca', 'N₂', 'Ca₃N₂', [['Ca₃N', 4], ['CaN', 4], ['Ca(N₃)₂', 5]], 4, '²⁺']]);

  const csb = [
    { id: 'csb1', type: 'mcq', make(r) {
        const i = r.int(0, FL.length - 1), [el, c] = FL[i];
        const w = pickW(r, [0, 1, 2, 3, 4, 5, 6], c, 3);
        return { v: { el, e0: OWN[w[0]], e1: OWN[w[1]], e2: OWN[w[2]], sxI: c === 7 ? 1 : 0 }, ans: COL[c], wr: w.map((j, k) => [COL[j], k]) };
      },
      T: { en: { w: { sx: ['Heat of the flame excites the outer electron; when it falls back, visible light is given out.', 'Be and Mg are small with high ionisation enthalpy: flame energy cannot excite their electrons.'] },
        q: 'What colour do salts of <b>{el}</b> give to a Bunsen flame?',
        s: '{sx} {el}: {ans}.',
        t: ['That is the flame colour of {e0}.', 'That is the flame colour of {e1}.', 'That is the flame colour of {e2}.'] } } },

    { id: 'csb2', type: 'mcq', make(r) {
        const i = r.int(0, CMP.length - 1), grp = CGRP.find(g => g.includes(i));
        let w = r.shuffle(grp.filter(j => j !== i));
        w = w.concat(r.shuffle(CMP.map((x, j) => j).filter(j => j !== i && !w.includes(j)))).slice(0, 3);
        return { v: { nmI: i, n0I: w[0], n1I: w[1], n2I: w[2] }, ans: f(CMP[i]), wr: w.map((j, k) => [f(CMP[j]), k]) };
      },
      T: { en: { w: { nm: CMPN, n0: CMPN, n1: CMPN, n2: CMPN },
        q: 'What is the chemical formula of <b>{nm}</b>?',
        s: '{nm} = {ans}.',
        t: ['That is the formula of {n0}.', 'That is the formula of {n1}.', 'That is the formula of {n2}.'] } } },

    { id: 'csb3', type: 'mcq', make(r) {
        const i = r.int(0, TR.length - 1), e = TR[i], g = r.pick(e.g), L = (e.ion ? ION : G)[g], opp = 4 - e.end;
        const w = pickW(r, [0, 1, 2, 3, 4], e.end, 3);
        return { v: { pI: i, trI: i, rvI: i }, ans: f(L[e.end]), wr: w.map(j => [f(L[j]), j === opp ? 0 : 1]) };
      },
      T: { en: { w: { p: TR.map(e => e.p), tr: TR.map(e => e.tr), rv: TR.map(e => e.rv) },
        q: 'Which of these has the <b>{p}</b>?',
        s: '{tr} Answer: {ans}.',
        t: ['{rv}', 'A middle member of the group cannot have the extreme value; the trend runs steadily down the group.'] } } },

    { id: 'csb4', type: 'mcq', make(r) {
        const [X, a, b, c, d, e, pair] = r.pick(DG);
        return { v: { X, a: b, b: c, c: d, d: e, pair }, ans: f(a), wr: [[f(b), 0], [f(c), 1], [f(d), 2]] };
      },
      T: { en: { q: 'Which element shows a <b>diagonal relationship</b> with <b>{X}</b>?',
        s: '{X} and {ans} sit diagonally ({pair}): one period down and one group across. Their charge/radius ratio (polarising power) is similar, so their properties are alike.',
        t: ['{a} is in the same group as {X}. A diagonal partner is one period lower and one group to the right (or the reverse).', '{b} is in the same period as {X}, not diagonal to it.', '{c} is the diagonal partner of {d}, not of {X}.'] } } },

    { id: 'csb5', type: 'mcq', make(r) {
        const i = r.int(0, CT.length - 1), e = CT[i], L = SET[e.s], opp = 4 - e.end;
        const w = pickW(r, [0, 1, 2, 3, 4], e.end, 3);
        return { v: { pI: i, trI: i, rvI: i }, ans: f(L[e.end]), wr: w.map(j => [f(L[j]), j === opp ? 0 : 1]) };
      },
      T: { en: { w: { p: CT.map(e => e.p), tr: CT.map(e => e.tr), rv: CT.map(e => e.rv) },
        q: 'Which of these compounds is the <b>{p}</b>?',
        s: '{tr} Answer: {ans}.',
        t: ['{rv}', 'A middle member of the group cannot have the extreme value; the trend runs steadily down the group.'] } } },

    { id: 'csb6', type: 'mcq', make(r) {
        const [M, gas, a, wr, e, c] = r.pick(BN);
        return { v: { M, gas, c, exI: e }, ans: f(a), wr: wr.map(([o, t]) => [f(o), t]) };
      },
      T: { en: { w: { ex: ['Small Li⁺ stabilises only the small oxide ion: 4Li + O₂ → 2Li₂O.', 'Sodium forms the peroxide: 2Na + O₂ → Na₂O₂.', 'Large K⁺, Rb⁺ and Cs⁺ ions stabilise the large superoxide ion O₂⁻: M + O₂ → MO₂.', 'Li is the only alkali metal that combines directly with N₂ (like Mg, its diagonal partner): 6Li + N₂ → 2Li₃N.', 'Group 2 metals burn in N₂ to give nitrides: 3M + N₂ → M₃N₂.'] },
        q: '<b>{M}</b> is heated in excess <b>{gas}</b>. What is the main product?',
        s: '{ex} Product: {ans}.',
        t: ['Only Li gives mainly the normal oxide (M₂O) in excess oxygen.', 'Only Na gives mainly the peroxide (M₂O₂).', 'Only K, Rb and Cs give superoxides (MO₂): their large cations stabilise the large O₂⁻ ion.', 'Alkali metals form M⁺ ions, so a formula MO cannot be right.', 'Balance the charges: nitride is N³⁻ and {M} forms {M}{c} ions.', 'N₃⁻ is the azide ion; heating the metal in N₂ gives the nitride ion N³⁻.'] } } }
  ];
  DR.add('csb', { subj: 'chemistry', name: { en: 's-Block Elements' }, sub: { en: 'Trends, flame colours, anomalous Li and Be, diagonal relationship, important compounds' } }, csb);
})();

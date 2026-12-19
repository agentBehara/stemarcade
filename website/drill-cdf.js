// Exam Drill chapter: d- and f-Block Elements (AP Inter 2nd year chemistry / JEE Main). Original problems, fresh ions each time.
(function () {
  const N = DR.n;
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const SUP = { '+': '⁺', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  const sup = s => String(s).split('').map(c => SUP[c] || c).join('');
  // 3d metals: symbol, Z, neutral 3d count, neutral 4s count
  const M = { Sc: [21, 1, 2], Ti: [22, 2, 2], V: [23, 3, 2], Cr: [24, 5, 1], Mn: [25, 5, 2], Fe: [26, 6, 2], Co: [27, 7, 2], Ni: [28, 8, 2], Cu: [29, 10, 1], Zn: [30, 10, 2] };
  const unp = d => (d <= 5 ? d : 10 - d);
  const ion = (el, q) => el + (q === 1 ? '⁺' : sup(q) + '⁺');
  const cfg = (d, s) => '3d<sup>' + d + '</sup>' + (s ? ' 4s<sup>' + s + '</sup>' : '');
  // ion data: d electrons, neutral config, unpaired if electrons were (wrongly) taken from 3d first
  const info = (el, q) => {
    const [Z, a, b] = M[el], d = Z - 18 - q;
    const wd = a - q; // electrons removed from 3d first, 4s kept
    return { el, q, Z, d, n: unp(d), c0: cfg(a, b), c1: cfg(d, 0), nw: wd >= 0 ? unp(wd) + (b === 1 ? 1 : 0) : -1, n0: unp(a) + (b === 1 ? 1 : 0), ion: ion(el, q) };
  };
  const PARA = [['Ti', 3], ['Ti', 2], ['V', 3], ['V', 2], ['V', 4], ['Cr', 3], ['Cr', 2], ['Mn', 2], ['Mn', 3], ['Fe', 2], ['Fe', 3], ['Co', 2], ['Co', 3], ['Ni', 2], ['Cu', 2]];
  const mu = n => Math.round(Math.sqrt(n * (n + 2)) * 100) / 100;

  // colour / magnetism
  const NONE = [['Sc', 3], ['Ti', 4], ['Zn', 2], ['Cu', 1]];
  const SOME = [['Ti', 3], ['V', 3], ['Cr', 3], ['Mn', 2], ['Fe', 2], ['Fe', 3], ['Co', 2], ['Ni', 2], ['Cu', 2]];

  // oxo compounds: formula, metal, K (or Na) count, metal atoms, O atoms, charge
  const OX = [['KMnO₄', 'Mn', 1, 1, 4, 0], ['K₂MnO₄', 'Mn', 2, 1, 4, 0], ['MnO₂', 'Mn', 0, 1, 2, 0], ['Mn₂O₇', 'Mn', 0, 2, 7, 0], ['MnO₄⁻', 'Mn', 0, 1, 4, -1],
    ['MnO₄²⁻', 'Mn', 0, 1, 4, -2], ['K₂Cr₂O₇', 'Cr', 2, 2, 7, 0], ['K₂CrO₄', 'Cr', 2, 1, 4, 0], ['Cr₂O₃', 'Cr', 0, 2, 3, 0], ['Cr₂O₇²⁻', 'Cr', 0, 2, 7, -2],
    ['CrO₄²⁻', 'Cr', 0, 1, 4, -2], ['V₂O₅', 'V', 0, 2, 5, 0], ['VO²⁺', 'V', 0, 1, 1, 2], ['OsO₄', 'Os', 0, 1, 4, 0], ['Fe₂O₃', 'Fe', 0, 2, 3, 0], ['Cu₂O', 'Cu', 0, 2, 1, 0], ['TiO₂', 'Ti', 0, 1, 2, 0]];
  const sg = x => (x < 0 ? '−' + (-x) : '+' + x);

  // redox: oxidants [formula, electrons per formula unit, product note], reductants [formula, product, electrons]
  const OXI = [['KMnO₄', 5], ['K₂Cr₂O₇', 6]];
  const RED = [['Fe²⁺', 'Fe³⁺', 1], ['C₂O₄²⁻', 'CO₂', 2], ['I⁻', 'I₂', 1], ['Sn²⁺', 'Sn⁴⁺', 2], ['SO₃²⁻', 'SO₄²⁻', 2], ['NO₂⁻', 'NO₃⁻', 2]];
  const AM = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1, 1.2, 1.5, 2, 2.5, 3, 5, 6];
  const clean = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;

  const LN = ['La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'];
  const PAIR_OK = ['Zr, Hf', 'Nb, Ta', 'Mo, W'], PAIR_NO = ['Ti, Zr', 'V, Nb', 'Cr, Mo', 'Sc, Y'];

  const W6 = {
    qq: ['Which of these ions has the largest radius?', 'Which of these ions has the smallest radius?', 'Which of these hydroxides is the most basic?', 'Which of these hydroxides is the least basic?',
      'Which pair of elements has almost the same atomic radius?', 'The highest oxidation state shown by actinoids (for example Np and Pu) is'],
    ta: ['Ln³⁺ radius falls from La³⁺ to Lu³⁺ (lanthanoid contraction), so the lightest ion is the largest.', 'Ln³⁺ radius falls from La³⁺ to Lu³⁺ (lanthanoid contraction), so the heaviest ion is the smallest.',
      'Basicity falls from La(OH)₃ to Lu(OH)₃ as Ln³⁺ gets smaller, so the lightest is the most basic.', 'Basicity falls from La(OH)₃ to Lu(OH)₃ as Ln³⁺ gets smaller, so the heaviest is the least basic.',
      'This is a 3d–4d pair: the 4d atom is clearly larger. Only 4d–5d pairs such as Zr–Hf are nearly equal.', '+3 is the most common oxidation state of actinoids, not the highest.'],
    tb: ['The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.', 'The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.',
      'The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.', 'The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.',
      'This is a 3d–4d pair: the 4d atom is clearly larger. Only 4d–5d pairs such as Zr–Hf are nearly equal.', '+6 is the highest state of uranium; Np and Pu go up to +7.'],
    tc: ['The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.', 'The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.',
      'The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.', 'The change with atomic number is steady, so the answer is the first or last of the four, never a middle one.',
      'This is a 3d–4d pair: the 4d atom is clearly larger. Only 4d–5d pairs such as Zr–Hf are nearly equal.', '+8 is shown by Os in OsO₄ (a d-block element), not by actinoids.'],
    ss: ['Lanthanoid contraction: 4f electrons shield poorly, so Ln³⁺ radius decreases steadily from La³⁺ to Lu³⁺.', 'Lanthanoid contraction: 4f electrons shield poorly, so Ln³⁺ radius decreases steadily from La³⁺ to Lu³⁺.',
      'As Ln³⁺ gets smaller the Ln–OH bond becomes more covalent, so basicity decreases from La(OH)₃ to Lu(OH)₃.', 'As Ln³⁺ gets smaller the Ln–OH bond becomes more covalent, so basicity decreases from La(OH)₃ to Lu(OH)₃.',
      'Lanthanoid contraction cancels the expected increase in size from 4d to 5d, so Zr–Hf, Nb–Ta and Mo–W have nearly equal radii.', 'Actinoids show many oxidation states; Np and Pu reach +7, though +3 is the most common.']
  };

  DR.add('cdf', { subj: 'chemistry', name: { en: 'd- and f-Block Elements' }, sub: { en: 'Ion configurations, unpaired electrons, spin-only moment, colour, oxidation states, KMnO₄ and K₂Cr₂O₇, lanthanoid contraction, actinoids' } }, [
    { id: 'cdf1', type: 'num', make(r) {
        const I = info(...r.pick(PARA));
        return { v: { ion: I.ion, el: I.el, Z: I.Z, q: I.q, c0: I.c0, c1: I.c1 }, ans: I.n, wr: [[I.d, 0], [I.nw >= 0 ? I.nw : I.n0, 1], [I.n0, 2]] };
      },
      T: { en: { q: 'How many unpaired electrons are present in the gaseous <b>{ion}</b> ion? (Z of {el} = {Z})',
        s: '{el}: [Ar] {c0}. To form {ion}, remove {q} electrons, 4s first: [Ar] {c1}. By Hund’s rule the unpaired electrons = {ans}.',
        t: ['You counted every d electron as unpaired; beyond d⁵ they start to pair.', 'Electrons leave 4s before 3d when the ion forms.', 'That is the neutral atom; first remove {q} electrons.'] } } },

    { id: 'cdf2', type: 'num', unit: 'BM', make(r) {
        const I = info(...r.pick(PARA));
        return { v: { ion: I.ion, el: I.el, Z: I.Z, c1: I.c1, n: I.n, nn: I.n * (I.n + 2), d: I.d }, ans: mu(I.n),
          wr: [[mu(I.d), 0], [I.nw >= 0 ? mu(I.nw) : mu(I.n0), 1], [I.n * (I.n + 2), 2]] };
      },
      T: { en: { q: 'Find the spin-only magnetic moment (in BM) of the gaseous <b>{ion}</b> ion. (Z of {el} = {Z})',
        s: '{ion}: [Ar] {c1}, so n = {n} unpaired electrons. μ = √(n(n + 2)) = √{nn} ≈ {ans} BM.',
        t: ['You took all {d} d electrons as unpaired; beyond d⁵ they pair up.', 'Electrons leave 4s before 3d; you removed them from 3d.', 'You forgot the square root: μ = √(n(n + 2)).'] } } },

    { id: 'cdf3', type: 'mcq', make(r) {
        const m = r.int(0, 3), clear = m < 2; // 0 colourless, 1 diamagnetic, 2 coloured, 3 paramagnetic
        const A = clear ? NONE : SOME, B = clear ? SOME : NONE;
        const a = info(...r.pick(A)), ws = r.shuffle(B).slice(0, 3).map(x => info(...x));
        const e = I => (I.n === 0 ? 0 : 1);
        return { v: { propI: m, cA: I0(a), eAI: e(a), o0: ws[0].ion, o1: ws[1].ion, o2: ws[2].ion, c0: I0(ws[0]), c1: I0(ws[1]), c2: I0(ws[2]), e0I: e(ws[0]), e1I: e(ws[1]), e2I: e(ws[2]) },
          ans: V(a.ion), wr: ws.map((x, k) => [V(x.ion), k]) };
        function I0(I) { return '3d<sup>' + I.d + '</sup>'; }
      },
      T: { en: { w: { prop: ['colourless', 'diamagnetic', 'coloured', 'paramagnetic'],
          eA: ['it has no unpaired d electrons, so there is no d–d transition: colourless and diamagnetic', 'it has unpaired 3d electrons, so d–d transitions make it coloured, and it is paramagnetic'],
          e0: ['it has no unpaired d electrons, so there is no d–d transition: colourless and diamagnetic', 'it has unpaired 3d electrons, so d–d transitions make it coloured, and it is paramagnetic'],
          e1: ['it has no unpaired d electrons, so there is no d–d transition: colourless and diamagnetic', 'it has unpaired 3d electrons, so d–d transitions make it coloured, and it is paramagnetic'],
          e2: ['it has no unpaired d electrons, so there is no d–d transition: colourless and diamagnetic', 'it has unpaired 3d electrons, so d–d transitions make it coloured, and it is paramagnetic'] },
        q: 'Which of these ions is <b>{prop}</b>?',
        s: '{ans} ({cA}): {eA}.',
        t: ['{o0} ({c0}): {e0}.', '{o1} ({c1}): {e1}.', '{o2} ({c2}): {e2}.'] } } },

    { id: 'cdf4', type: 'num', make(r) {
        const [f, el, k, m, o, c] = r.pick(OX);
        const x = (c + 2 * o - k) / m;
        const parts = (k ? k + '(+1) + ' : '') + (m > 1 ? m + 'x' : 'x') + ' + ' + o + '(−2) = ' + (c ? sg(c) : '0');
        const t2 = c ? (2 * o - k) / m : (c + o - k) / m;
        return { v: { f, el, m, eq: parts, wI: c ? 1 : 0 }, ans: x, wr: [[(c + 2 * o) / m, 0], [c + 2 * o - k, 1], [t2, 2]] };
      },
      T: { en: { w: { w: ['Oxygen is −2 in these oxides, not −1.', 'The sum of oxidation numbers must equal the charge on the ion, not 0.'] },
        q: 'What is the oxidation state of {el} in <b>{f}</b>?',
        s: 'Let the oxidation state be x: {eq}. So x = +{ans}.',
        t: ['You left out K (+1 each).', 'That is the total for all the {el} atoms; divide by {m}.', '{w}'] } } },

    { id: 'cdf5', type: 'num', make(r) {
        for (let k = 0; k < 200; k++) {
          const oi = r.int(0, 1), [ox, nO] = OXI[oi], [red, prod, nR] = r.pick(RED), dir = r.int(0, 1), a = r.pick(AM);
          const ans = dir ? a * nR / nO : a * nO / nR;
          if (!clean(ans) || ans > 40) continue;
          const t0 = dir ? a * nR / 3 : a * 3 / nR, t1 = dir ? a / nO : a * nO, t2 = dir ? a * nO / nR : a * nR / nO;
          return { v: { a: N(a), X: dir ? red : ox, Y: dir ? ox : red, ox, red, prod, nO, nR, woI: oi,
              calc: dir ? N(a) + ' × ' + nR + ' ⁄ ' + nO : N(a) + ' × ' + nO + ' ⁄ ' + nR, oxc: oi ? '2 Cr: +6 → +3' : 'Mn: +7 → +2' },
            ans, wr: [[t0, 0], [t1, 1], [t2, 2]] };
        }
      },
      T: { en: { w: { wo: ['In acid KMnO₄ takes 5 electrons (Mn +7 → +2); 3 is for neutral medium (MnO₂).', 'K₂Cr₂O₇ has two Cr atoms, each gaining 3 electrons: 6 in all.'] },
        q: 'In acidic medium, <b>{a} mol</b> of {X} reacts completely with {Y} ({red} → {prod}). How many moles of {Y} react?',
        s: 'Each {ox} gains {nO} electrons ({oxc}); each {red} loses {nR}. Equate moles × electrons on both sides: {calc} = {ans} mol.',
        t: ['{wo}', 'Each {red} → {prod} gives {nR} electrons, not 1.', 'The ratio is upside down: moles × electrons must be equal on both sides.'] } } },

    { id: 'cdf6', type: 'mcq', make(r) {
        const m = r.int(0, 5), base = { qqI: m, taI: m, tbI: m, tcI: m, ssI: m };
        if (m < 4) {
          const z = r.shuffle(LN.map((_, i) => i)).slice(0, 4).sort((p, q) => p - q);
          const lab = i => V(LN[i] + (m < 2 ? '³⁺' : '(OH)₃'));
          const big = m === 0 || m === 2; // answer is the lightest
          const a = big ? z[0] : z[3], far = big ? z[3] : z[0];
          return { v: base, ans: lab(a), wr: [[lab(far), 0], [lab(z[1]), 1], [lab(z[2]), 2]] };
        }
        if (m === 4) { const w = r.shuffle(PAIR_NO).slice(0, 3); return { v: base, ans: V(r.pick(PAIR_OK)), wr: w.map((p, k) => [V(p), k]) }; }
        return { v: base, ans: V('+7'), wr: [[V('+3'), 0], [V('+6'), 1], [V('+8'), 2]] };
      },
      T: { en: { w: W6, q: '{qq}', s: '{ss} Answer: {ans}.', t: ['{ta}', '{tb}', '{tc}'] } } }
  ]);
})();

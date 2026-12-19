// Exam Drill chapter: Stoichiometry and Redox (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const rd = x => Math.round(x * 100) / 100;
  const dist = a => new Set(a.map(x => Math.round(x * 1000))).size === a.length;
  const AM = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56 };
  const SUB = s => String(s).replace(/[0-9]/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const fml = o => o.map(([e, c]) => e + (c > 1 ? SUB(c) : '')).join('');
  const mass = o => o.reduce((s, [e, c]) => s + AM[e] * c, 0);
  // a number of the form m × 10^e (input in units of 10^23)
  const sci = v => {
    let e = 23; while (v >= 10) { v /= 10; e++; } while (v < 1) { v *= 10; e--; }
    const m = Math.round(v * 1000) / 1000;
    return { h: String(m) + ' × 10<sup>' + e + '</sup>', k: 's' + m + 'e' + e, x: m * Math.pow(10, e - 23) };
  };
  const sig3 = x => { const p = +x.toPrecision(3); return { h: String(p), k: 'c' + p, x: p }; };
  // oxidation number with a sign: +6, −3, +8/3, 0
  const onv = x => {
    let h;
    if (Math.abs(x) < 1e-9) h = '0';
    else {
      const d = [1, 2, 3, 4].find(d => Math.abs(x * d - Math.round(x * d)) < 1e-9);
      h = (x > 0 ? '+' : '') + DR.fr(Math.round(x * d), d).h;
    }
    return { h, k: 'on' + Math.round(x * 1200), x };
  };

  // csto2: molecular formulas (element, count) with molar mass
  const MF = [
    [['C', 6], ['H', 12], ['O', 6]], [['C', 6], ['H', 6]], [['C', 2], ['H', 6]], [['C', 4], ['H', 10]],
    [['C', 2], ['H', 4]], [['C', 6], ['H', 12]], [['C', 2], ['H', 4], ['O', 2]], [['C', 3], ['H', 6], ['O', 3]],
    [['C', 4], ['H', 8], ['O', 2]], [['N', 2], ['O', 4]], [['H', 2], ['O', 2]], [['C', 2], ['H', 2], ['O', 4]],
    [['C', 2], ['H', 2]], [['C', 8], ['H', 8]], [['C', 3], ['H', 6]], [['C', 4], ['H', 4], ['O', 4]]
  ];

  // csto3: reactions [reactant A, coef, molar mass], [B ...], [product ...]
  const RX = [
    [['N₂', 1, 28], ['H₂', 3, 2], ['NH₃', 2, 17], 'N₂ + 3H₂ → 2NH₃'],
    [['H₂', 2, 2], ['O₂', 1, 32], ['H₂O', 2, 18], '2H₂ + O₂ → 2H₂O'],
    [['CH₄', 1, 16], ['O₂', 2, 32], ['CO₂', 1, 44], 'CH₄ + 2O₂ → CO₂ + 2H₂O'],
    [['Mg', 2, 24], ['O₂', 1, 32], ['MgO', 2, 40], '2Mg + O₂ → 2MgO'],
    [['Al', 4, 27], ['O₂', 3, 32], ['Al₂O₃', 2, 102], '4Al + 3O₂ → 2Al₂O₃'],
    [['Na', 2, 23], ['Cl₂', 1, 71], ['NaCl', 2, 58.5], '2Na + Cl₂ → 2NaCl'],
    [['Al', 2, 27], ['Cl₂', 3, 71], ['AlCl₃', 2, 133.5], '2Al + 3Cl₂ → 2AlCl₃'],
    [['SO₂', 2, 64], ['O₂', 1, 32], ['SO₃', 2, 80], '2SO₂ + O₂ → 2SO₃'],
    [['C', 2, 12], ['O₂', 1, 32], ['CO', 2, 28], '2C + O₂ → 2CO'],
    [['Ca', 2, 40], ['O₂', 1, 32], ['CaO', 2, 56], '2Ca + O₂ → 2CaO']
  ];

  // csto4: solutes [formula, molar mass, n-factor as acid/base or 0]
  // last entry: largest solute mass per gram of water we allow (keeps solutions below solubility)
  const SOL = [['NaOH', 40, 1, 1], ['KOH', 56, 1, 1], ['H₂SO₄', 98, 2, 1], ['Na₂CO₃', 106, 2, 0.25], ['H₂C₂O₄', 90, 2, 0.12], ['C₆H₁₂O₆', 180, 0, 0.8], ['CO(NH₂)₂', 60, 0, 1]];

  // csto5: [species, element, atoms of element, sum of other atoms' oxidation numbers, charge, flag]
  // flag 'p': contains peroxide or superoxide oxygen (naive O = −2 gives a trap); naive = other-atom sum taking every O as −2
  const ON = [
    ['Cr₂O₇²⁻', 'Cr', 2, -14, -2], ['MnO₄⁻', 'Mn', 1, -8, -1], ['S₂O₃²⁻', 'S', 2, -6, -2], ['S₄O₆²⁻', 'S', 4, -12, -2],
    ['NH₄⁺', 'N', 1, 4, 1], ['NO₃⁻', 'N', 1, -6, -1], ['ClO₄⁻', 'Cl', 1, -8, -1], ['Fe₃O₄', 'Fe', 3, -8, 0, 'avg'],
    ['KO₂', 'O', 2, 1, 0, 'pself'], ['N₃⁻', 'N', 3, 0, -1], ['C₂O₄²⁻', 'C', 2, -8, -2], ['CrO₄²⁻', 'Cr', 1, -8, -2],
    ['MnO₄²⁻', 'Mn', 1, -8, -2], ['P₂O₇⁴⁻', 'P', 2, -14, -4], ['SO₃²⁻', 'S', 1, -6, -2], ['NO₂⁺', 'N', 1, -4, 1],
    ['ClO₃⁻', 'Cl', 1, -6, -1], ['S₂O₈²⁻', 'S', 2, -14, -2, 'p', -16]
  ];

  // csto6: balanced equations: lists of [species, coefficient] for left and right
  const BAL = [
    [[['C₃H₈', 1], ['O₂', 5]], [['CO₂', 3], ['H₂O', 4]]],
    [[['C₄H₁₀', 2], ['O₂', 13]], [['CO₂', 8], ['H₂O', 10]]],
    [[['C₂H₆', 2], ['O₂', 7]], [['CO₂', 4], ['H₂O', 6]]],
    [[['NH₃', 4], ['O₂', 5]], [['NO', 4], ['H₂O', 6]]],
    [[['FeS₂', 4], ['O₂', 11]], [['Fe₂O₃', 2], ['SO₂', 8]]],
    [[['KMnO₄', 2], ['HCl', 16]], [['KCl', 2], ['MnCl₂', 2], ['Cl₂', 5], ['H₂O', 8]]],
    [[['MnO₄⁻', 1], ['Fe²⁺', 5], ['H⁺', 8]], [['Mn²⁺', 1], ['Fe³⁺', 5], ['H₂O', 4]]],
    [[['Cr₂O₇²⁻', 1], ['Fe²⁺', 6], ['H⁺', 14]], [['Cr³⁺', 2], ['Fe³⁺', 6], ['H₂O', 7]]],
    [[['MnO₄⁻', 2], ['C₂O₄²⁻', 5], ['H⁺', 16]], [['Mn²⁺', 2], ['CO₂', 10], ['H₂O', 8]]],
    [[['MnO₄⁻', 2], ['SO₃²⁻', 5], ['H⁺', 6]], [['Mn²⁺', 2], ['SO₄²⁻', 5], ['H₂O', 3]]],
    [[['Cu', 3], ['HNO₃', 8]], [['Cu(NO₃)₂', 3], ['NO', 2], ['H₂O', 4]]],
    [[['Cu', 1], ['HNO₃', 4]], [['Cu(NO₃)₂', 1], ['NO₂', 2], ['H₂O', 2]]],
    [[['Al', 2], ['HCl', 6]], [['AlCl₃', 2], ['H₂', 3]]],
    [[['Fe₂O₃', 1], ['CO', 3]], [['Fe', 2], ['CO₂', 3]]],
    [[['Cl₂', 3], ['OH⁻', 6]], [['Cl⁻', 5], ['ClO₃⁻', 1], ['H₂O', 3]]],
    [[['Zn', 4], ['HNO₃', 10]], [['Zn(NO₃)₂', 4], ['NH₄NO₃', 1], ['H₂O', 3]]],
    [[['Cr₂O₇²⁻', 1], ['I⁻', 6], ['H⁺', 14]], [['Cr³⁺', 2], ['I₂', 3], ['H₂O', 7]]]
  ];

  DR.add('csto', { subj: 'chemistry', name: { en: 'Stoichiometry and Redox' }, sub: { en: 'Moles, formulas, limiting reagent, concentration, oxidation number, balancing' } }, [
    { id: 'csto1', type: 'mcq', make(r) {
        for (;;) {
          const [f, el] = r.pick([['H₂O', 'H'], ['NH₃', 'H'], ['CH₄', 'H'], ['CO₂', 'O'], ['H₂SO₄', 'O'], ['C₂H₆', 'H'], ['SO₃', 'O'], ['Na₂CO₃', 'O'], ['HNO₃', 'O'], ['C₆H₁₂O₆', 'C'], ['C₂H₅OH', 'H'], ['CaCO₃', 'O']]);
          const comp = { 'H₂O': [['H', 2], ['O', 1]], 'NH₃': [['N', 1], ['H', 3]], 'CH₄': [['C', 1], ['H', 4]], 'CO₂': [['C', 1], ['O', 2]], 'H₂SO₄': [['H', 2], ['S', 1], ['O', 4]],
            'C₂H₆': [['C', 2], ['H', 6]], 'SO₃': [['S', 1], ['O', 3]], 'Na₂CO₃': [['Na', 2], ['C', 1], ['O', 3]], 'HNO₃': [['H', 1], ['N', 1], ['O', 3]],
            'C₆H₁₂O₆': [['C', 6], ['H', 12], ['O', 6]], 'C₂H₅OH': [['C', 2], ['H', 6], ['O', 1]], 'CaCO₃': [['Ca', 1], ['C', 1], ['O', 3]] }[f];
          const M = mass(comp), c = comp.find(x => x[0] === el)[1], tot = comp.reduce((s, x) => s + x[1], 0);
          const n = r.pick([0.1, 0.2, 0.25, 0.5, 2, 1.5, 3]), w = n * M;
          if (!ok2(w)) continue;
          const N = 6.022, ans = sci(n * c * N), wr = [sci(n * N), sci(M / w * c * N), sci(n * tot * N)];
          if (new Set([ans].concat(wr).map(o => o.k)).size !== 4) continue;
          return { v: { f, el, M, w: DR.n(w), n: DR.n(n), c, nc: DR.n(n * c) }, ans, wr: [[wr[0], 0], [wr[1], 1], [wr[2], 2]] };
        }
      },
      T: { en: { q: 'How many <b>{el}</b> atoms are present in <b>{w} g</b> of {f}? Nₐ = 6.022 × 10²³ mol⁻¹.',
        s: 'M({f}) = {M} g mol⁻¹, so moles = {w} ⁄ {M} = {n}. Each {f} has {c} {el} atom(s): {el} atoms = {n} × {c} × 6.022 × 10²³ = {ans}.',
        t: ['That is the number of molecules. Multiply by the {c} {el} atom(s) in each molecule.', 'Moles = mass ⁄ molar mass, not molar mass ⁄ mass.', 'That counts all the atoms in the molecule, not only {el}.'] } } },

    { id: 'csto2', type: 'mcq', make(r) {
        for (;;) {
          const mf = r.pick(MF), M = mass(mf), g = mf.reduce((a, x) => DR.gcd(a, x[1]), 0);
          const emp = mf.map(([e, c]) => [e, c / g]), EM = mass(emp);
          const [el, c] = r.pick(mf), ec = c / g, tot = mf.reduce((s, x) => s + x[1], 0);
          if (g < 2) continue;
          const pc = mf.map(([e, cc]) => e + ' ' + (Math.round(AM[e] * cc / M * 1000) / 10).toFixed(1) + '%').join(', ');
          const oth = r.pick(mf.filter(x => x[0] !== el));
          const seen = new Set([c]), wr = [];
          [[ec, 0], [g, 1], [tot, 2], [oth[1], 3]].forEach(([x, t]) => { if (!seen.has(x) && wr.length < 3) { seen.add(x); wr.push([x, t]); } });
          if (wr.length < 3) continue;
          return { v: { pc, M, el, el2: oth[0], ef: fml(emp), EM, g, mf: fml(mf) }, ans: c, wr };
        }
      },
      T: { en: { q: 'A compound has the composition {pc}. Its molar mass is <b>{M} g mol⁻¹</b>. How many <b>{el}</b> atoms are there in one molecule?',
        s: 'Divide each % by the atomic mass and take the simplest whole-number ratio: empirical formula {ef} (mass {EM}). n = {M} ⁄ {EM} = {g}. Molecular formula {mf}, so {el} atoms = {ans}.',
        t: ['That is from the empirical formula {ef}. Multiply by n = {M} ⁄ {EM} = {g}.', 'That is the multiplier n, not the number of {el} atoms.', 'That is the total number of atoms in {mf}.', 'That is the number of {el2} atoms, not {el}.'] } } },

    { id: 'csto3', type: 'num', unit: 'g', make(r) {
        for (;;) {
          const rx = r.pick(RX), [A, B, P] = rx;
          const nA = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]), nB = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]);
          const pA = nA * P[1] / A[1], pB = nB * P[1] / B[1];
          if (Math.abs(pA - pB) < 1e-9) continue;
          const lim = pA < pB ? A : B, nl = pA < pB ? nA : nB, np = Math.min(pA, pB), ans = np * P[2];
          const mA = nA * A[2], mB = nB * B[2];
          if (!ok2(ans) || !ok2(mA) || !ok2(mB) || ans > 2000) continue;
          const wr = [[rd(Math.max(pA, pB) * P[2]), 0], [rd(Math.min(nA, nB) * P[2]), 1], [rd(mA + mB), 2]];
          if (!dist([ans].concat(wr.map(x => x[0])))) continue;
          return { v: { A: A[0], B: B[0], P: P[0], eq: rx[3], mA: DR.n(mA), mB: DR.n(mB), nA: DR.n(nA), nB: DR.n(nB), L: lim[0], nl: DR.n(nl), cl: lim[1], cp: P[1], np: DR.n(np), MP: P[2] },
            ans, wr };
        }
      },
      T: { en: { q: '<b>{mA} g</b> of {A} and <b>{mB} g</b> of {B} react: {eq}. Find the mass (in g) of {P} formed.',
        s: 'Moles: {A} = {nA}, {B} = {nB}. Compare with the equation: {L} runs out first, so it is the limiting reagent. {P} = {nl} × {cp} ⁄ {cl} = {np} mol = {np} × {MP} = {ans} g.',
        t: ['You used the reagent in excess. The limiting reagent decides how much product forms.', 'Use the mole ratio from the balanced equation, not 1 : 1.', 'Mass is conserved only for what reacts; one reagent is left over.'] } } },

    { id: 'csto4', type: 'mcq', make(r) {
        for (;;) {
          const kind = r.int(0, 3), sl = r.pick(SOL), [S, M, nf, mx] = sl;
          if (kind === 2 && nf < 2) continue;
          const n = r.pick([0.1, 0.2, 0.25, 0.5, 1]), w = n * M, W = r.pick([90, 100, 180, 200, 250, 360, 500]);
          if (!ok2(w) || w > mx * W) continue;
          const V = Math.max(50, Math.round((W + w) / 1.05 / 50) * 50);
          const Mo = n * 1000 / V, m = n * 1000 / W, nw = W / 18, x = n / (n + nw);
          const ns = DR.n(n), VL = DR.n(V / 1000), WK = DR.n(W / 1000);
          let ans, wr, calc;
          if (kind === 0) { ans = Mo; wr = [m, n / V, w * 1000 / V]; calc = ns + ' ⁄ ' + VL; }
          else if (kind === 1) { ans = m; wr = [Mo, n / W, n * 1000 / (W + w)]; calc = ns + ' ⁄ ' + WK; }
          else if (kind === 2) { ans = nf * Mo; wr = [Mo, nf * m, w * 1000 / V]; calc = nf + ' × ' + ns + ' ⁄ ' + VL; }
          else { ans = x; wr = [n / nw, w / (w + W), nw / (n + nw)]; calc = ns + ' ⁄ (' + ns + ' + ' + W + ' ⁄ 18)'; }
          const A = sig3(ans), Ws = wr.map(sig3);
          if (new Set([A].concat(Ws).map(o => o.k)).size !== 4) continue;
          return { v: { S, M, w: DR.n(w), W, V, n: ns, calc, cqI: kind, sxI: kind, taI: kind, tbI: kind, tcI: kind },
            ans: A, wr: [[Ws[0], 0], [Ws[1], 1], [Ws[2], 2]] };
        }
      },
      T: { en: { w: {
          cq: ['molarity (in mol L⁻¹)', 'molality (in mol kg⁻¹)', 'normality (in eq L⁻¹)', 'mole fraction of the solute'],
          sx: ['Molarity = moles of solute ⁄ litres of solution', 'Molality = moles of solute ⁄ kg of solvent', 'Normality = n-factor × moles ⁄ litres of solution (equivalent weight = M ⁄ n-factor)', 'Mole fraction = n(solute) ⁄ (n(solute) + n(water)), n(water) = mass ⁄ 18'],
          ta: ['Molarity uses litres of solution, not kg of solvent (that gives molality).', 'Molality uses kg of solvent, not litres of solution (that gives molarity).', 'Normality = n-factor × molarity; you left out the n-factor.', 'Mole fraction divides by the total moles, not by the moles of water.'],
          tb: ['Convert mL to L: divide the volume by 1000.', 'Convert g to kg: divide the solvent mass by 1000.', 'Normality uses litres of solution, not kg of solvent.', 'Use moles, not grams, for a mole fraction.'],
          tc: ['Use moles of solute, not grams: divide by the molar mass.', 'Molality uses the mass of the solvent only, not of the whole solution.', 'Use moles of solute, not grams: divide by the molar mass.', 'That is the mole fraction of water, not of the solute.'] },
        q: '<b>{w} g</b> of {S} (M = {M}) is dissolved in <b>{W} g</b> of water. The solution volume is <b>{V} mL</b>. Find the <b>{cq}</b>.',
        s: 'Moles of {S} = {w} ⁄ {M} = {n}. {sx}: {calc} = {ans}.',
        t: ['{ta}', '{tb}', '{tc}'] } } },

    { id: 'csto5', type: 'mcq', make(r) {
        for (;;) {
          const [sp, el, c, o, q, flag, naive] = r.pick(ON);
          const ans = (q - o) / c;
          const cand = [];
          if (flag === 'p') cand.push([(q - naive) / c, 2]);
          if (flag === 'pself') cand.push([-2, 2]);
          if (q !== 0) cand.push([(-o) / c, 0]);
          if (c > 1) cand.push([q - o, 1]);
          if (q !== 0) cand.push([(-q - o) / c, 0]);
          if (ans !== 0) cand.push([-ans, 3]);
          if (flag === 'avg') cand.push([3, 4]);
          const seen = new Set([Math.round(ans * 1200)]), wr = [];
          cand.forEach(([x, t]) => { const k = Math.round(x * 1200); if (!seen.has(k) && wr.length < 3) { seen.add(k); wr.push([onv(x), t]); } });
          if (wr.length < 3) continue;
          return { v: { sp, el, c }, ans: onv(ans), wr };
        }
      },
      T: { en: { q: 'What is the oxidation number of <b>{el}</b> in <b>{sp}</b>?',
        s: 'Let the oxidation number of {el} be x. Use H = +1, O = −2 (−1 in a peroxide link, −½ in a superoxide), alkali metals = +1. The total over all atoms equals the charge on the species. Solving gives x = {ans}.',
        t: ['The oxidation numbers must add up to the charge on the ion (with its sign), not to zero.', 'There are {c} {el} atoms: divide their total by {c}.', 'Oxygen is not always −2: it is −1 in a peroxide (O–O) link and −½ in a superoxide.', 'Sign error: check the signs of the other atoms and the charge.', 'Fe₃O₄ contains Fe in two states; the oxidation number asked is the average, which can be a fraction.'] } } },

    { id: 'csto6', type: 'mcq', make(r) {
        for (;;) {
          const [L, R] = r.pick(BAL), all = L.concat(R);
          const i = r.int(0, all.length - 1), [sp, c] = all[i];
          const others = r.shuffle(all.filter((x, j) => j !== i && x[1] !== c && x[1] !== 2 * c));
          const o1 = others[0], o2 = others.find(x => o1 && x[1] !== o1[1]);
          if (!o1 || !o2) continue;
          const side = s => s.map(x => x[0]).join(' + ');
          return { v: { eq: side(L) + ' → ' + side(R), sp, o1: o1[0], o2: o2[0], full: L.map(x => (x[1] > 1 ? x[1] : '') + x[0]).join(' + ') + ' → ' + R.map(x => (x[1] > 1 ? x[1] : '') + x[0]).join(' + ') },
            ans: c, wr: [[o1[1], 0], [2 * c, 1], [o2[1], 2]] };
        }
      },
      T: { en: { q: 'Balance with the smallest whole numbers: <b>{eq}</b>. The coefficient of <b>{sp}</b> is',
        s: 'Balance each element (and the charge, for ions) on both sides, using the change in oxidation numbers for redox steps: {full}. Coefficient of {sp} = {ans}.',
        t: ['That is the coefficient of {o1}, not {sp}.', 'Use the smallest whole numbers: that is double the answer.', 'That is the coefficient of {o2}, not {sp}.'] } } }
  ]);
})();

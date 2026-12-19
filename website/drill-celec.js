// Exam Drill chapter: Electrochemistry (AP Inter 2nd year chemistry / JEE Main). Original problems.
(function () {
  const sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
  // standard reduction potentials (V), NCERT table values
  const EL = [['Mg²⁺', 'Mg', 2, -2.36], ['Al³⁺', 'Al', 3, -1.66], ['Zn²⁺', 'Zn', 2, -0.76], ['Fe²⁺', 'Fe', 2, -0.44], ['Cd²⁺', 'Cd', 2, -0.40],
    ['Ni²⁺', 'Ni', 2, -0.25], ['Sn²⁺', 'Sn', 2, -0.14], ['Pb²⁺', 'Pb', 2, -0.13], ['Cu²⁺', 'Cu', 2, 0.34], ['Ag⁺', 'Ag', 1, 0.80]];
  const r2 = x => Math.round(x * 100) / 100;
  const v3 = x => ({ h: x.toFixed(3), k: 'e' + Math.round(x * 10000), x });

  DR.add('celec', { subj: 'chemistry', name: { en: 'Electrochemistry' }, sub: { en: 'Cell emf, Nernst equation, ΔG°, Faraday\'s laws, conductivity, Kohlrausch' } }, [
    { id: 'celec1', type: 'num', unit: 'V', make(r) {
        for (;;) {
          const [p, q] = r.shuffle(EL).slice(0, 2);
          const [C, A] = p[3] > q[3] ? [p, q] : [q, p];
          const ans = r2(C[3] - A[3]);
          const L = C[2] * A[2] / DR.gcd(C[2], A[2]);
          const cand = [[r2(C[3] + A[3]), 0], [r2(A[3] - C[3]), 1], [r2(L / C[2] * C[3] - L / A[2] * A[3]), 2], [r2(Math.abs(C[3]) + Math.abs(A[3])), 3]];
          const seen = new Set([ans]), wr = [];
          cand.forEach(c => { if (!seen.has(c[0])) { seen.add(c[0]); wr.push(c); } });
          if (wr.length < 3) continue;
          return { v: { i1: p[0], m1: p[1], e1: sg(p[3]), i2: q[0], m2: q[1], e2: sg(q[3]), mc: C[1], ma: A[1], ec: sg(C[3]), ea: sg(A[3]) }, ans, wr: wr.slice(0, 3) };
        }
      },
      T: { en: { q: 'Standard reduction potentials: E°({i1}/{m1}) = <b>{e1} V</b>, E°({i2}/{m2}) = <b>{e2} V</b>. Find the standard emf (in V) of the galvanic cell made from these two electrodes.',
        s: 'The higher reduction potential is the cathode ({mc}); {ma} is the anode. E°cell = E°cathode − E°anode = ({ec}) − ({ea}) = {ans} V.',
        t: ['You added the two potentials. E°cell = E°cathode − E°anode.', 'Cathode and anode swapped: a working cell has positive E°.', 'E° is an intensive property: do not multiply it by the coefficients in the balanced equation.', 'Adding the sizes of the potentials ignores their signs. Use E°cathode − E°anode with signs.'] } } },

    { id: 'celec2', type: 'mcq', unit: 'V', make(r) {
        const CELL = [['Zn', 'Zn²⁺', 'Cu²⁺', 'Cu', 1.10, 1], ['Fe', 'Fe²⁺', 'Cu²⁺', 'Cu', 0.78, 1], ['Mg', 'Mg²⁺', 'Cu²⁺', 'Cu', 2.70, 1], ['Zn', 'Zn²⁺', 'Ni²⁺', 'Ni', 0.51, 1],
          ['Ni', 'Ni²⁺', 'Cu²⁺', 'Cu', 0.59, 1], ['Zn', 'Zn²⁺', 'Fe²⁺', 'Fe', 0.32, 1], ['Zn', 'Zn²⁺', 'Ag⁺', 'Ag', 1.56, 2], ['Cu', 'Cu²⁺', 'Ag⁺', 'Ag', 0.46, 2], ['Ni', 'Ni²⁺', 'Ag⁺', 'Ag', 1.05, 2]];
        const CS = ['1', '0.1', '0.01', '0.001'];
        for (;;) {
          const [m1, i1, i2, m2, E0, nu] = r.pick(CELL), e1 = -r.int(0, 3), e2 = -r.int(0, 3);
          const k = e1 - nu * e2; // log Q
          if (k === 0 || k % 2) continue;
          const E = x => (Math.round(E0 * 10000) - 295 * x) / 10000;
          const wr = [[v3(E(-k)), 0], [v3((Math.round(E0 * 10000) - 590 * k) / 10000), 1]];
          if (nu === 2) wr.push([v3(E(e1 - e2)), 3]); else wr.push([v3(E0), 2]);
          if (new Set([E(k)].concat(wr.map(w => w[0].x))).size < 4) continue;
          return { v: { m1, i1, i2, m2, c1: CS[-e1], c2: CS[-e2], E0: E0.toFixed(2), Q: nu === 2 ? '[' + i1 + '] ⁄ [' + i2 + ']²' : '[' + i1 + '] ⁄ [' + i2 + ']', k: DR.n(k) }, ans: v3(E(k)), wr };
        }
      },
      T: { en: { q: 'For the cell {m1} | {i1} (<b>{c1} M</b>) || {i2} (<b>{c2} M</b>) | {m2}, E°cell = <b>{E0} V</b> and n = 2. Find E<sub>cell</sub> at 298 K (in V). Take 2.303RT/F = 0.059 V.',
        s: 'E = E° − (0.059 ⁄ n) log Q, with Q = {Q} = 10<sup>{k}</sup>, so log Q = {k}. E = {E0} − 0.0295 × ({k}) = {ans} V.',
        t: ['Q is written products over reactants: [anode ion] ⁄ [cathode ion]. You turned it upside down.', 'You forgot to divide 0.059 by n = 2.', 'E° is the emf only when every concentration is 1 M.', 'Q uses [Ag⁺]² because 2 Ag⁺ appear in the balanced equation.'] } } },

    { id: 'celec3', type: 'num', unit: 'kJ mol⁻¹', make(r) {
        const R = [['Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 2, 1.10], ['Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s)', 2, 1.56], ['Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)', 2, 2.70],
          ['Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)', 2, 0.46], ['Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)', 2, 0.78], ['Ni(s) + 2Ag⁺(aq) → Ni²⁺(aq) + 2Ag(s)', 2, 1.05],
          ['2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s)', 6, 2.00], ['Zn(s) + Ni²⁺(aq) → Zn²⁺(aq) + Ni(s)', 2, 0.51], ['Mg(s) + Zn²⁺(aq) → Mg²⁺(aq) + Zn(s)', 2, 1.60]];
        const [eq, n, E] = r.pick(R), g = -965 * n * Math.round(E * 100) / 1000;
        return { v: { eq, n, E: E.toFixed(2), J: DR.n(-g * 1000) }, ans: g, wr: [[g / n, 0], [-g, 1], [g * 1000, 2]] };
      },
      T: { en: { q: 'For the cell reaction {eq}, E°cell = <b>{E} V</b>. Find ΔG° (in kJ mol⁻¹). F = 96500 C mol⁻¹.',
        s: 'n = {n} electrons are transferred. ΔG° = −nFE° = −{n} × 96500 × {E} = −{J} J mol⁻¹ = {ans} kJ mol⁻¹.',
        t: ['You left out n. Count the electrons transferred in the balanced equation.', 'ΔG° = −nFE°: a positive E° gives a negative ΔG° (spontaneous).', 'That value is in J mol⁻¹. Divide by 1000 for kJ mol⁻¹.'] } } },

    { id: 'celec4', type: 'num', unit: 'g', make(r) {
        const M = [['Cu²⁺', 'Cu', 63.5, 2], ['Fe²⁺', 'Fe', 56, 2], ['Mg²⁺', 'Mg', 24, 2], ['Ca²⁺', 'Ca', 40, 2], ['Al³⁺', 'Al', 27, 3]];
        for (;;) {
          const [ion, mt, A, n] = r.pick(M), I = r.pick([2, 2.5, 5, 10]), j = r.int(1, 10);
          const t = 9650 * j / I, ans = 0.1 * j * A / n;
          if (!Number.isInteger(t) || Math.abs(ans * 100 - Math.round(ans * 100)) > 1e-6) continue;
          return { v: { ion, mt, A: DR.n(A), n, I: DR.n(I), t, Q: 9650 * j, ne: DR.n(0.1 * j) }, ans, wr: [[0.1 * j * A, 0], [0.1 * j * A * n, 1], [0.1 * j / n, 2]] };
        }
      },
      T: { en: { q: 'A current of <b>{I} A</b> is passed for <b>{t} s</b> through a cell in which <b>{ion}</b> ions are reduced to {mt}. Find the mass of {mt} deposited (in g). F = 96500 C mol⁻¹, molar mass of {mt} = {A} g mol⁻¹.',
        s: 'Q = It = {I} × {t} = {Q} C = {ne} F. {ion} needs {n} F per mole, so mass = ({ne} ⁄ {n}) × {A} = {ans} g.',
        t: ['Each {ion} ion needs {n} electrons: divide the faradays by {n}.', 'Divide by n, do not multiply: more electrons per ion means less metal per coulomb.', 'That is the number of moles of {mt}. Multiply by the molar mass to get grams.'] } } },

    { id: 'celec5', type: 'num', unit: 'S cm² mol⁻¹', make(r) {
        for (;;) {
          const G = r.pick([0.5, 1.2, 1.5, 2, 2.5]), R = r.pick([50, 100, 125, 200, 250, 400, 500]), c = r.pick([0.01, 0.02, 0.05, 0.1]);
          const k = G / R, ans = k * 1000 / c;
          if (Math.abs(ans * 100 - Math.round(ans * 100)) > 1e-6 || ans < 5 || ans > 500) continue;
          return { v: { G: DR.n(G), R, c: DR.n(c), k: String(+k.toPrecision(6)) }, ans, wr: [[k / c, 0], [k * 1000 * c, 1], [1000 / (R * c), 2]] };
        }
      },
      T: { en: { q: 'A <b>{c} M</b> solution of an electrolyte has resistance <b>{R} Ω</b> in a conductivity cell with cell constant <b>{G} cm⁻¹</b>. Find its molar conductivity (in S cm² mol⁻¹).',
        s: 'κ = G* ⁄ R = {G} ⁄ {R} = {k} S cm⁻¹. Λm = κ × 1000 ⁄ M = {k} × 1000 ⁄ {c} = {ans} S cm² mol⁻¹.',
        t: ['You missed the factor 1000 that changes L to cm³.', 'Divide by the molarity, do not multiply.', 'You forgot the cell constant: κ = G* ⁄ R, not 1 ⁄ R.'] } } },

    { id: 'celec6', type: 'num', unit: 'S cm² mol⁻¹', make(r) {
        const SYS = [['CH₃COOH', 'CH₃COONa', 910, 'HCl', 4259, 'NaCl', 1264], ['NH₄OH', 'NH₄Cl', 1298, 'NaOH', 2481, 'NaCl', 1264], ['AgCl', 'AgNO₃', 1334, 'KCl', 1499, 'KNO₃', 1449]];
        for (;;) {
          const [w, a, A, b, B, c, C] = r.pick(SYS), j = () => r.int(-15, 15);
          const x = A + j(), y = B + j(), z = C + j(), ans = x + y - z;
          const wr = [[x + y + z, 0], [x + z - y, 1], [y + z - x, 1]].filter(t => t[0] > 0 && Math.abs(t[0] - ans) > 20);
          if (wr.length < 2) continue;
          if (wr.length < 3) wr.push([x + y, 2]);
          return { v: { w, a, b, c, A: DR.n(x / 10), B: DR.n(y / 10), C: DR.n(z / 10) }, ans: ans / 10, wr: wr.map(t => [t[0] / 10, t[1]]) };
        }
      },
      T: { en: { q: 'Λ°m values (S cm² mol⁻¹): {a} = <b>{A}</b>, {b} = <b>{B}</b>, {c} = <b>{C}</b>. Use Kohlrausch\'s law to find Λ°m of {w} (in S cm² mol⁻¹).',
        s: 'Λ°m({w}) = Λ°m({a}) + Λ°m({b}) − Λ°m({c}) = {A} + {B} − {C} = {ans} S cm² mol⁻¹.',
        t: ['The ions of {c} are counted twice when you add all three: subtract Λ°m({c}).', 'Wrong salt subtracted: keep the two that contain the ions of {w} and subtract {c}.', 'You forgot to subtract Λ°m({c}); its ions are not part of {w}.'] } } }
  ]);
})();

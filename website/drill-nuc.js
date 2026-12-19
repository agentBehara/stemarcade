// Exam Drill chapter: Nuclei (AP Inter 2nd year physics / JEE Main). 1 u = 931 MeV. Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const r2 = x => Math.round(x * 100) / 100;
  const sci = x => {
    let e = Math.floor(Math.log10(x) + 1e-9), m = Math.round(x / Math.pow(10, e) * 100) / 100;
    if (m >= 10) { m = Math.round(m) / 10; e++; }
    const es = e < 0 ? '−' + (-e) : String(e);
    return { h: (m === 1 ? '' : DR.n(m) + ' × ') + '10<sup>' + es + '</sup>', k: 'e' + m + '_' + e, x: m * Math.pow(10, e) };
  };
  const NUC = [['He', 2, 2, 0.03], ['Li', 3, 4, 0.04], ['Be', 4, 5, 0.06], ['B', 5, 6, 0.08], ['C', 6, 6, 0.1], ['N', 7, 7, 0.11], ['O', 8, 8, 0.14]];

  DR.add('nuc', { subj: 'physics', name: { en: 'Nuclei' }, sub: { en: 'Nuclear size, binding energy, half-life, activity, α and β decay' } }, [
    { id: 'nuc1', type: 'num', unit: 'fm', make(r) {
        for (;;) {
          const a1 = r.int(2, 6), a2 = r.int(2, 6);
          if (a1 === a2) continue;
          const R1 = 1.2 * a1, A1 = a1 * a1 * a1, A2 = a2 * a2 * a2, ans = 1.2 * a2;
          const w0 = R1 * A2 / A1, w1 = R1 * a2 * a2 / (a1 * a1), w2 = R1 * a1 / a2;
          if (![w0, w1, w2].every(ok2)) continue;
          return { v: { A1, A2, a1, a2, R1: DR.n(R1) }, ans: r2(ans), wr: [[r2(w0), 0], [r2(w1), 1], [r2(w2), 2]] };
        }
      },
      T: { en: { q: 'A nucleus of mass number <b>{A1}</b> has radius <b>{R1} fm</b>. Find the radius (in fm) of a nucleus of mass number <b>{A2}</b>.',
        s: 'R = R₀ A<sup>1/3</sup>, so R₂ ⁄ R₁ = ({A2} ⁄ {A1})<sup>1/3</sup> = {a2} ⁄ {a1}. R₂ = {R1} × {a2} ⁄ {a1} = {ans} fm.',
        t: ['R is not proportional to A. It goes as the cube root of A.', 'A<sup>2/3</sup> is for the surface area. The radius goes as A<sup>1/3</sup>.', 'Ratio upside down: the heavier nucleus is the bigger one.'] } } },

    { id: 'nuc2', type: 'num', unit: 'MeV', make(r) {
        const [X, Z, N, dm] = r.pick(NUC), A = Z + N;
        const tot = Z * 1.0073 + N * 1.0087, M = Math.round((tot - dm) * 10000) / 10000;
        return { v: { X, Z, N, A, M: M.toFixed(4), tot: tot.toFixed(4), dm: DR.n(dm) }, ans: r2(931 * dm),
          wr: [[r2(931 * (A * 1.0073 - M)), 0], [dm, 1], [r2(931 * dm / A), 2]] };
      },
      T: { en: { q: 'The nucleus <b><sup>{A}</sup>{X}</b> ({Z} protons, {N} neutrons) has mass <b>{M} u</b>. m<sub>p</sub> = 1.0073 u, m<sub>n</sub> = 1.0087 u, 1 u = 931 MeV. Find its binding energy (in MeV).',
        s: 'Mass of parts = {Z} × 1.0073 + {N} × 1.0087 = {tot} u. Mass defect = {tot} − {M} = {dm} u. BE = {dm} × 931 = {ans} MeV.',
        t: ['Neutrons are heavier than protons: use {Z} m<sub>p</sub> + {N} m<sub>n</sub>, not {A} m<sub>p</sub>.', 'That is the mass defect in u. Multiply by 931 to get MeV.', 'That is the binding energy per nucleon. The question asks for the total.'] } } },

    { id: 'nuc3', type: 'num', unit: 'g', make(r) {
        for (;;) {
          const n = r.int(3, 5), T = r.pick([2, 3, 5, 6, 8, 10, 12]), m0 = Math.pow(2, n) * r.int(1, 12);
          if (m0 > 200 || !ok2(m0 / n)) continue;
          const ans = m0 / Math.pow(2, n);
          return { v: { n, T, t: n * T, m0, p: Math.pow(2, n) }, ans, wr: [[r2(m0 / n), 0], [m0 - ans, 1], [2 * ans, 2]] };
        }
      },
      T: { en: { q: 'A radioactive sample has a half-life of <b>{T} days</b>. Starting with <b>{m0} g</b>, how much (in g) is left undecayed after <b>{t} days</b>?',
        s: 'Number of half-lives = {t} ⁄ {T} = {n}. Left = {m0} ⁄ 2<sup>{n}</sup> = {m0} ⁄ {p} = {ans} g.',
        t: ['Decay is not linear. Each half-life halves what is left: divide by 2ⁿ, not by n.', 'That is the amount that decayed, not the amount left.', 'Count the half-lives again: {t} ⁄ {T} = {n}.'] } } },

    { id: 'nuc4', type: 'mcq', make(r) {
        const c = r.pick([1, 2, 3, 4, 5, 6, 8]), m = r.int(4, 8), e = r.int(2, 4), T = 0.693 * Math.pow(10, e), A = c * Math.pow(10, m);
        return { v: { A: sci(A), T: DR.n(T), lam: sci(Math.pow(10, -e)) }, ans: sci(A * Math.pow(10, e)),
          wr: [[sci(A * T), 0], [sci(A * Math.pow(10, -e)), 1], [sci(A * T * 0.693), 2]] };
      },
      T: { en: { q: 'A radioactive sample has activity <b>{A} Bq</b>. Its half-life is <b>{T} s</b>. How many radioactive nuclei does it contain? Take ln 2 = 0.693.',
        s: 'λ = 0.693 ⁄ T½ = 0.693 ⁄ {T} = {lam} s⁻¹. Activity = λN, so N = {A} ⁄ {lam} = {ans}.',
        t: ['You multiplied by T½. N = A/λ = A·T½/0.693: you forgot the 0.693.', 'You multiplied by λ. Activity = λN, so N = A/λ.', 'λ = 0.693/T½, so N = A·T½/0.693. Divide by 0.693, do not multiply.'] } } },

    { id: 'nuc5', type: 'num', make(r) {
        for (;;) {
          const [Z, A] = r.pick([[92, 238], [90, 232], [93, 237], [89, 227], [94, 242]]);
          const a = r.int(2, 8), b = r.int(1, 6), Z2 = Z - 2 * a + b, A2 = A - 4 * a;
          if (Z2 >= Z || 2 * a - b === b || 4 * a - (Z - Z2) === b) continue;
          return { v: { Z, A, Z2, A2, a, dA: A - A2, dZ: Z - Z2, a2: 2 * a }, ans: b, wr: [[a, 0], [Z - Z2, 1], [4 * a - (Z - Z2), 2]] };
        }
      },
      T: { en: { q: 'The nucleus <b><sup>{A}</sup><sub>{Z}</sub>X</b> changes into <b><sup>{A2}</sup><sub>{Z2}</sub>Y</b> by a series of α and β⁻ decays. How many β⁻ particles are emitted?',
        s: 'Only α changes A: number of α = ({A} − {A2}) ⁄ 4 = {a}. These lower Z by {a2}. Z actually falls by only {dZ}, so the β⁻ decays raised it by {a2} − {dZ} = {ans}.',
        t: ['That is the number of α particles.', 'The fall in Z also includes the α decays. Each α lowers Z by 2 and each β⁻ raises it by 1.', 'An α particle lowers Z by 2 (its charge), not by 4.'] } } },

    { id: 'nuc6', type: 'num', unit: 'MeV', make(r) {
        const A = r.pick([200, 220, 236, 240]), A1 = r.pick([90, 95, 100, 105, 110]), A2 = A - A1;
        const b0 = r.pick([7.5, 7.6, 7.7]), b1 = r.pick([8.4, 8.5, 8.6]), d = r2(b1 - b0);
        return { v: { A, A1, A2, b0: DR.n(b0), b1: DR.n(b1), d: DR.n(d) }, ans: r2(A * d), wr: [[d, 0], [r2(A1 * d), 1], [r2(A * b1), 2]] };
      },
      T: { en: { q: 'A nucleus with A = <b>{A}</b> (binding energy <b>{b0} MeV</b> per nucleon) splits into two nuclei with A = <b>{A1}</b> and <b>{A2}</b>, each with <b>{b1} MeV</b> per nucleon. Find the energy released (in MeV).',
        s: 'Energy released = BE after − BE before = ({A1} + {A2}) × {b1} − {A} × {b0} = {A} × ({b1} − {b0}) = {A} × {d} = {ans} MeV.',
        t: ['That is per nucleon. Multiply by the number of nucleons, {A}.', 'Both pieces release energy: count all {A} nucleons.', 'You forgot to subtract the binding energy of the original nucleus.'] } } }
  ]);
})();

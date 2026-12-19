// Exam Drill chapter: Atoms (AP Inter 2nd year physics / JEE Main). Bohr model, spectra, Rutherford scattering. Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const r2 = x => Math.round(x * 100) / 100;
  const ION = { 2: 'He<sup>+</sup>', 3: 'Li<sup>2+</sup>' };
  // λ ∝ 1 / (1/a² − 1/b²): as a fraction [num, den]; b = 0 means the series limit
  const lam = (a, b) => b ? [a * a * b * b, b * b - a * a] : [a * a, 1];
  const lam1 = (a, b) => b ? [a * b, b - a] : [a, 1]; // mistake: 1/n instead of 1/n²
  const ratio = (p, q) => DR.fr(p[0] * q[1], p[1] * q[0]);

  DR.add('atom', { subj: 'physics', name: { en: 'Atoms' }, sub: { en: 'Bohr orbits and energies, spectral lines, Rutherford scattering' } }, [
    { id: 'atom1', type: 'num', unit: 'Å', make(r) {
        for (;;) {
          const Z = r.pick([2, 3]), n = r.int(2, 6), ans = 0.53 * n * n / Z;
          if (!ok2(ans) || !ok2(0.53 * n / Z)) continue;
          return { v: { Z, n, ion: ION[Z], n2: n * n }, ans: r2(ans), wr: [[r2(0.53 * n / Z), 0], [r2(0.53 * n * n * Z), 1], [r2(0.53 * n * n), 2]] };
        }
      },
      T: { en: { q: 'The Bohr radius of hydrogen is 0.53 Å. Find the radius (in Å) of the orbit <b>n = {n}</b> in a <b>{ion}</b> ion (Z = {Z}).',
        s: 'rₙ = 0.53 × n² ⁄ Z = 0.53 × {n2} ⁄ {Z} = {ans} Å.',
        t: ['The radius grows as n², not n.', 'More nuclear charge pulls the electron closer: divide by Z, do not multiply.', 'You forgot Z. For a hydrogen-like ion, rₙ = 0.53 n²/Z.'] } } },

    { id: 'atom2', type: 'num', unit: 'eV', make(r) {
        for (;;) {
          const Z = r.pick([2, 3]), n = r.int(2, 6), E = -13.6 * Z * Z / (n * n);
          if (!ok2(E) || !ok2(13.6 * Z * Z / n) || !ok2(13.6 * Z / (n * n))) continue;
          return { v: { Z, n, ion: ION[Z], Z2: Z * Z, n2: n * n }, ans: r2(E), wr: [[r2(-E), 0], [r2(-13.6 * Z * Z / n), 1], [r2(-13.6 * Z / (n * n)), 2]] };
        }
      },
      T: { en: { q: 'Find the energy (in eV) of the electron in the level <b>n = {n}</b> of a <b>{ion}</b> ion (Z = {Z}). For hydrogen, E₁ = −13.6 eV.',
        s: 'Eₙ = −13.6 × Z² ⁄ n² = −13.6 × {Z2} ⁄ {n2} = {ans} eV.',
        t: ['A bound electron has negative energy.', 'Energy goes as 1/n², not 1/n.', 'Energy goes as Z², not Z.'] } } },

    { id: 'atom3', type: 'num', unit: 'eV', make(r) {
        const [Z, hi, lo] = r.pick([[1, 2, 1], [1, 4, 1], [1, 4, 2], [2, 2, 1], [2, 4, 2], [2, 4, 1], [3, 2, 1], [3, 3, 1], [3, 3, 2], [3, 6, 3], [3, 4, 2]]);
        const E1 = 13.6 * Z * Z, dE = E1 * (1 / (lo * lo) - 1 / (hi * hi));
        return { v: { Z, hi, lo, E1: DR.n(E1), atI: Z - 1 }, ans: r2(dE),
          wr: [[r2(E1 * (1 / lo - 1 / hi)), 0], [r2(E1 / (hi * hi)), 1], [r2(E1 * (1 / (lo * lo) + 1 / (hi * hi))), 2]] };
      },
      T: { en: { w: { at: ['hydrogen atom', 'He<sup>+</sup> ion', 'Li<sup>2+</sup> ion'] }, q: 'In a <b>{at}</b> (Z = {Z}), the electron jumps from <b>n = {hi}</b> to <b>n = {lo}</b>. Find the energy (in eV) of the photon emitted. E₁(H) = −13.6 eV.',
        s: 'E = 13.6 Z² (1 ⁄ {lo}² − 1 ⁄ {hi}²) = {E1} × (1 ⁄ {lo}² − 1 ⁄ {hi}²) = {ans} eV.',
        t: ['Square the n values: E = 13.6 Z² (1/n₁² − 1/n₂²).', 'That is only the size of the upper level energy. The photon carries the difference of the two levels.', 'Take the difference of the two levels, not the sum.'] } } },

    { id: 'atom4', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 3), c = r.int(1, 3), lim = r() < 0.5;
          if (a === c) continue;
          const A = lam(a, a + 1), B = lam(c, lim ? 0 : c + 1);
          const ans = ratio(A, B), w0 = ratio(B, A), w1 = ratio(lam1(a, a + 1), lam1(c, lim ? 0 : c + 1)), w2 = DR.fr(a * a, c * c);
          const xs = [ans, w0, w1, w2].map(o => o.k);
          if (new Set(xs).size < 4) continue;
          return { v: { sAI: a - 1, sBI: c - 1, kBI: lim ? 1 : 0, a, b: a + 1, c, d: lim ? '∞' : c + 1 }, ans, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { w: { sA: ['Lyman', 'Balmer', 'Paschen'], sB: ['Lyman', 'Balmer', 'Paschen'], kB: ['first line', 'series limit'] },
        q: 'In the hydrogen spectrum, find the ratio of the wavelength of the <b>first line of the {sA} series</b> to the wavelength of the <b>{kB} of the {sB} series</b>.',
        s: '1 ⁄ λ = R (1 ⁄ n₁² − 1 ⁄ n₂²). First line: {a} ← {b}. Other line: {c} ← {d}. Take the ratio of the two 1 ⁄ (1 ⁄ n₁² − 1 ⁄ n₂²) values: {ans}.',
        t: ['Ratio upside down: λ is inversely proportional to (1/n₁² − 1/n₂²).', 'Square the n values in the Rydberg formula.', 'You compared only the lower levels. That works only for two series limits.'] } } },

    { id: 'atom5', type: 'num', make(r) {
        const m = r.int(1, 3), n = m + r.int(2, 5), k = n - m, ans = k * (k + 1) / 2;
        const wr = [[k, 0], [k * (k - 1) / 2, 2]];
        wr.push(m > 1 ? [n * (n - 1) / 2, 1] : [n * (n + 1) / 2, 3]);
        return { v: { n, m, k, L: k + 1 }, ans, wr };
      },
      T: { en: { q: 'Many hydrogen atoms are excited to the level <b>n = {n}</b>. The electrons fall back only as far as <b>n = {m}</b>. How many different spectral lines can be seen?',
        s: 'Levels n = {m} to {n}: {L} levels. Each pair of levels gives one line: {L} × {k} ⁄ 2 = {ans} lines.',
        t: ['One atom can give at most {k} lines, but many atoms take different paths.', 'Count the levels from {m} to {n}: there are {L} of them, not {k}.', 'The electrons stop at n = {m}, so do not count lines ending below it.', 'The formula is n(n − 1)/2, not n(n + 1)/2.'] } } },

    { id: 'atom6', type: 'num', unit: 'fm', make(r) {
        for (;;) {
          const [Z, A] = r.pick([[20, 40], [25, 55], [40, 90], [50, 120], [75, 185], [80, 200]]);
          const K = r.pick([2.4, 3.6, 4, 4.8, 6, 7.2, 8, 9, 9.6, 12]), d = 2.88 * Z / K;
          if (!ok2(d) || !ok2(d / 2) || !ok2(2.88 * A / K) || d < 5) continue;
          return { v: { Z, A, K: DR.n(K), Z2: 2 * Z }, ans: r2(d), wr: [[r2(d / 2), 0], [r2(2 * d), 1], [r2(2.88 * A / K), 2]] };
        }
      },
      T: { en: { q: 'An alpha particle of kinetic energy <b>{K} MeV</b> moves head-on towards a nucleus with mass number <b>{A}</b> and atomic number <b>{Z}</b>. Find the distance of closest approach (in fm). Take ke² = 1.44 MeV·fm.',
        s: 'At the closest point all KE becomes PE: K = k(2e)(Ze) ⁄ d. d = 2 × {Z} × 1.44 ⁄ {K} = {Z2} × 1.44 ⁄ {K} = {ans} fm.',
        t: ['An alpha particle has charge 2e, not e.', 'Use the charge of the alpha particle (2e), not its mass number (4).', 'Use the atomic number Z (charge), not the mass number A.'] } } }
  ]);
})();

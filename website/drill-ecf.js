// Exam Drill chapter: Electric Charges and Fields (AP Inter 2nd year physics / JEE Main). 1/(4πε₀) = 9 × 10⁹. Original problems.
(function () {
  const ok2 = x => isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const c = x => Math.round(x * 1e6) / 1e6;
  const r3 = (n, h) => ({ h: (n === 1 ? '' : DR.n(n)) + h, k: 'r' + n + h, x: n * (h === '√3' ? Math.sqrt(3) : Math.SQRT2) });
  DR.add('ecf', { subj: 'physics', name: { en: 'Electric Charges and Fields' }, sub: { en: 'Coulomb\'s law, superposition, field, null point, dipole, Gauss\'s law' } }, [
    { id: 'ecf1', type: 'num', unit: 'N', make(r) {
        for (;;) {
          const q1 = r.int(1, 9), q2 = r.int(1, 9), R = r.pick([3, 5, 6, 9, 10, 15, 20, 30]);
          const F = c(90 * q1 * q2 / (R * R));
          if (ok2(F / 100) && F >= 1) return { v: { q1, q2, R, Rm: DR.n(R / 100) }, ans: F, wr: [[c(F * R / 100), 0], [c(F / 100), 1], [c(F * 1000), 2]] };
        }
      },
      T: { en: { q: 'Two point charges of <b>{q1} μC</b> and <b>{q2} μC</b> are <b>{R} cm</b> apart in air. Find the force between them (in N). Take 1/(4πε₀) = 9 × 10⁹ N m²/C².',
        s: 'F = k q₁q₂ ⁄ r² = 9 × 10⁹ × {q1} × 10⁻⁶ × {q2} × 10⁻⁶ ⁄ ({Rm})² = {ans} N.',
        t: ['Coulomb\'s law has r², not r. Square the distance.', 'r = {Rm} m, so r² = ({R})² × 10⁻⁴ m². Square the 10⁻² as well.', '1 μC = 10⁻⁶ C. You took one charge as 10⁻³ C.'] } } },

    { id: 'ecf2', type: 'mcq', unit: 'N', make(r) {
        for (;;) {
          const q = r.int(1, 6), a = r.pick([3, 5, 6, 9, 10, 15, 30]), F = c(90 * q * q / (a * a));
          if (ok2(F) && F >= 0.1) return { v: { q, a, F: DR.n(F) }, ans: r3(F, '√3'), wr: [[2 * F, 0], [F, 1], [r3(F, '√2'), 2]] };
        }
      },
      T: { en: { q: 'Three equal charges of <b>{q} μC</b> sit at the corners of an equilateral triangle of side <b>{a} cm</b>. Find the net force on any one charge (in N). 1/(4πε₀) = 9 × 10⁹ N m²/C².',
        s: 'Each pair: F = kq² ⁄ a² = {F} N. The two forces on a charge are 60° apart: F<sub>net</sub> = 2F cos 30° = √3 F = {ans} N.',
        t: ['Forces are vectors 60° apart. Add them as vectors, not as numbers.', 'There are two forces on each charge, not one.', '√2 F is for two forces at 90°. Here the angle is 60°.'] } } },

    { id: 'ecf3', type: 'num', unit: 'N/C', make(r) {
        for (;;) {
          const q2 = r.int(1, 8), q1 = q2 + r.int(1, 8), R = r.pick([3, 5, 10, 15, 20, 30]);
          const E = c(9e4 * (q1 - q2) / (R * R));
          if (ok2(E) && ok2(E * (q1 + q2) / (q1 - q2) / 1) && ok2(E / 4)) return { v: { q1, q2, R, d: 2 * R, dq: q1 - q2, Rm: DR.n(R / 100) }, ans: E, wr: [[c(9e4 * (q1 + q2) / (R * R)), 0], [c(E / 4), 1], [c(9e4 * q1 / (R * R)), 2]] };
        }
      },
      T: { en: { q: 'Charges of <b>+{q1} nC</b> and <b>+{q2} nC</b> are <b>{d} cm</b> apart. Find the electric field at the midpoint between them (in N/C). 1/(4πε₀) = 9 × 10⁹ N m²/C².',
        s: 'Each charge is {Rm} m away. The two fields point in opposite directions, so E = k(q₁ − q₂) ⁄ r² = 9 × 10⁹ × {dq} × 10⁻⁹ ⁄ ({Rm})² = {ans} N/C.',
        t: ['At the midpoint of two like charges the fields point opposite ways. Subtract them.', 'Use the distance from each charge to the midpoint ({R} cm), not the full separation.', 'Both charges make a field at the midpoint. Include the {q2} nC charge too.'] } } },

    { id: 'ecf4', type: 'num', unit: 'cm', make(r) {
        for (;;) {
          const [a, b] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3]]), d = (a + b) * r.int(2, 12);
          const x = d * a / (a + b);
          return { v: { q1: a * a, q2: b * b, d, a, b, s: a + b }, ans: x, wr: [[c(d * a * a / (a * a + b * b)), 0], [d * b / (a + b), 1], [c(d * a / (a - b)), 2]] };
        }
      },
      T: { en: { q: 'Charges of <b>+{q1} μC</b> and <b>+{q2} μC</b> are <b>{d} cm</b> apart. At what distance from the {q1} μC charge is the electric field zero (in cm)?',
        s: 'Between the charges: q₁ ⁄ x² = q₂ ⁄ (d − x)², so x ⁄ (d − x) = √{q1} ⁄ √{q2} = {a} ⁄ {b}. x = {d} × {a} ⁄ {s} = {ans} cm.',
        t: ['The field falls as 1/r². Take square roots of the charges, not the charges themselves.', 'That distance is measured from the {q2} μC charge. The null point is nearer the smaller charge.', 'The (√q₁ − √q₂) form is for unlike charges, where the null point lies outside.'] } } },

    { id: 'ecf5', type: 'num', unit: '× 10⁻³ N m', make(r) {
        for (;;) {
          const q = r.int(1, 9), d = r.pick([1, 2, 4, 5]), E = r.int(1, 9), th = r.pick([30, 150]);
          const tau = c(q * d * E / 2);
          if (ok2(tau)) return { v: { q, d, E, th, p: q * d }, ans: tau, wr: [[c(q * d * E * Math.cos(Math.PI / 6)), 0], [c(tau / 2), 1], [q * d * E, 2]] };
        }
      },
      T: { en: { q: 'An electric dipole has charges ±<b>{q} μC</b> held <b>{d} cm</b> apart. It is placed in a uniform field of <b>{E} × 10⁵ N/C</b> at <b>{th}°</b> to the field. Find the torque on it (in units of 10⁻³ N m).',
        s: 'p = q × 2a = {q} × 10⁻⁶ × {d} × 10⁻² = {p} × 10⁻⁸ C m. τ = pE sinθ = {p} × 10⁻⁸ × {E} × 10⁵ × sin {th}° = {ans} × 10⁻³ N m.',
        t: ['Torque uses sinθ, not cosθ.', 'p = q × (full separation). You used half of it.', 'You left out sinθ. The torque is pE only at 90°.'] } } },

    { id: 'ecf6', type: 'num', unit: 'nC', make(r) {
        const phi = r.pick([100, 200, 300, 400, 500, 1000]), q = c(6 * phi * 8.85e-3);
        return { v: { phi }, ans: q, wr: [[c(phi * 8.85e-3), 0], [c(phi * 8.85e-3 / 6), 1], [c(6 * phi / 9), 2]] };
      },
      T: { en: { q: 'A point charge sits at the centre of a cube. The electric flux through one face is <b>{phi} N m²/C</b>. Find the charge (in nC). ε₀ = 8.85 × 10⁻¹² C²/N m².',
        s: 'By symmetry each of the 6 faces gets the same flux. Total flux = q ⁄ ε₀ = 6 × {phi}. q = 6 × {phi} × 8.85 × 10⁻¹² C = {ans} nC.',
        t: ['That uses the flux of one face only. The total through all 6 faces is q/ε₀.', 'Multiply by 6, do not divide: total flux = 6 × one face.', 'Gauss\'s law uses ε₀ (8.85 × 10⁻¹²), not 9 × 10⁹.'] } } }
  ]);
})();

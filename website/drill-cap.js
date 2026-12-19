// Exam Drill chapter: Electrostatic Potential and Capacitance (AP Inter 2nd year physics / JEE Main). 1/(4πε₀) = 9 × 10⁹. Original problems.
(function () {
  const ok2 = x => isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const c = x => Math.round(x * 1e6) / 1e6;
  DR.add('cap', { subj: 'physics', name: { en: 'Electrostatic Potential and Capacitance' }, sub: { en: 'Potential, work, potential energy, capacitor networks, energy, dielectrics' } }, [
    { id: 'cap1', type: 'num', unit: 'kV', make(r) {
        for (;;) {
          const a = r.int(1, 9), b = r.int(1, 9), R = r.pick([3, 5, 9, 10, 15, 30, 45]);
          if (a === b) continue;
          const V = c(900 * (a - b) / R);
          if (ok2(V) && ok2(900 * (a + b) / R)) return { v: { a, b, d: 2 * R, Rm: DR.n(R / 100), dq: DR.n(a - b) }, ans: V, wr: [[c(900 * (a + b) / R), 0], [c(V / 2), 1], [c(9e4 * (a - b) / (R * R)), 2]] };
        }
      },
      T: { en: { q: 'Charges of <b>+{a} μC</b> and <b>−{b} μC</b> are <b>{d} cm</b> apart. Find the electric potential at the midpoint between them (in kV). 1/(4πε₀) = 9 × 10⁹ N m²/C².',
        s: 'Potential is a scalar: V = k(q₁ + q₂) ⁄ r = 9 × 10⁹ × ({dq} × 10⁻⁶) ⁄ {Rm} V = {ans} kV.',
        t: ['Potential keeps the sign of the charge: the −{b} μC charge lowers it.', 'Each charge is only {Rm} m from the midpoint, half the separation.', 'Potential goes as 1/r, not 1/r² (that is the field).'] } } },

    { id: 'cap2', type: 'num', unit: 'mJ', make(r) {
        for (;;) {
          const Q = r.int(1, 9), q = r.int(1, 5), [rA, rB] = r.pick([[30, 10], [45, 15], [90, 30], [60, 30], [90, 45], [30, 15], [60, 20], [90, 10]]);
          const W = c(900 * Q * q * (1 / rB - 1 / rA));
          if (ok2(W) && ok2(900 * Q * q / rB)) return { v: { Q, q, rA, rB, VA: DR.n(900 * Q * q / rA), VB: DR.n(900 * Q * q / rB) }, ans: W,
            wr: [[-W, 0], [c(9e4 * Q * q * (1 / (rB * rB) - 1 / (rA * rA))), 1], [c(900 * Q * q / rB), 2]] };
        }
      },
      T: { en: { q: 'A <b>+{q} μC</b> charge is slowly moved from <b>{rA} cm</b> to <b>{rB} cm</b> away from a fixed <b>+{Q} μC</b> charge. Find the work done by the external agent (in mJ). 1/(4πε₀) = 9 × 10⁹ N m²/C².',
        s: 'U = kQq ⁄ r. U at {rA} cm = {VA} mJ, U at {rB} cm = {VB} mJ. W = U<sub>final</sub> − U<sub>initial</sub> = {VB} − {VA} = {ans} mJ.',
        t: ['Sign error: pushing like charges closer needs positive work.', 'Potential energy goes as 1/r, not 1/r².', 'You used only the final energy. Work = change in energy, U(final) − U(initial).'] } } },

    { id: 'cap3', type: 'num', unit: 'mJ', make(r) {
        for (;;) {
          const qs = [r.int(1, 4), r.int(1, 4), -r.int(1, 4)], a = r.pick([3, 5, 9, 10, 15, 30]);
          const [x, y, z] = r.shuffle(qs), S = x * y + y * z + z * x, Sa = Math.abs(x * y) + Math.abs(y * z) + Math.abs(z * x);
          const U = c(900 * S / a);
          if (S !== 0 && ok2(U) && ok2(900 * Sa / a)) return { v: { x: DR.n(x), y: DR.n(y), z: DR.n(z), a, S: DR.n(S), am: DR.n(a / 100) }, ans: U,
            wr: [[c(900 * Sa / a), 0], [2 * U, 1], [c(9e4 * S / (a * a)), 2]] };
        }
      },
      T: { en: { q: 'Charges of <b>{x} μC</b>, <b>{y} μC</b> and <b>{z} μC</b> are placed at the corners of an equilateral triangle of side <b>{a} cm</b>. Find the potential energy of the system (in mJ). 1/(4πε₀) = 9 × 10⁹ N m²/C².',
        s: 'U = k(q₁q₂ + q₂q₃ + q₃q₁) ⁄ a. Sum of pair products = {S} × 10⁻¹² C². U = 9 × 10⁹ × ({S} × 10⁻¹²) ⁄ {am} J = {ans} mJ.',
        t: ['Keep the signs: a pair with one negative charge has negative energy.', 'Count each pair once only (3 pairs), not twice.', 'Potential energy goes as 1/r, not 1/r².'] } } },

    { id: 'cap4', type: 'num', unit: 'μF', make(r) {
        const [a, b] = r.pick([[2, 2], [3, 6], [4, 4], [6, 12], [4, 12], [10, 15], [5, 20], [6, 3], [8, 8], [2, 6]]), C3 = r.int(1, 10), s = a * b / (a + b);
        return { v: { a, b, C3, s: DR.n(s) }, ans: c(s + C3), wr: [[a + b + C3, 0], [c(1 / (1 / a + 1 / b + 1 / C3)), 1], [c((a + b) * C3 / (a + b + C3)), 2]] };
      },
      T: { en: { q: 'Capacitors of <b>{a} μF</b> and <b>{b} μF</b> are joined in series. This pair is then joined in parallel with a <b>{C3} μF</b> capacitor. Find the equivalent capacitance (in μF).',
        s: 'Series: {a}·{b} ⁄ ({a} + {b}) = {s} μF. Parallel capacitances add: {s} + {C3} = {ans} μF.',
        t: ['Capacitors in series do not add. Use 1/C = 1/C₁ + 1/C₂.', 'You put all three in series. The {C3} μF is in parallel with the pair.', 'Series and parallel swapped: {a} μF and {b} μF are in series, and that pair is in parallel with {C3} μF.'] } } },

    { id: 'cap5', type: 'num', unit: 'mJ', make(r) {
        for (;;) {
          const C = r.pick([2, 4, 5, 10, 20]), V = r.pick([50, 100, 200, 300, 500]), K = r.pick([3, 4, 5, 6]);
          const U = C * V * V / 2000, U2 = c(U / K);
          if (ok2(U2) && ok2(U) && U2 >= 0.1) return { v: { C, V, K, U: DR.n(U) }, ans: U2, wr: [[c(U * K), 0], [U, 1], [c(2 * U2), 2]] };
        }
      },
      T: { en: { q: 'A <b>{C} μF</b> capacitor is charged to <b>{V} V</b> and then disconnected from the battery. A dielectric slab of constant <b>{K}</b> now fills the gap. Find the new stored energy (in mJ).',
        s: 'First U = ½CV² = ½ × {C} × 10⁻⁶ × {V}² = {U} mJ. Charge stays fixed, C becomes {K}C, so U = Q² ⁄ 2C falls to {U} ⁄ {K} = {ans} mJ.',
        t: ['The battery is disconnected, so Q is fixed and U = Q²/2C goes down. (U × K happens only with the battery still connected.)', 'The dielectric increases C, so the energy changes.', 'Energy is ½CV², do not drop the ½.'] } } },

    { id: 'cap6', type: 'num', unit: 'V', make(r) {
        for (;;) {
          const C1 = r.int(1, 10), C2 = r.int(1, 10), V1 = 10 * r.int(1, 30), V2 = 10 * r.int(1, 30);
          if (C1 === C2 || V1 === V2) continue;
          const V = c((C1 * V1 + C2 * V2) / (C1 + C2));
          const far = x => Math.abs(x - V) > Math.max(0.05, Math.abs(V) * 0.02);
          if (ok2(V) && ok2((C1 * V1 - C2 * V2) / (C1 + C2)) && far((V1 + V2) / 2) && far((C1 * V1 - C2 * V2) / (C1 + C2))) return { v: { C1, C2, V1, V2, Q: C1 * V1 + C2 * V2, Cs: C1 + C2 }, ans: V,
            wr: [[(V1 + V2) / 2, 0], [c((C1 * V1 - C2 * V2) / (C1 + C2)), 1], [C1 * V1 + C2 * V2, 2]] };
        }
      },
      T: { en: { q: 'A <b>{C1} μF</b> capacitor charged to <b>{V1} V</b> is joined to a <b>{C2} μF</b> capacitor charged to <b>{V2} V</b>, positive plate to positive plate. Find their common potential (in V).',
        s: 'Total charge is kept: Q = {C1} × {V1} + {C2} × {V2} = {Q} μC. Total capacitance = {Cs} μF. V = {Q} ⁄ {Cs} = {ans} V.',
        t: ['The capacitors have different C, so the common potential is not a simple average.', 'Like plates are joined, so the charges add. Subtract only when opposite plates are joined.', 'That is the total charge in μC. Divide by the total capacitance.'] } } }
  ]);
})();

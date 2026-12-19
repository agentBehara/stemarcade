// Exam Drill chapter: Current Electricity (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  DR.add('cur', { subj: 'physics', name: { en: 'Current Electricity' }, sub: { en: 'Resistor networks, cells, bridges, potentiometer, power' } }, [
    { id: 'ce1', type: 'num', unit: 'Ω', make(r) {
        const [b, c] = r.pick([[3, 6], [4, 12], [6, 12], [10, 15], [20, 30], [12, 24], [5, 20], [4, 4], [6, 6], [12, 6]]);
        const a = r.int(2, 10), p = b * c / (b + c);
        return { v: { a, b, c, p }, ans: a + p, wr: [[a + b + c, 0], [p, 1], [a * b * c / (a * b + b * c + c * a), 2]] };
      },
      T: { en: { q: 'A <b>{a} Ω</b> resistor is in series with a parallel pair of <b>{b} Ω</b> and <b>{c} Ω</b>. Find the total resistance (in Ω).',
        s: 'Parallel pair: {b}·{c} ⁄ ({b} + {c}) = {p} Ω. Add the series resistor: {a} + {p} = {ans} Ω.',
        t: ['You put all three in series. The {b} Ω and {c} Ω share the same two ends, so they are in parallel.', 'You forgot to add the {a} Ω series resistor.', 'You put all three in parallel. Only {b} Ω and {c} Ω are in parallel.'] } } },

    { id: 'ce2', type: 'mcq', unit: 'V', make(r) {
        const I = r.pick([1, 2, 3]), rr = r.pick([0.5, 1, 2]), R = r.int(2, 10);
        const E = I * (R + rr);
        return { v: { E: DR.n(E), r: DR.n(rr), R, I, Ir: DR.n(I * rr) }, ans: I * R, wr: [[E, 0], [I * rr, 1], [E + I * rr, 2]] };
      },
      T: { en: { q: 'A cell of emf <b>{E} V</b> and internal resistance <b>{r} Ω</b> is connected to a <b>{R} Ω</b> resistor. The terminal voltage (in V) is',
        s: 'I = E ⁄ (R + r) = {E} ⁄ ({R} + {r}) = {I} A. Terminal voltage V = E − Ir = {E} − {Ir} = {ans} V (same as IR).',
        t: ['That is the emf. Some voltage is lost inside the cell (Ir) while current flows.', 'That is the voltage lost inside the cell, Ir, not the terminal voltage.', 'V = E + Ir is only for a cell being charged. Here the cell is giving current.'] } } },

    { id: 'ce3', type: 'mcq', unit: 'Ω', make(r) {
        const n = r.int(2, 4), R = r.pick([2, 3, 4, 5, 6, 8, 10]);
        return { v: { n, R, n2: n * n }, ans: n * n * R, wr: [[n * R, 0], [n * n * n * n * R, 1], [R, 2]] };
      },
      T: { en: { q: 'A wire of resistance <b>{R} Ω</b> is stretched to <b>{n} times</b> its length (volume stays the same). Its new resistance (in Ω) is',
        s: 'R = ρL ⁄ A. Length × {n}, and since volume is fixed the area ÷ {n}. So R × {n} × {n} = {n2} × {R} = {ans} Ω.',
        t: ['The area also shrinks when the wire gets longer, so R grows by {n} twice.', 'n⁴ is for when the radius shrinks by n, not the length growing by n.', 'Resistivity stays the same, but resistance changes with length and area.'] } } },

    { id: 'ce4', type: 'num', unit: 'Ω', make(r) {
        const P = r.pick([2, 4, 5, 10]), k = r.int(1, 5), R = P * k, Q = r.int(3, 15);
        return { v: { P, Q, R }, ans: Q * k, wr: [[P * R / Q, 0], [P * Q / R, 1], [P + Q + R, 2]] };
      },
      T: { en: { q: 'A Wheatstone bridge is balanced with P = <b>{P} Ω</b>, Q = <b>{Q} Ω</b>, R = <b>{R} Ω</b>. Find S (in Ω).',
        s: 'Balance condition: P ⁄ Q = R ⁄ S, so S = Q·R ⁄ P = {Q}·{R} ⁄ {P} = {ans} Ω.',
        t: ['Ratio upside down: P/Q = R/S gives S = QR/P.', 'Ratio mixed up: check which arms are opposite each other.', 'A balanced bridge is a ratio, not a sum.'] } } },

    { id: 'ce5', type: 'mcq', unit: 'W', make(r) {
        const [a, b] = r.pick([[60, 40], [100, 25], [60, 30], [200, 50], [120, 60], [90, 45], [100, 150], [40, 10]]);
        const V = r.pick([220, 230]);
        return { v: { a, b, V }, ans: a * b / (a + b), wr: [[a + b, 0], [(a + b) / 2, 1], [Math.min(a, b), 2]] };
      },
      T: { en: { q: 'Two bulbs rated <b>{a} W</b> and <b>{b} W</b> (both at {V} V) are joined <b>in series</b> across {V} V. The total power (in W) is',
        s: 'Each bulb has R = V² ⁄ P. In series the resistances add, so 1 ⁄ P = 1 ⁄ {a} + 1 ⁄ {b}, giving P = {a}·{b} ⁄ ({a} + {b}) = {ans} W.',
        t: ['Powers add only in parallel (each bulb gets the full {V} V).', 'There is no averaging rule for power.', 'Both bulbs get less than full voltage, so the total is less than either rating.'] } } },

    { id: 'ce6', type: 'num', unit: 'A', make(r) {
        for (;;) {
          const n = r.int(2, 6), E = r.pick([1.5, 2]), rr = r.pick([0.25, 0.5]), I = r.pick([0.5, 1]);
          const R = n * (E / I - rr);
          if (R > 0 && Math.abs(R * 4 - Math.round(R * 4)) < 1e-9) return { v: { n, E: DR.n(E), r: DR.n(rr), R: DR.n(R), nE: DR.n(n * E), nr: DR.n(n * rr) }, ans: I,
            wr: [[n * E / (R + rr), 0], [E / (R + rr), 1], [n * E / R, 2]] };
        }
      },
      T: { en: { q: '<b>{n}</b> identical cells, each of emf <b>{E} V</b> and internal resistance <b>{r} Ω</b>, are joined in series to a <b>{R} Ω</b> resistor. Find the current (in A).',
        s: 'In series the emfs add ({nE} V) and the internal resistances add ({nr} Ω). I = nE ⁄ (R + nr) = {nE} ⁄ ({R} + {nr}) = {ans} A.',
        t: ['Every cell adds its own internal resistance: use n·r, not r.', 'Every cell adds its emf too: use n·E.', 'You ignored internal resistance.'] } } },

    { id: 'ce7', type: 'num', unit: 'Ω', make(r) {
        for (;;) {
          const R = r.pick([2, 4, 5, 6, 10]), l2 = r.pick([40, 50, 60, 80]), rr = r.pick([0.5, 1, 1.5, 2]);
          const l1 = l2 * (1 + rr / R);
          if (Number.isInteger(l1) && l1 <= 150) return { v: { R, l1, l2, d: l1 - l2 }, ans: rr, wr: [[R * l2 / (l1 - l2), 0], [R * (l1 - l2) / l1, 1], [R * l1 / l2, 2]] };
        }
      },
      T: { en: { q: 'With a potentiometer, a cell balances at <b>{l1} cm</b> on open circuit and at <b>{l2} cm</b> when shunted by a <b>{R} Ω</b> resistor. Find its internal resistance (in Ω).',
        s: 'r = R (l₁ − l₂) ⁄ l₂ = {R} × {d} ⁄ {l2} = {ans} Ω.',
        t: ['Formula upside down: r = R(l₁ − l₂)/l₂.', 'Divide by l₂ (the shunted length), not l₁.', 'Use the difference l₁ − l₂ on top.'] } } },

    { id: 'ce8', type: 'num', unit: 'Ω', make(r) {
        const [l, num, den] = r.pick([[20, 1, 4], [25, 1, 3], [40, 2, 3], [60, 3, 2], [75, 3, 1], [80, 4, 1]]);
        const R = den * r.int(1, 6);
        return { v: { l, R, m: 100 - l }, ans: R * num / den, wr: [[R * den / num, 0], [R * l / 100, 1], [R * (100 - l) / 100, 2]] };
      },
      T: { en: { q: 'In a metre bridge, X is in the left gap and <b>{R} Ω</b> in the right gap. The null point is <b>{l} cm</b> from the left end. Find X (in Ω).',
        s: 'X ⁄ R = l ⁄ (100 − l), so X = {R} × {l} ⁄ {m} = {ans} Ω.',
        t: ['Ratio swapped: X is in the left gap, so it goes with l = {l} cm.', 'The ratio is l/(100 − l), not l/100.', 'The ratio is l/(100 − l).'] } } }
  ]);
})();

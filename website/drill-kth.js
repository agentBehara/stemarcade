// Exam Drill chapter: Kinetic Theory (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const rd = x => Math.round(x * 100) / 100;
  const dist = a => new Set(a.map(x => Math.round(x * 1000))).size === a.length;
  const GAS = [['H<sub>2</sub>', 2], ['He', 4], ['CH<sub>4</sub>', 16], ['O<sub>2</sub>', 32], ['SO<sub>2</sub>', 64]];

  DR.add('kth', { subj: 'physics', name: { en: 'Kinetic Theory' }, sub: { en: 'rms speed, pressure, kinetic energy, degrees of freedom, mean free path, gas laws' } }, [
    { id: 'kth1', type: 'num', unit: 'm/s', make(r) {
        for (;;) {
          const [g1, M1] = r.pick(GAS), [g2, M2] = r.pick(GAS), T1 = r.pick([200, 300, 400, 600, 800]), T2 = r.pick([200, 300, 400, 600, 800, 900, 1200]), v = r.pick([300, 400, 500, 600]);
          if (M1 === M2 && T1 === T2) continue;
          const R = T2 * M1 / (T1 * M2), ans = v * Math.sqrt(R), w = [v * R, v / Math.sqrt(R), v * Math.sqrt(T2 / T1)];
          if (ok2(ans) && w.every(ok2) && dist([ans].concat(w)) && ans <= 5000) return { v: { g1, g2, M1, M2, T1, T2, v }, ans: rd(ans), wr: w.map((x, i) => [rd(x), i]) };
        }
      },
      T: { en: { q: 'The rms speed of {g1} molecules (molar mass <b>{M1} g</b>) at <b>{T1} K</b> is <b>{v} m/s</b>. Find the rms speed (in m/s) of {g2} molecules (molar mass <b>{M2} g</b>) at <b>{T2} K</b>.',
        s: 'v<sub>rms</sub> = √(3RT ⁄ M), so v ∝ √(T ⁄ M). v₂ = {v} × √(({T2} ⁄ {T1}) × ({M1} ⁄ {M2})) = {ans} m/s.',
        t: ['You forgot the square root: v ∝ √(T/M).', 'Ratio upside down: speed rises with T and falls with M.', 'The molar mass also matters: a lighter gas moves faster.'] } } },

    { id: 'kth2', type: 'num', unit: 'kPa', make(r) {
        for (;;) {
          const E = r.pick([150, 300, 450, 600, 900, 1200]), V = r.pick([1, 2, 3, 4, 5, 10]);
          const ans = 2 * E / (3 * V), w = [E / V, 3 * E / (2 * V), ans / 1000];
          if (ok2(ans) && w.every(ok2)) return { v: { E, V, Pp: Math.round(ans * 1000) }, ans, wr: w.map((x, i) => [x, i]) };
        }
      },
      T: { en: { q: 'A gas in a <b>{V} litre</b> container has a total translational kinetic energy of <b>{E} J</b>. Find its pressure (in kPa).',
        s: 'P = ⅓ ρv² = (2 ⁄ 3)(E ⁄ V). V = {V} × 10⁻³ m³. P = 2 × {E} ⁄ (3 × {V} × 10⁻³) = {Pp} Pa = {ans} kPa.',
        t: ['Pressure is two-thirds of the kinetic energy per unit volume: P = 2E/(3V).', 'The factor is 2/3, not 3/2.', 'Convert litres to m³: 1 L = 10⁻³ m³.'] } } },

    { id: 'kth3', type: 'num', unit: '°C', make(r) {
        for (;;) {
          const t = r.pick([-73, -23, 27, 77, 127, 227]), qtyI = r.int(0, 1), k = qtyI ? r.pick([2, 3]) : r.pick([2, 3, 4]);
          const T = t + 273, f = qtyI ? k * k : k, fo = qtyI ? k : k * k, ans = f * T - 273;
          const w = [f * t, f * T, fo * T - 273];
          if (dist([ans].concat(w))) return { v: { t: DR.n(t), T, k, qtyI, f, fT: f * T }, ans, wr: w.map((x, i) => [x, i]) };
        }
      },
      T: { en: { w: { qty: ['average kinetic energy', 'rms speed'] }, q: 'A gas is at <b>{t} °C</b>. To what temperature (in °C) must it be heated so that the <b>{qty}</b> of its molecules becomes <b>{k} times</b> as large?',
        s: 'Average KE ∝ T and v<sub>rms</sub> ∝ √T (T in kelvin). Here T must become {f} times: {f} × {T} K = {fT} K = {ans} °C.',
        t: ['Multiply the kelvin temperature, not the Celsius one.', 'That is the answer in kelvin. Subtract 273 for °C.', 'Average KE ∝ T, but v<sub>rms</sub> ∝ √T. Check which one is asked.'] } } },

    { id: 'kth4', type: 'mcq', make(r) {
        for (;;) {
          const n1 = r.int(1, 4), n2 = r.int(1, 4);
          if (n1 === n2) continue;
          return { v: { n1, n2, cv: fr(3 * n1 + 5 * n2, 2), cp: fr(5 * n1 + 7 * n2, 2) }, ans: fr(5 * n1 + 7 * n2, 3 * n1 + 5 * n2),
            wr: [[fr(25 * n1 + 21 * n2, 15 * (n1 + n2)), 0], [fr(3 * n1 + 5 * n2, 5 * n1 + 7 * n2), 1], [fr(23, 15), 2]] };
        }
      },
      T: { en: { q: '<b>{n1} mol</b> of a monatomic gas is mixed with <b>{n2} mol</b> of a diatomic gas. The ratio γ = C<sub>p</sub> ⁄ C<sub>v</sub> of the mixture is',
        s: 'Monatomic: 3 degrees of freedom, C<sub>v</sub> = 3R/2. Diatomic: 5, C<sub>v</sub> = 5R/2. Total C<sub>v</sub> = {n1}(3R/2) + {n2}(5R/2) = {cv} R. Total C<sub>p</sub> = C<sub>v</sub> + (n₁ + n₂)R = {cp} R. γ = {ans}.',
        t: ['You cannot average γ directly. Add the heat capacities, then divide.', 'Upside down: γ = C<sub>p</sub>/C<sub>v</sub> is more than 1.', 'A simple average ignores the number of moles of each gas.'] } } },

    { id: 'kth5', type: 'num', unit: 'nm', make(r) {
        for (;;) {
          const l = r.pick([40, 60, 80, 100, 120]), T2 = r.pick([150, 450, 600, 900]), P2 = r.pick([50, 200, 300, 400]);
          const b = T2 / 300, a = P2 / 100, ans = l * b / a, w = [l * a / b, l / a, l * b * a];
          if (ok2(ans) && w.every(ok2) && dist([ans].concat(w))) return { v: { l, T2, P2 }, ans, wr: w.map((x, i) => [x, i]) };
        }
      },
      T: { en: { q: 'The mean free path of molecules in a gas at <b>300 K</b> and <b>100 kPa</b> is <b>{l} nm</b>. Find it (in nm) at <b>{T2} K</b> and <b>{P2} kPa</b>.',
        s: 'λ = kT ⁄ (√2 π d² P), so λ ∝ T ⁄ P. λ₂ = {l} × ({T2} ⁄ 300) × (100 ⁄ {P2}) = {ans} nm.',
        t: ['Upside down: λ grows with T and falls with P.', 'Temperature also matters: at fixed pressure, hotter gas is less dense.', 'Higher pressure packs molecules closer, so λ falls with P.'] } } },

    { id: 'kth6', type: 'num', unit: 'kPa', make(r) {
        for (;;) {
          const P1 = r.pick([100, 120, 150, 200]), V1 = r.pick([2, 3, 4, 6, 8, 10]), V2 = r.pick([2, 3, 4, 5, 6, 8, 10]), t1 = r.pick([7, 27, 77, 127, 227]), t2 = r.pick([27, 77, 127, 227, 327]);
          if (V1 === V2 || t1 === t2) continue;
          const T1 = t1 + 273, T2 = t2 + 273, ans = P1 * V1 * T2 / (V2 * T1);
          const w = [P1 * V1 * t2 / (V2 * t1), P1 * V1 / V2, P1 * V2 * T2 / (V1 * T1)];
          if (ok2(ans) && w.every(ok2) && dist([ans].concat(w))) return { v: { P1, V1, V2, t1, t2, T1, T2 }, ans, wr: w.map((x, i) => [x, i]) };
        }
      },
      T: { en: { q: 'An ideal gas occupies <b>{V1} L</b> at <b>{P1} kPa</b> and <b>{t1} °C</b>. It is changed to <b>{V2} L</b> at <b>{t2} °C</b>. Find its new pressure (in kPa).',
        s: 'P₁V₁ ⁄ T₁ = P₂V₂ ⁄ T₂ with T in kelvin: T₁ = {T1} K, T₂ = {T2} K. P₂ = {P1} × {V1} × {T2} ⁄ ({V2} × {T1}) = {ans} kPa.',
        t: ['Gas laws need temperature in kelvin, not °C.', 'The temperature changed too, so Boyle’s law alone is not enough.', 'Volume ratio upside down: a smaller volume gives a higher pressure.'] } } }
  ]);
})();

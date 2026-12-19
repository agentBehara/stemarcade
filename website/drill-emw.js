// Exam Drill chapter: Electromagnetic Waves (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const r4 = x => Math.round(x * 1e4) / 1e4;
  const LAB = ['P', 'Q', 'R', 'S'];

  DR.add('emw', { subj: 'physics', name: { en: 'Electromagnetic Waves' }, sub: { en: 'c = fλ, E and B fields, spectrum, intensity, displacement current' } }, [
    { id: 'emw1', type: 'num', unit: 'm', make(r) {
        for (;;) {
          const f = r.pick([50, 75, 100, 150, 200, 250, 300, 500]), n = r.pick([1.2, 1.25, 1.5, 2, 2.5]);
          const l0 = 300 / f, l = l0 / n;
          if (ok2(l0) && ok2(l) && ok2(l0 * n) && ok2(f * n / 300) && l >= 0.1) return { v: { f, n: DR.n(n), l0: DR.n(l0), vm: DR.n(3 / n) }, ans: l, wr: [[l0, 0], [l0 * n, 1], [f * n / 300, 2]] };
        }
      },
      T: { en: { q: 'An electromagnetic wave of frequency <b>{f} MHz</b> passes from air into a medium of refractive index <b>{n}</b>. Find its wavelength in the medium (in m). c = 3 × 10⁸ m/s.',
        s: 'The frequency does not change. Speed in the medium v = c ⁄ n = {vm} × 10⁸ m/s. λ = v ⁄ f = {vm} × 10⁸ ⁄ ({f} × 10⁶) = {ans} m.',
        t: ['That is the wavelength in air. In the medium the wave slows down to c/n.', 'The wave slows down in the medium (v = c/n), so the wavelength gets shorter, not longer.', 'λ = v/f, not f/v.'] } } },

    { id: 'emw2', type: 'num', unit: 'V/m', make(r) {
        for (;;) {
          const b = r.pick([10, 20, 40, 50, 100, 200]), n = r.pick([1.2, 1.5, 2, 2.5]);
          const E = 0.3 * b / n;
          if (ok2(E) && ok2(0.3 * b * n) && E >= 0.5) return { v: { b, n: DR.n(n), vm: DR.n(3 / n) }, ans: E, wr: [[0.3 * b, 0], [0.3 * b * n, 1], [1000 * E, 2]] };
        }
      },
      T: { en: { q: 'In a medium of refractive index <b>{n}</b>, the magnetic field of an EM wave has amplitude <b>{b} nT</b>. Find the amplitude of its electric field (in V/m). c = 3 × 10⁸ m/s.',
        s: 'E₀ ⁄ B₀ = v, the wave speed. v = c ⁄ n = {vm} × 10⁸ m/s. E₀ = v B₀ = {vm} × 10⁸ × {b} × 10⁻⁹ = {ans} V/m.',
        t: ['E/B equals the wave speed in the medium, c/n, not c.', 'In a medium the wave is slower: v = c/n, so divide by n.', 'nano means 10⁻⁹, not 10⁻⁶.'] } } },

    { id: 'emw3', type: 'mcq', make(r) {
        const idx = r.shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 4); // P, Q, R, S get these spectrum positions
        const qf = r() < .5 ? 0 : 1; // 0: increasing wavelength, 1: increasing frequency
        const order = [0, 1, 2, 3].sort((i, j) => qf ? idx[j] - idx[i] : idx[i] - idx[j]);
        const sw = (o, i) => { o = o.slice(); [o[i], o[i + 1]] = [o[i + 1], o[i]]; return o; };
        const val = o => ({ h: o.map(i => LAB[i]).join(', '), k: 'o' + o.join(''), x: 1000 * (o[0] + 1) + 100 * (o[1] + 1) + 10 * (o[2] + 1) + o[3] + 1 });
        const lo = (a, b) => idx[a] < idx[b] ? [a, b] : [b, a]; // shorter wavelength first
        const [a1, a2] = lo(order[0], order[1]), [b1, b2] = lo(order[2], order[3]);
        return { v: { qtyI: qf, pI: idx[0], qI: idx[1], rI: idx[2], sI: idx[3], a1I: idx[a1], a2I: idx[a2], b1I: idx[b1], b2I: idx[b2] },
          ans: val(order), wr: [[val(order.slice().reverse()), 0], [val(sw(order, 0)), 1], [val(sw(order, 2)), 2]] };
      },
      T: { en: { w: (() => { const N = ['gamma rays', 'X-rays', 'ultraviolet', 'visible light', 'infrared', 'microwaves', 'radio waves'];
          return { qty: ['wavelength', 'frequency'], p: N, q: N, r: N, s: N, a1: N, a2: N, b1: N, b2: N }; })(),
        q: 'Arrange in increasing order of <b>{qty}</b>: P = {p}, Q = {q}, R = {r}, S = {s}.',
        s: 'In increasing wavelength: gamma rays, X-rays, ultraviolet, visible, infrared, microwaves, radio waves. Frequency increases the opposite way. So: {ans}.',
        t: ['Reversed: a longer wavelength means a lower frequency.', 'The wavelength of {a1} is shorter than that of {a2} (its frequency is higher).', 'The wavelength of {b1} is shorter than that of {b2} (its frequency is higher).'] } } },

    { id: 'emw4', type: 'num', unit: 'mW/m²', make(r) {
        const E = r.pick([4, 8, 12, 16, 20]), E2 = E * E, u = r4(4.425 * E2), I = r4(1.3275 * E2);
        return { v: { E, E2, u: DR.n(u) }, ans: I, wr: [[r4(I / 2), 0], [r4(2 * I), 1], [r4(1.3275 * E), 2]] };
      },
      T: { en: { q: 'The electric field of an EM wave in vacuum has amplitude <b>{E} V/m</b>. Find its average intensity (in mW/m²). ε₀ = 8.85 × 10⁻¹² F/m, c = 3 × 10⁸ m/s.',
        s: 'Average energy density u = ½ε₀E₀² = ½ × 8.85 × 10⁻¹² × {E2} = {u} × 10⁻¹² J/m³. I = uc = {u} × 10⁻¹² × 3 × 10⁸ W/m² = {ans} mW/m².',
        t: ['¼ε₀E₀² is only the electric share. The magnetic field carries an equal share.', 'The fields go up and down; the average has a ½: I = ½cε₀E₀².', 'Square the field: I ∝ E₀².'] } } },

    { id: 'emw5', type: 'num', unit: 'mA', make(r) {
        for (;;) {
          const C = r.pick([1, 2, 4, 5, 10, 20]), V = r.pick([10, 20, 50, 100, 200]), t = r.pick([1, 2, 4, 5, 10, 20]);
          const I = C * V / t;
          if (ok2(I) && I >= 0.5 && I <= 500) return { v: { C, V, t, CV: C * V }, ans: I, wr: [[0, 0], [C * V, 1], [1000 * I, 2]] };
        }
      },
      T: { en: { q: 'A <b>{C} μF</b> capacitor is charged so that its voltage rises steadily from 0 to <b>{V} V</b> in <b>{t} ms</b>. Find the displacement current between its plates (in mA).',
        s: 'Displacement current equals the charging current: I<sub>d</sub> = ε₀ dΦ<sub>E</sub>/dt = C dV/dt. Charge = CV = {CV} μC. I<sub>d</sub> = {CV} μC ⁄ {t} ms = {ans} mA.',
        t: ['No charge crosses the gap, but the changing electric field there gives a displacement current equal to the charging current.', 'CV is the charge (in μC). Divide by the time.', 'μ means 10⁻⁶, not 10⁻³.'] } } },

    { id: 'emw6', type: 'num', unit: '', make(r) {
        const [p, q] = r.pick([[3, 2], [6, 4], [9, 6], [6, 5], [12, 10], [12, 5], [24, 10]]), E0 = r.pick([10, 20, 30, 50, 60]);
        return { v: { p, q, E0, pq: DR.n(p / q) }, ans: 3 * q / p, wr: [[p / (3 * q), 0], [p / q, 1], [1, 2]] };
      },
      T: { en: { q: 'An EM wave in a medium has E = <b>{E0} sin[π({p} × 10⁸ t − {q}x)]</b> V/m (x in m, t in s). Find the refractive index of the medium. c = 3 × 10⁸ m/s.',
        s: 'ω = {p}π × 10⁸ rad/s and k = {q}π rad/m. v = ω ⁄ k = {pq} × 10⁸ m/s. n = c ⁄ v = 3 ⁄ {pq} = {ans}.',
        t: ['n = c/v, not v/c. A medium slows light, so n > 1.', '{pq} × 10⁸ m/s is the wave speed v, not n. Then n = c/v.', 'The wave speed ω/k is not 3 × 10⁸ m/s here, so the medium is not vacuum.'] } } }
  ]);
})();

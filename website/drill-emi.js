// Exam Drill chapter: Electromagnetic Induction (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const far = (a, ws) => ws.every(w => Math.abs(a - w) > Math.max(0.03, 0.02 * Math.abs(a)));

  DR.add('emi', { subj: 'physics', name: { en: 'Electromagnetic Induction' }, sub: { en: 'Flux change, motional emf, self and mutual inductance, stored energy, Lenz’s law' } }, [
    { id: 'emi1', type: 'num', unit: 'V', make(r) {
        for (;;) {
          const N = r.pick([50, 100, 200, 500]), B = r.pick([0.1, 0.2, 0.4, 0.5]), A = r.pick([10, 20, 40, 50, 100]), t = r.pick([0.05, 0.1, 0.2, 0.5]), flip = r() < .5;
          const f = flip ? 2 : 1, dphi = f * B * A / 10000, e = N * dphi / t;
          if (ok2(e) && e >= 0.1 && e <= 100 && ok2(e / N) && e / N >= 0.01) return { v: { N, B: DR.n(B), A, t: DR.n(t), actI: flip ? 1 : 0, ch: (flip ? '2 × ' : '') + DR.n(B) + ' × ' + A + ' × 10⁻⁴' },
            ans: e, wr: [[e / N, 0], [flip ? e / 2 : 2 * e, 1], [100 * e, 2]] };
        }
      },
      T: { en: { w: { act: ['the field is switched off', 'the coil is turned through 180°'] },
        q: 'A coil of <b>{N} turns</b> and area <b>{A} cm²</b> is held at right angles to a field of <b>{B} T</b>. In <b>{t} s</b>, {act}. Find the average induced emf (in V).',
        s: 'Change of flux per turn = {ch} Wb. e = N ΔΦ ⁄ Δt = {N} × {ch} ⁄ {t} = {ans} V.',
        t: ['Every turn adds its own emf: multiply by N = {N}.', 'Switching off changes the flux by BA. Turning through 180° reverses it, a change of 2BA.', '1 cm² = 10⁻⁴ m², not 10⁻² m².'] } } },

    { id: 'emi2', type: 'num', unit: 'N', make(r) {
        for (;;) {
          const B = r.pick([0.5, 1, 2]), L = r.pick([20, 40, 50, 100]), v = r.pick([2, 4, 5, 10]), R = r.pick([1, 2, 4, 5, 10]);
          const l = L / 100, e = B * l * v, I = e / R, F = B * I * l;
          if (ok2(F) && ok2(I) && F >= 0.01 && far(F, [I, e, F * v])) return { v: { B: DR.n(B), L, v, R, e: DR.n(e), I: DR.n(I), l: DR.n(l) }, ans: F, wr: [[I, 0], [e, 1], [F * v, 2]] };
        }
      },
      T: { en: { q: 'A rod of length <b>{L} cm</b> slides at a steady <b>{v} m/s</b> on rails in a field of <b>{B} T</b> (rod, rails and field all at right angles). The circuit resistance is <b>{R} Ω</b>. What force (in N) keeps the rod moving?',
        s: 'e = BLv = {B} × {l} × {v} = {e} V. I = e ⁄ R = {I} A. The magnetic force BIL must be balanced: F = {B} × {I} × {l} = {ans} N.',
        t: ['That is the current in A. The force is BIL.', 'That is the emf BLv in volts, not a force.', 'That is the power Fv in watts; divide by v.'] } } },

    { id: 'emi3', type: 'num', unit: 'mH', make(r) {
        for (;;) {
          const M = r.pick([20, 50, 100, 200, 250, 400, 500]), dI = r.pick([2, 3, 4, 5, 6]), t = r.pick([0.1, 0.2, 0.5]), I1 = r.pick([1, 2, 3]);
          const e = M / 1000 * dI / t;
          if (ok2(e) && e >= 0.1 && ok2(1000 * e * t / (I1 + dI))) return { v: { e: DR.n(e), I1, I2: I1 + dI, dI, t: DR.n(t) }, ans: M,
            wr: [[1000 * e * t / (I1 + dI), 0], [1000 * e / (dI * t), 1], [M / 1000, 2]] };
        }
      },
      T: { en: { q: 'The current in coil P rises steadily from <b>{I1} A</b> to <b>{I2} A</b> in <b>{t} s</b>. An emf of <b>{e} V</b> is induced in a nearby coil Q. Find their mutual inductance (in mH).',
        s: 'e = M ΔI ⁄ Δt, so M = e Δt ⁄ ΔI = {e} × {t} ⁄ {dI} H. Multiply by 1000: M = {ans} mH.',
        t: ['Use the change in current, {I2} − {I1} = {dI} A, not the final current.', 'M = e·Δt/ΔI: the time goes on top.', 'That is the answer in henry. 1 H = 1000 mH.'] } } },

    { id: 'emi4', type: 'num', unit: 'mJ', make(r) {
        for (;;) {
          const L = r.pick([20, 40, 50, 100, 200, 250]), I1 = r.pick([1, 2, 3]), I2 = I1 + r.pick([1, 2, 3]);
          const U = L * (I2 * I2 - I1 * I1) / 2;
          if (ok2(U)) return { v: { L, I1, I2, s1: I1 * I1, s2: I2 * I2 }, ans: U,
            wr: [[L * (I2 - I1) * (I2 - I1) / 2, 0], [2 * U, 1], [L * I2 * I2 / 2, 2]] };
        }
      },
      T: { en: { q: 'The current in an inductor of <b>{L} mH</b> is increased from <b>{I1} A</b> to <b>{I2} A</b>. How much extra energy (in mJ) is stored in it?',
        s: 'U = ½LI². Extra energy = ½ × {L} × ({s2} − {s1}) = {ans} mJ (mH × A² gives mJ).',
        t: ['Energy goes with I²: take I₂² − I₁², not (I₂ − I₁)².', 'You forgot the ½ in U = ½LI².', 'That is the final energy. The question asks for the extra energy.'] } } },

    { id: 'emi5', type: 'num', unit: 'mA', make(r) {
        for (;;) {
          const B = r.pick([0.2, 0.5, 1, 2]), A1 = r.pick([100, 200, 400, 500]), fA = r.pick([0.25, 0.5, 0.75]), t = r.pick([0.1, 0.2, 0.5]), R = r.pick([2, 4, 5, 10]);
          const A2 = A1 * fA, dA = A1 - A2, I = 0.1 * B * dA / (R * t);
          if (Number.isInteger(A2) && ok2(I) && I >= 0.1 && ok2(0.1 * B * dA / R)) return { v: { B: DR.n(B), A1, A2, t: DR.n(t), R, dA, e: DR.n(0.1 * B * dA / t) }, ans: I,
            wr: [[0.1 * B * A1 / (R * t), 0], [0.1 * B * dA / R, 1], [0.1 * B * dA / t, 2]] };
        }
      },
      T: { en: { q: 'A wire loop of resistance <b>{R} Ω</b> lies at right angles to a field of <b>{B} T</b>. Its area is squeezed from <b>{A1} cm²</b> to <b>{A2} cm²</b> in <b>{t} s</b>. Find the average induced current (in mA).',
        s: 'e = B ΔA ⁄ Δt = {B} × {dA} × 10⁻⁴ ⁄ {t} V = {e} mV. I = e ⁄ R = {e} ⁄ {R} = {ans} mA.',
        t: ['Only the change in area ({dA} cm²) changes the flux.', 'You forgot to divide by the time {t} s (that gives charge, not current).', 'That is the emf in mV. Divide by R = {R} Ω.'] } } },

    { id: 'emi6', type: 'mcq', make(r) {
        for (;;) {
          const A = r.pick([50, 100, 200, 400]), rate = r.pick([0.1, 0.2, 0.5, 1]), R = r.pick([2, 4, 5]);
          const e = 0.1 * A * rate, I = e / R;
          if (!ok2(I) || I < 0.1) continue;
          const into = r() < .5, inc = r() < .5, ind = inc ? (into ? 1 : 0) : (into ? 0 : 1); // ind: 0 into, 1 out of the page
          const cw = ind === 0, sym = c => c ? '↻ ' : '↺ ';
          const o = (c, m, t) => [{ h: sym(c) + DR.n(m) + ' mA', k: (c ? 'c' : 'a') + Math.round(m * 1000), x: (c ? 1 : -1) * m }, t];
          return { v: { A, R, rate: DR.n(rate), e: DR.n(e), I: DR.n(I), dirI: into ? 0 : 1, chgI: inc ? 0 : 1, indI: ind, rotI: cw ? 0 : 1 },
            ans: o(cw, I)[0], wr: [o(!cw, I, 0), o(cw, e, 1), o(!cw, e, 2)] };
        }
      },
      T: { en: { w: { dir: ['into the page', 'out of the page'], chg: ['increasing', 'decreasing'], ind: ['into the page', 'out of the page'], rot: ['clockwise', 'anticlockwise'] },
        q: 'A loop of area <b>{A} cm²</b> and resistance <b>{R} Ω</b> lies in the plane of the page. A uniform field {dir} is <b>{chg}</b> at <b>{rate} T/s</b>. The induced current, seen from the front (↻ clockwise, ↺ anticlockwise), is',
        s: 'The flux {dir} is {chg}, so the induced current makes a field {ind} to oppose the change (Lenz’s law): it flows {rot}. e = A·dB/dt = {A} × 10⁻⁴ × {rate} V = {e} mV. I = e ⁄ R = {I} mA → {ans}.',
        t: ['Wrong direction: the induced current opposes the change in flux (Lenz’s law).', 'That is the emf in mV. Divide by R = {R} Ω.', 'Two slips: the induced current opposes the change, and you must divide the emf by R.'] } } }
  ]);
})();

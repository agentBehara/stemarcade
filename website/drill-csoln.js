// Exam Drill chapter: Solutions (AP Inter 2nd year chemistry / JEE Main). Original problems.
(function () {
  const SP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = x => { // x = m × 10^e with a short mantissa
    let e = Math.floor(Math.log10(x) + 1e-9), m = Math.round(x / Math.pow(10, e) * 100) / 100;
    if (m >= 10) { m /= 10; e++; }
    const h = (m === 1 ? '1' : DR.n(m)) + ' × 10' + String(e).split('').map(c => SP[c]).join('');
    return { h, k: 'sc' + h, x: Math.log10(x) };
  };
  const fm = x => String(Math.round(x * 10000) / 10000);
  const clean = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const SOL = [['urea', 'NH₂CONH₂', 60], ['glucose', 'C₆H₁₂O₆', 180], ['sucrose', 'C₁₂H₂₂O₁₁', 342]];

  DR.add('csoln', { subj: 'chemistry', name: { en: 'Solutions' }, sub: { en: "Henry's law, Raoult's law, colligative properties, van't Hoff factor" } }, [
    { id: 'csoln1', type: 'mcq', make(r) {
        for (;;) {
          const p = r.pick([0.5, 0.8, 1.2, 2, 2.5, 4, 5]), K = r.pick([20, 25, 40, 50, 80, 100]);
          const x = p / (K * 1000), m = x / Math.pow(10, Math.floor(Math.log10(x) + 1e-9));
          if (!clean(m)) continue;
          return { v: { p: DR.n(p), K }, ans: sci(x), wr: [[sci(p * K * 1000), 0], [sci(p / K), 1], [sci(K * 1000 / p), 2]] };
        }
      },
      T: { en: { q: 'A gas has Henry\'s law constant K<sub>H</sub> = <b>{K} kbar</b> in water. Its partial pressure above the water is <b>{p} bar</b>. The mole fraction of the gas in the solution is',
        s: 'p = K<sub>H</sub>·x, so x = p ⁄ K<sub>H</sub> = {p} bar ⁄ ({K} × 10³ bar) = {ans}.',
        t: ['Henry\'s law is p = K<sub>H</sub>·x, so divide p by K<sub>H</sub>; do not multiply.', 'Change kbar to bar first: 1 kbar = 1000 bar.', 'Ratio upside down: x = p ⁄ K<sub>H</sub>, and a mole fraction cannot exceed 1.'] } } },

    { id: 'csoln2', type: 'num', unit: 'mm Hg', make(r) {
        for (;;) {
          const a = r.int(1, 4), b = r.int(1, 4), n = a + b;
          if (![2, 4, 5].includes(n) || a === b) continue;
          const PA = r.int(14, 24) * 5, PB = r.int(5, 10) * 5;
          const ans = (a * PA + b * PB) / n;
          if (!clean(ans)) continue;
          const wa = 78 * a, wb = 92 * b, ma = wa / (wa + wb);
          return { v: { wa, wb, PA, PB, a, b, n, xa: DR.n(a / n), xb: DR.n(b / n) }, ans,
            wr: [[(PA + PB) / 2, 0], [(b * PA + a * PB) / n, 1], [ma * PA + (1 - ma) * PB, 2]] };
        }
      },
      T: { en: { q: '<b>{wa} g</b> of benzene (C₆H₆) is mixed with <b>{wb} g</b> of toluene (C₇H₈), forming an ideal solution. Vapour pressures of the pure liquids are <b>{PA}</b> and <b>{PB} mm Hg</b>. Find the total vapour pressure (in mm Hg). (C = 12, H = 1)',
        s: 'Moles: benzene {wa} ⁄ 78 = {a}, toluene {wb} ⁄ 92 = {b}. x(benzene) = {xa}, x(toluene) = {xb}. P = {xa} × {PA} + {xb} × {PB} = {ans} mm Hg.',
        t: ['A plain average ignores the composition. Weight each pressure by its mole fraction.', 'Mole fractions swapped: benzene\'s fraction goes with benzene\'s pressure.', 'Raoult\'s law uses mole fractions, not mass fractions. Convert grams to moles first.'] } } },

    { id: 'csoln3', type: 'num', unit: 'mm Hg', make(r) {
        for (;;) {
          const [nm, f, M] = r.pick(SOL), N = r.pick([10, 20, 25, 40, 50]), n2 = r.int(1, 4), n1 = N - n2;
          const P0 = r.pick([20, 24, 30, 40, 50, 60, 100]), ans = P0 * n1 / N;
          if (!clean(ans) || n2 * 10 > N || M * n2 > 18 * n1) continue;
          const w = M * n2, W = 18 * n1, xm = w / (w + W);
          if (P0 * (1 - xm) <= 0) continue;
          return { v: { f, M, w, W, P0, n1, n2, N, x2: fm(n2 / N), dP: fm(P0 * n2 / N) }, ans,
            wr: [[P0 * n2 / N, 0], [P0 * (1 - xm), 1], [P0 * (1 + n2 / N), 2]] };
        }
      },
      T: { en: { q: '<b>{w} g</b> of {f} (M = {M} g mol⁻¹, non-volatile) is dissolved in <b>{W} g</b> of water. The vapour pressure of pure water is <b>{P0} mm Hg</b>. Find the vapour pressure of the solution (in mm Hg).',
        s: 'Moles: solute {w} ⁄ {M} = {n2}, water {W} ⁄ 18 = {n1}. Relative lowering = x(solute) = {n2} ⁄ {N} = {x2}. ΔP = {P0} × {x2} = {dP}, so P = {P0} − {dP} = {ans} mm Hg.',
        t: ['That is the lowering ΔP. The vapour pressure of the solution is P° − ΔP.', 'Relative lowering equals the mole fraction, not the mass fraction. Convert grams to moles.', 'A non-volatile solute lowers the vapour pressure; it does not raise it.'] } } },

    { id: 'csoln4', type: 'num', unit: '°C', make(r) {
        for (;;) {
          const [nm, f, M] = r.pick(SOL), W = r.pick([100, 200, 250, 500]), m = r.pick([0.5, 1, 1.5, 2]);
          const w = m * M * W / 1000;
          if (Math.abs(w * 10 - Math.round(w * 10)) > 1e-9) continue;
          const dT = 1.86 * m;
          return { v: { f, M, w: DR.n(w), W, n: fm(m * W / 1000), kg: fm(W / 1000), m: DR.n(m), dT: DR.n(dT) }, ans: -dT,
            wr: [[dT, 0], [-0.52 * m, 1], [-2 * dT, 2]] };
        }
      },
      T: { en: { q: '<b>{w} g</b> of {f} (M = {M} g mol⁻¹) is dissolved in <b>{W} g</b> of water. Find the freezing point of the solution (in °C). K<sub>f</sub> = 1.86 and K<sub>b</sub> = 0.52 K kg mol⁻¹.',
        s: 'n = {w} ⁄ {M} = {n} mol; molality m = {n} ⁄ {kg} = {m} mol kg⁻¹. ΔT<sub>f</sub> = K<sub>f</sub>·m = 1.86 × {m} = {dT} K. Freezing point = 0 − {dT} = {ans} °C.',
        t: ['The freezing point is lowered: it is 0 − ΔT<sub>f</sub>, below 0 °C.', 'K<sub>b</sub> is for boiling point elevation. Use K<sub>f</sub> for freezing.', 'This solute does not ionise in water, so i = 1.'] } } },

    { id: 'csoln5', type: 'num', unit: 'g mol⁻¹', make(r) {
        const S = [['CaCl₂', 111, 3], ['MgCl₂', 95, 3], ['Na₂SO₄', 142, 3], ['K₂SO₄', 174, 3], ['AlCl₃', 133.5, 4]];
        for (;;) {
          const [f, M, n] = r.pick(S), al = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]);
          const i = 1 + (n - 1) * al, ans = M / i;
          if (!clean(ans)) continue;
          return { v: { f, M: DR.n(M), n, al: DR.n(al), pc: Math.round(al * 100), i: DR.n(i), n1: n - 1 }, ans,
            wr: [[M / (1 + al), 0], [M * i, 1], [M / n, 2]] };
        }
      },
      T: { en: { q: '{f} (molar mass <b>{M} g mol⁻¹</b>) is <b>{pc}%</b> dissociated in a dilute aqueous solution. What molar mass (in g mol⁻¹) will a colligative-property measurement give?',
        s: '{f} gives n = {n} ions. i = 1 + (n − 1)α = 1 + {n1} × {al} = {i}. Observed molar mass = normal ⁄ i = {M} ⁄ {i} = {ans} g mol⁻¹.',
        t: ['i = 1 + α only for a salt giving 2 ions. {f} gives {n} ions, so i = 1 + (n − 1)α.', 'More particles give a bigger effect, so the observed molar mass is smaller: divide by i.', 'That assumes 100% dissociation (i = n). Here only {pc}% dissociates.'] } } },

    { id: 'csoln6', type: 'num', unit: 'atm', make(r) {
        for (;;) {
          const [nm, f, M] = r.pick(SOL), c = r.pick([0.05, 0.1, 0.2, 0.25, 0.5]), V = r.pick([100, 200, 250, 500]);
          const w = c * V / 1000 * M;
          if (!clean(w) || w > 100) continue;
          const ans = c * 0.082 * 300;
          return { v: { f, M, w: DR.n(w), V, VL: fm(V / 1000), n: fm(c * V / 1000), c: DR.n(c) }, ans,
            wr: [[c * 0.082 * 27, 0], [c * 8.314 * 300, 1], [w * 0.082 * 300 / (V / 1000), 2]] };
        }
      },
      T: { en: { q: '<b>{w} g</b> of {f} (M = {M} g mol⁻¹) is dissolved in water to make <b>{V} mL</b> of solution at <b>27 °C</b>. Find its osmotic pressure (in atm). R = 0.082 L atm mol⁻¹ K⁻¹.',
        s: 'n = {w} ⁄ {M} = {n} mol in {VL} L, so C = {c} mol L⁻¹. π = CRT = {c} × 0.082 × 300 = {ans} atm.',
        t: ['Use kelvin: T = 27 + 273 = 300 K.', 'With π in atm use R = 0.082 L atm mol⁻¹ K⁻¹, not 8.314.', 'π = (n ⁄ V)RT uses moles, not grams. Divide the mass by M first.'] } } }
  ]);
})();

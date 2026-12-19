// Exam Drill chapter: States of Matter - Gases and Liquids (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const rd = x => Math.round(x * 100) / 100;
  const dist = a => new Set(a.map(x => Math.round(x * 100))).size === a.length;
  const GAS = { 'H₂': 2, 'He': 4, 'CH₄': 16, 'Ne': 20, 'N₂': 28, 'O₂': 32, 'Ar': 40, 'CO₂': 44, 'SO₂': 64 };
  const GN = Object.keys(GAS);

  DR.add('cgas', { subj: 'chemistry', name: { en: 'States of Matter: Gases' }, sub: { en: 'Gas laws, ideal gas, Dalton, Graham, molecular speeds, Z, kinetic energy' } }, [
    { id: 'cgas1', type: 'num', unit: 'L', make(r) {
        for (;;) {
          const [T1, T2] = r.shuffle([300, 350, 400, 450, 500, 600]).slice(0, 2);
          const [P1, P2] = r.shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 2);
          const V1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]);
          const V2 = V1 * P1 * T2 / (P2 * T1);
          if (!ok2(V2) || V2 > 200) continue;
          const t1 = T1 - 273, t2 = T2 - 273;
          const wr = [V1 * P1 * t2 / (P2 * t1), V1 * P2 * T2 / (P1 * T1), V1 * P1 * T1 / (P2 * T2)].map(rd);
          if (!dist([V2].concat(wr))) continue;
          return { v: { V1, P1, P2, T1, T2, t1, t2 }, ans: V2, wr: [[wr[0], 0], [wr[1], 1], [wr[2], 2]] };
        }
      },
      T: { en: { q: 'A gas occupies <b>{V1} L</b> at <b>{P1} atm</b> and <b>{t1} °C</b>. Find its volume (in L) at <b>{P2} atm</b> and <b>{t2} °C</b>.',
        s: 'Use kelvin: T₁ = {t1} + 273 = {T1} K, T₂ = {t2} + 273 = {T2} K. P₁V₁ ⁄ T₁ = P₂V₂ ⁄ T₂, so V₂ = {V1} × ({P1} ⁄ {P2}) × ({T2} ⁄ {T1}) = {ans} L.',
        t: ['Gas laws need kelvin temperatures. Add 273 to the °C values first.', 'Pressure ratio upside down: higher pressure means smaller volume (Boyle), so multiply by P₁ ⁄ P₂.', 'Temperature ratio upside down: volume grows with temperature (Charles), so multiply by T₂ ⁄ T₁.'] } } },

    { id: 'cgas2', type: 'mcq', make(r) {
        for (;;) {
          const gas = r.pick(['N₂', 'O₂', 'Cl₂']), M = { 'N₂': 28, 'O₂': 32, 'Cl₂': 71 }[gas];
          const T = r.pick([300, 400, 500, 600]), k = r.pick([0.1, 0.2, 0.25, 0.5, 1]);
          const Z = r.pick([0.8, 0.9, 1.1, 1.2, 1.25, 0.75]);
          const P = 0.082 * T * k, d = M * k / Z;
          if (!ok2(P) || !ok2(d)) continue;
          const t = T - 273, di = rd(M * k);
          const wr = [rd(1 / Z), rd(Z / 2), rd(Z * T / t)];
          if (!dist([Z].concat(wr))) continue;
          return { v: { gas, M, T, t, P: DR.n(P), d: DR.n(d), di: DR.n(di), rdI: Z < 1 ? 0 : 1 }, ans: Z, wr: [[wr[0], 0], [wr[1], 1], [wr[2], 2]] };
        }
      },
      T: { en: { w: { rd: ['Z is less than 1, so attractive forces dominate and the gas is easier to compress than an ideal gas.', 'Z is more than 1, so repulsive forces dominate and the gas is harder to compress than an ideal gas.'] },
        q: 'The density of {gas} is <b>{d} g L⁻¹</b> at <b>{P} atm</b> and <b>{t} °C</b>. Find its compressibility factor Z. R = 0.082 L atm mol⁻¹ K⁻¹.',
        s: 'T = {T} K, M({gas}) = {M} g mol⁻¹. An ideal gas would have d = PM ⁄ RT = {P} × {M} ⁄ (0.082 × {T}) = {di} g L⁻¹. Z = PV<sub>m</sub> ⁄ RT = PM ⁄ (dRT) = {di} ⁄ {d} = {ans}. {rd}',
        t: ['Upside down: Z = PM ⁄ (dRT), so the real density goes in the denominator.', '{gas} is diatomic: use the molar mass of the molecule, {M} g mol⁻¹, not the atomic mass.', 'Use kelvin: {t} °C = {T} K.'] } } },

    { id: 'cgas3', type: 'num', unit: 'atm', make(r) {
        for (;;) {
          const [A, B] = r.shuffle(GN).slice(0, 2);
          const nA = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), nB = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
          const P = r.int(1, 12), n = nA + nB, pA = nA / n * P;
          const wA = nA * GAS[A], wB = nB * GAS[B];
          if (!ok2(pA) || !ok2(wA) || !ok2(wB) || nA === nB) continue;
          const wr = [rd(wA / (wA + wB) * P), rd(nB / n * P), rd(P / 2)];
          if (!dist([pA].concat(wr))) continue;
          return { v: { A, B, wA: DR.n(wA), wB: DR.n(wB), MA: GAS[A], MB: GAS[B], nA: DR.n(nA), nB: DR.n(nB), n: DR.n(n), P }, ans: pA, wr: [[wr[0], 0], [wr[1], 1], [wr[2], 2]] };
        }
      },
      T: { en: { q: 'A vessel holds <b>{wA} g</b> of {A} and <b>{wB} g</b> of {B}. The total pressure is <b>{P} atm</b>. Find the partial pressure (in atm) of {A}.',
        s: 'Moles: {A} = {wA} ⁄ {MA} = {nA}, {B} = {wB} ⁄ {MB} = {nB}, total = {n}. Dalton: p({A}) = x({A}) × P = ({nA} ⁄ {n}) × {P} = {ans} atm.',
        t: ['Use the mole fraction, not the mass fraction. Convert grams to moles first.', 'That is the partial pressure of {B}.', 'The pressure is not shared equally: it is shared in the ratio of moles.'] } } },

    { id: 'cgas4', type: 'num', unit: 's', make(r) {
        const [l, lM, h, hM, k] = r.pick([['H₂', 2, 'O₂', 32, 4], ['He', 4, 'CH₄', 16, 2], ['CH₄', 16, 'SO₂', 64, 2], ['He', 4, 'SO₂', 64, 4]]);
        const swap = r() < 0.5;
        const [A, MA, B, MB] = swap ? [h, hM, l, lM] : [l, lM, h, hM];
        const t = 4 * r.int(3, 30), vol = r.pick([50, 100, 200, 250, 500]);
        const ans = t * Math.sqrt(MB / MA);
        return { v: { A, B, MA, MB, t, vol }, ans, wr: [[t * Math.sqrt(MA / MB), 0], [t * MB / MA, 1], [t * MA / MB, 2]] };
      },
      T: { en: { q: 'Under the same conditions, <b>{vol} mL</b> of {A} effuses through a pinhole in <b>{t} s</b>. How long (in s) will the same volume of {B} take?',
        s: 'Graham: rate ∝ 1 ⁄ √M, so time ∝ √M. t({B}) = {t} × √({MB} ⁄ {MA}) = {ans} s.',
        t: ['Upside down: a heavier gas effuses more slowly, so it takes more time.', 'Graham\'s law uses the square root of the molar mass ratio.', 'Two mistakes: the ratio needs a square root, and a heavier gas takes longer.'] } } },

    { id: 'cgas5', type: 'num', unit: 'K', make(r) {
        for (;;) {
          const [A, B] = r.shuffle(GN).slice(0, 2), MA = GAS[A], MB = GAS[B];
          const aI = r.int(0, 1), bI = 1 - aI, f = [3, 2], fa = f[aI], fb = f[bI];
          const T = 50 * r.int(4, 20), T2 = fb * T * MA / (fa * MB);
          if (!ok2(T2) || T2 < 20 || T2 > 5000) continue;
          const wr = [T * MA / MB, fa * T * MA / (fb * MB), fb * T * MB / (fa * MA)].map(rd);
          if (!dist([T2].concat(wr))) continue;
          return { v: { A, B, MA, MB, T, fa, fb, saI: aI, sbI: bI }, ans: T2, wr: [[wr[0], 0], [wr[1], 1], [wr[2], 2]] };
        }
      },
      T: { en: { w: { sa: ['rms speed', 'most probable speed'], sb: ['rms speed', 'most probable speed'] },
        q: 'At what temperature (in K) will the <b>{sa}</b> of {A} molecules equal the <b>{sb}</b> of {B} molecules at <b>{T} K</b>?',
        s: 'u<sub>rms</sub> = √(3RT ⁄ M), u<sub>mp</sub> = √(2RT ⁄ M). Set {fa}RT′ ⁄ {MA} = {fb}R × {T} ⁄ {MB}, so T′ = {fb} × {T} × {MA} ⁄ ({fa} × {MB}) = {ans} K.',
        t: ['The two speeds are different: rms uses 3RT ⁄ M and most probable uses 2RT ⁄ M.', 'Factors swapped: the rms speed has 3RT ⁄ M and the most probable speed has 2RT ⁄ M.', 'Molar masses swapped: a heavier gas needs a higher temperature for the same speed.'] } } },

    { id: 'cgas6', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const gas = r.pick(GN), M = GAS[gas], n = r.pick([0.5, 2, 1.5, 0.25, 4, 3]), T = 100 * r.int(2, 8);
          const ans = n * 1.5 * 8.314 * T, w = n * M;
          if (!ok2(ans) || !ok2(w)) continue;
          return { v: { gas, M, w: DR.n(w), n: DR.n(n), T, E1: DR.n(1.5 * 8.314 * T) }, ans: rd(ans), wr: [[rd(1.5 * 8.314 * T), 0], [rd(n * 8.314 * T), 1], [rd(w * 1.5 * 8.314 * T), 2]] };
        }
      },
      T: { en: { q: 'Find the total translational kinetic energy (in J) of <b>{w} g</b> of {gas} at <b>{T} K</b>. R = 8.314 J mol⁻¹ K⁻¹.',
        s: 'Kinetic energy per mole = (3 ⁄ 2)RT = 1.5 × 8.314 × {T} = {E1} J. Moles = {w} ⁄ {M} = {n}. Total = {n} × {E1} = {ans} J.',
        t: ['That is the energy of one mole. Multiply by the number of moles.', 'Kinetic energy per mole is (3 ⁄ 2)RT, not RT.', 'Convert grams to moles first: divide by the molar mass.'] } } }
  ]);
})();

// Exam Drill chapter: Thermodynamics (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const rd = x => Math.round(x * 100) / 100;
  const dist = a => new Set(a.map(x => Math.round(x * 1000))).size === a.length;

  DR.add('thd', { subj: 'physics', name: { en: 'Thermodynamics' }, sub: { en: 'First law, work in processes, heat engines, refrigerators' } }, [
    { id: 'thd1', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const Q = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800]), W = r.pick([50, 100, 150, 200, 250, 300, 400]);
          const hqI = r.int(0, 1), wkI = r.int(0, 1);
          if (Q === W) continue;
          const Qs = hqI ? -Q : Q, Ws = wkI ? -W : W, ans = Qs - Ws;
          return { v: { Q, W, hqI, wkI, Qs: DR.n(Qs), Ws: DR.n(Ws), ex: DR.n(Qs) + (Ws < 0 ? ' + ' : ' − ') + W }, ans,
            wr: [[Qs + Ws, 0], [Q - Ws, 1], [Qs - W, 2]] };
        }
      },
      T: { en: { w: { hq: ['absorbs', 'gives out'], wk: ['by the gas', 'on the gas'] }, q: 'A gas <b>{hq}</b> <b>{Q} J</b> of heat, and <b>{W} J</b> of work is done <b>{wk}</b>. Find the change in its internal energy (in J).',
        s: 'Signs: heat taken in is +, heat given out is −; work done by the gas is +, work done on it is −. So Q = {Qs} J, W = {Ws} J. ΔU = Q − W = {ex} = {ans} J.',
        t: ['The first law is ΔU = Q − W, where W is work done by the gas.', 'Heat given out by the gas is negative.', 'Work done on the gas is negative W, so it adds to ΔU.'] } } },

    { id: 'thd2', type: 'num', unit: 'J', make(r) {
        const n = r.pick([1, 2]), T = r.pick([300, 400, 500, 600]), k = r.pick([2, 3]), x = Math.pow(2, k);
        const nRT = rd(n * 8.3 * T);
        return { v: { n, T, x, k, nRT }, ans: rd(nRT * 0.7 * k), wr: [[nRT * x, 0], [rd(nRT * 0.7), 1], [nRT * (x - 1), 2]] };
      },
      T: { en: { q: '<b>{n} mol</b> of an ideal gas expands isothermally at <b>{T} K</b> until its volume becomes <b>{x} times</b> the original. Find the work done by the gas (in J). R = 8.3 J/mol K, ln 2 = 0.7.',
        s: 'W = nRT ln(V₂ ⁄ V₁) = {n} × 8.3 × {T} × ln {x}. ln {x} = {k} × ln 2 = {k} × 0.7. W = {nRT} × {k} × 0.7 = {ans} J.',
        t: ['Use the logarithm of the volume ratio, not the ratio itself.', 'ln {x} = {k} ln 2, not ln 2.', 'P(V₂ − V₁) is for constant pressure. In an isothermal process the pressure falls.'] } } },

    { id: 'thd3', type: 'num', unit: 'J', make(r) {
        const n = r.pick([1, 2, 3, 4]), dT = r.pick([10, 20, 50, 100]), gasI = r.int(0, 1);
        const cv = gasI ? 2.5 : 1.5, cp = cv + 1, ocp = gasI ? 2.5 : 3.5;
        const f = c => rd(n * c * 8.3 * dT);
        return { v: { n, dT, gasI, cv: fr(cv * 2, 2), cp: fr(cp * 2, 2) }, ans: f(cp), wr: [[f(cv), 0], [f(1), 1], [f(ocp), 2]] };
      },
      T: { en: { w: { gas: ['monatomic', 'diatomic'] }, q: '<b>{n} mol</b> of a <b>{gas}</b> ideal gas is heated at constant pressure so that its temperature rises by <b>{dT} K</b>. How much heat is supplied (in J)? R = 8.3 J/mol K.',
        s: 'For this gas C<sub>v</sub> = {cv} R, so C<sub>p</sub> = C<sub>v</sub> + R = {cp} R. Q = n C<sub>p</sub> ΔT = {n} × {cp} × 8.3 × {dT} = {ans} J.',
        t: ['At constant pressure use C<sub>p</sub>, not C<sub>v</sub>. The gas also does work.', 'nRΔT is only the work done by the gas. The internal energy also rises.', 'Check the gas: monatomic C<sub>p</sub> = 5R/2, diatomic C<sub>p</sub> = 7R/2.'] } } },

    { id: 'thd4', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const n = r.pick([1, 2]), gasI = r.int(0, 1), dT = gasI ? r.pick([70, 140, 210]) : r.pick([30, 60, 90, 120, 150]), T1 = r.pick([400, 500, 600]);
          const g = gasI ? 1.4 : 5 / 3, nR = n * 8.3 * dT;
          const ans = rd(nR / (g - 1)), w = [nR / g, nR, nR * (g - 1)];
          if (w.every(ok2) && ok2(nR / (g - 1))) return { v: { n, gasI, T1, T2: T1 - dT, dT, gm: gasI ? fr(7, 5) : fr(5, 3), g1: gasI ? fr(2, 5) : fr(2, 3), nR: rd(nR) }, ans,
            wr: [[rd(w[0]), 0], [rd(w[1]), 1], [rd(w[2]), 2]] };
        }
      },
      T: { en: { w: { gas: ['monatomic', 'diatomic'] }, q: '<b>{n} mol</b> of a <b>{gas}</b> ideal gas expands adiabatically and its temperature falls from <b>{T1} K</b> to <b>{T2} K</b>. Find the work done by the gas (in J). R = 8.3 J/mol K.',
        s: 'γ = {gm}, so γ − 1 = {g1}. W = nR(T₁ − T₂) ⁄ (γ − 1) = {n} × 8.3 × {dT} ⁄ {g1} = {nR} ⁄ {g1} = {ans} J.',
        t: ['Divide by γ − 1, not by γ.', 'nRΔT is the work at constant pressure. For an adiabatic process divide by γ − 1.', 'Divide by (γ − 1), do not multiply.'] } } },

    { id: 'thd5', type: 'num', unit: 'K', make(r) {
        for (;;) {
          const [e1, e2] = r.pick([[20, 40], [25, 50], [40, 60], [20, 50], [50, 75], [40, 50], [25, 40], [20, 60], [30, 40], [50, 60]]), T2 = r.pick([240, 280, 300, 360, 400, 420, 480, 600]);
          const T1 = T2 / (1 - e1 / 100), T1n = T2 / (1 - e2 / 100), ans = T1n - T1;
          const w = [T1n, T1 * e2 / e1 - T1, T2 / (e2 / 100) - T2 / (e1 / 100)];
          if (Number.isInteger(rd(T1)) && Number.isInteger(rd(T1n)) && w.every(ok2) && dist([ans].concat(w))) return { v: { e1, e2, T2, T1: rd(T1), T1n: rd(T1n) }, ans: rd(ans), wr: [[rd(w[0]), 0], [rd(w[1]), 1], [rd(w[2]), 2]] };
        }
      },
      T: { en: { q: 'A Carnot engine has efficiency <b>{e1}%</b> with its sink at <b>{T2} K</b>. Keeping the sink the same, by how much (in K) must the source temperature be raised to make the efficiency <b>{e2}%</b>?',
        s: 'η = 1 − T₂ ⁄ T₁, so T₁ = T₂ ⁄ (1 − η). Now: T₁ = {T2} ⁄ (1 − {e1}/100) = {T1} K. Needed: {T2} ⁄ (1 − {e2}/100) = {T1n} K. Rise = {T1n} − {T1} = {ans} K.',
        t: ['That is the new source temperature. The question asks for the rise.', 'Efficiency is not proportional to T₁. Use η = 1 − T₂/T₁.', 'T₂/T₁ = 1 − η, not η.'] } } },

    { id: 'thd6', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const [c2, c1] = r.pick([[-23, 27], [-3, 27], [-13, 27], [-33, 27], [7, 47], [-73, 27], [-18, 32], [-23, 77]]), W = r.pick([100, 200, 250, 300, 500]);
          const T2 = c2 + 273, T1 = c1 + 273, ans = W * T2 / (T1 - T2);
          const w = [W * c2 / (c1 - c2), W * T1 / (T1 - T2), W * (T1 - T2) / T2];
          if (ok2(ans) && w.every(ok2)) return { v: { c1, c2: DR.n(c2), T1, T2, d: T1 - T2, W, cop: DR.n(T2 / (T1 - T2)) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'An ideal (Carnot) refrigerator keeps its inside at <b>{c2} °C</b> in a room at <b>{c1} °C</b>. If <b>{W} J</b> of work is done on it, how much heat (in J) does it remove from the inside?',
        s: 'In kelvin: T₂ = {T2} K, T₁ = {T1} K. COP = T₂ ⁄ (T₁ − T₂) = {T2} ⁄ {d} = {cop}. Heat removed = COP × W = {cop} × {W} = {ans} J.',
        t: ['Temperatures must be in kelvin, not °C.', 'That is the heat given out to the room (Q₂ + W).', 'COP is T₂/(T₁ − T₂), not its reciprocal.'] } } }
  ]);
})();

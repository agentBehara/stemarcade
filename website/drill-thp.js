// Exam Drill chapter: Thermal Properties of Matter (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const dist = a => new Set(a.map(x => Math.round(x * 1000))).size === a.length;

  DR.add('thp', { subj: 'physics', name: { en: 'Thermal Properties of Matter' }, sub: { en: 'Expansion, calorimetry, latent heat, cooling, conduction, radiation' } }, [
    { id: 'thp1', type: 'num', unit: '%', make(r) {
        for (;;) {
          const a = r.pick([10, 12, 16, 18, 20, 24]), T1 = r.pick([20, 25, 30]), dT = r.pick([50, 100, 150, 200, 250]), T2 = T1 + dT;
          const ans = 2 * a * dT / 1e4;
          if (ok2(ans) && ok2(a * dT / 1e4) && ok2(3 * a * dT / 1e4) && ok2(2 * a * T2 / 1e4) && dist([ans, a * dT / 1e4, 3 * a * dT / 1e4, 2 * a * T2 / 1e4])) return { v: { a, T1, T2, dT, a2: 2 * a }, ans, wr: [[a * dT / 1e4, 0], [3 * a * dT / 1e4, 1], [2 * a * T2 / 1e4, 2]] };
        }
      },
      T: { en: { q: 'A metal plate with linear expansion coefficient α = <b>{a} × 10⁻⁶ /°C</b> is heated from <b>{T1} °C</b> to <b>{T2} °C</b>. By what percentage does its area increase?',
        s: 'Area coefficient β = 2α = {a2} × 10⁻⁶ /°C. ΔA ⁄ A = β ΔT = {a2} × 10⁻⁶ × {dT}. As a percentage: {ans} %.',
        t: ['That is the change in length. For area use β = 2α.', 'β = 3α is for volume. For area use 2α.', 'Use the rise in temperature ΔT = {dT} °C, not the final temperature.'] } } },

    { id: 'thp2', type: 'num', unit: 'cm³', make(r) {
        for (;;) {
          const V = r.pick([200, 500, 1000]), dT = r.pick([40, 50, 80, 100]), g = r.pick([18, 20, 40, 50]), a = r.pick([8, 9, 10]);
          const f = (x) => V * dT * x * 1e-6, ans = f(g * 10 - 3 * a);
          if (ok2(ans) && ok2(f(g * 10 - a)) && ok2(f(g * 10)) && ok2(f(g * 10 + 3 * a))) return { v: { V, dT, g, a, a3: 3 * a, gl: g * 10 },
            ans, wr: [[f(g * 10 - a), 0], [f(g * 10), 1], [f(g * 10 + 3 * a), 2]] };
        }
      },
      T: { en: { q: 'A glass flask is filled with <b>{V} cm³</b> of a liquid. The liquid’s volume coefficient is <b>{g} × 10⁻⁵ /°C</b> and the linear coefficient of glass is <b>{a} × 10⁻⁶ /°C</b>. Both are heated by <b>{dT} °C</b>. How much liquid overflows (in cm³)?',
        s: 'Glass volume coefficient = 3α = {a3} × 10⁻⁶. Apparent expansion coefficient = ({gl} − {a3}) × 10⁻⁶ /°C. Overflow = V × (γ − 3α) × ΔT = {V} × ({gl} − {a3}) × 10⁻⁶ × {dT} = {ans} cm³.',
        t: ['The flask expands in volume too: use 3α for glass, not α.', 'You forgot that the flask also expands, making room for some liquid.', 'The flask’s expansion makes room, so subtract it, do not add it.'] } } },

    { id: 'thp3', type: 'num', unit: '°C', make(r) {
        for (;;) {
          const m1 = r.pick([100, 120, 150, 160, 200, 240, 250, 300, 400, 500]), T1 = r.int(6, 19) * 5, m2 = r.int(1, 12) * 5;
          const ans = (m1 * T1 - 80 * m2) / (m1 + m2);
          if (ans > 0 && ok2(ans) && Number.isInteger(ans * 2) && ok2(m1 * T1 / (m1 + m2)) && ok2((m1 * T1 - 80 * m2) / m1) && ok2((m1 * T1 + 80 * m2) / (m1 + m2)))
            return { v: { m1, T1, m2, m: m1 + m2, Q1: m1 * T1, L: 80 * m2 }, ans, wr: [[m1 * T1 / (m1 + m2), 0], [(m1 * T1 - 80 * m2) / m1, 1], [(m1 * T1 + 80 * m2) / (m1 + m2), 2]] };
        }
      },
      T: { en: { q: '<b>{m2} g</b> of ice at 0 °C is dropped into <b>{m1} g</b> of water at <b>{T1} °C</b>. Find the final temperature (in °C). Latent heat of ice = 80 cal/g, specific heat of water = 1 cal/g °C. Ignore heat loss.',
        s: 'Heat lost by warm water = heat to melt the ice + heat to warm the melted ice. {m1}({T1} − T) = {m2} × 80 + {m2} × T, so {Q1} − {L} = {m} T, giving T = {ans} °C.',
        t: ['You forgot the heat needed to melt the ice (latent heat).', 'The melted ice ({m2} g of water) must also be warmed from 0 °C to T.', 'Melting takes heat away from the water, so the 80 cal/g term is subtracted.'] } } },

    { id: 'thp4', type: 'mcq', make(r) {
        const [p, q] = r.pick([[1, 2], [2, 1], [2, 3], [3, 2], [3, 4], [4, 3], [1, 3], [3, 1]]), b = r.pick([150, 200, 250]);
        return { v: { l1: b * p, l2: b * q }, ans: fr(Math.pow(q, 4), Math.pow(p, 4)), wr: [[fr(Math.pow(p, 4), Math.pow(q, 4)), 0], [fr(q, p), 1], [fr(q * q, p * p), 2]] };
      },
      T: { en: { q: 'Two stars A and B radiate like black bodies. Their spectra peak at <b>{l1} nm</b> and <b>{l2} nm</b>. The ratio of energy radiated per second per unit area, E<sub>A</sub> : E<sub>B</sub>, is',
        s: 'Wien: λ<sub>m</sub>T = constant, so T<sub>A</sub> ⁄ T<sub>B</sub> = {l2} ⁄ {l1}. Stefan: E ∝ T⁴, so E<sub>A</sub> ⁄ E<sub>B</sub> = ({l2} ⁄ {l1})⁴ = {ans}.',
        t: ['Upside down: a shorter peak wavelength means a hotter star.', 'That is only the temperature ratio. Stefan’s law needs the 4th power.', 'Stefan’s law uses T⁴, not T².'] } } },

    { id: 'thp5', type: 'num', unit: 'min', make(r) {
        for (;;) {
          const t0 = r.pick([20, 25, 30]), a = r.pick([60, 65, 70, 75, 80, 85, 90, 95, 100]), d1 = r.pick([5, 10, 20]), d2 = r.pick([5, 10, 20]), t1 = r.pick([2, 4, 5, 6, 10]);
          const b = a - d1, c = b - d2; if (c <= t0 + 5) continue;
          const e1 = (a + b) / 2 - t0, e2 = (b + c) / 2 - t0, ans = t1 * d2 / d1 * e1 / e2;
          const w0 = t1 * d2 / d1, w1 = t1 * d2 / d1 * (a - t0) / (b - t0), w2 = t1 * d2 / d1 * e2 / e1;
          if (ok2(ans) && ok2(w0) && ok2(w1) && ok2(w2) && dist([ans, w0, w1, w2])) return { v: { t0, a, b, c, t1, d1, d2, e1: DR.n(e1), e2: DR.n(e2) }, ans, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'A body cools from <b>{a} °C</b> to <b>{b} °C</b> in <b>{t1} min</b> in a room at <b>{t0} °C</b>. Using Newton’s law of cooling (average form), how long (in min) will it take to cool from {b} °C to <b>{c} °C</b>?',
        s: 'Rate ∝ (average temperature − room). First: {d1} ⁄ {t1} = k × {e1}. Second: {d2} ⁄ t = k × {e2}. Dividing: t = {t1} × ({d2} ⁄ {d1}) × ({e1} ⁄ {e2}) = {ans} min.',
        t: ['The body cools more slowly as it gets nearer room temperature. Include the temperature excess.', 'Use the average temperature in each interval, not the starting temperature.', 'Ratio upside down: a smaller excess temperature means slower cooling, so more time.'] } } },

    { id: 'thp6', type: 'num', unit: 'W', make(r) {
        for (;;) {
          const k = r.pick([50, 100, 200, 400]), A = r.pick([2, 4, 5, 10]), L = r.pick([10, 20, 25, 50]), T1 = r.pick([100, 120, 150]), T2 = r.pick([10, 20, 30]);
          const dT = T1 - T2, ans = k * A * 1e-4 * dT / (L * 1e-2);
          if (ok2(ans) && ok2(ans * T1 / dT)) return { v: { k, A, L, T1, T2, dT }, ans, wr: [[ans * 100, 0], [ans * 1e4, 1], [ans * T1 / dT, 2]] };
        }
      },
      T: { en: { q: 'A metal rod of length <b>{L} cm</b> and cross-section <b>{A} cm²</b> has thermal conductivity <b>{k} W/m K</b>. Its ends are kept at <b>{T1} °C</b> and <b>{T2} °C</b>. Find the rate of heat flow (in W) in the steady state.',
        s: 'H = kAΔT ⁄ L = {k} × {A} × 10⁻⁴ × {dT} ⁄ ({L} × 10⁻²) = {ans} W.',
        t: ['Convert to SI units: A in m² and L in m.', 'Convert the area: 1 cm² = 10⁻⁴ m².', 'Use the temperature difference between the ends, ΔT = {dT} °C.'] } } }
  ]);
})();

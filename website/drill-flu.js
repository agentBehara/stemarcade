// Exam Drill chapter: Mechanical Properties of Fluids (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;

  DR.add('flu', { subj: 'physics', name: { en: 'Mechanical Properties of Fluids' }, sub: { en: 'Pressure, Pascal’s law, floating, Bernoulli, Torricelli, viscosity, surface tension' } }, [
    { id: 'flu1', type: 'num', unit: 'kPa', make(r) {
        const h = r.int(1, 6), rr = r.pick([0.01, 0.014, 0.02, 0.028, 0.035, 0.07]);
        const e = Math.round(0.14 / rr * 100) / 100, ans = 100 + 10 * h + e;
        return { v: { h, r: DR.n(rr), gh: 10 * h, e: DR.n(e), ep: Math.round(140 / rr) }, ans, wr: [[100 + 10 * h, 0], [100 + 10 * h + 2 * e, 1], [10 * h + e, 2]] };
      },
      T: { en: { q: 'An air bubble of radius <b>{r} mm</b> is <b>{h} m</b> below the surface of water. Find the pressure inside it (in kPa). Atmospheric pressure = 100 kPa, surface tension of water = 0.07 N/m, g = 10 m/s².',
        s: 'Outside the bubble: P₀ + ρgh = 100 + {gh} kPa. Excess inside (one surface) = 2T ⁄ r = 2 × 0.07 ⁄ ({r} × 10⁻³) = {ep} Pa = {e} kPa. Total = {ans} kPa.',
        t: ['You forgot the extra pressure 2T/r due to surface tension.', 'An air bubble inside water has one surface, so use 2T/r. 4T/r is for a soap bubble in air.', 'You forgot the atmospheric pressure acting on the water surface.'] } } },

    { id: 'flu2', type: 'num', unit: 'kg', make(r) {
        for (;;) {
          const d1 = r.pick([2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 10]), F = r.pick([20, 40, 50, 80, 100, 150, 200]);
          const ans = F * k * k / 10;
          if (ok2(F / (10 * k * k)) && ok2(F * k / 10)) return { v: { d1, d2: d1 * k, F, k }, ans, wr: [[F * k / 10, 0], [F * k * k, 1], [F / (10 * k * k), 2]] };
        }
      },
      T: { en: { q: 'In a hydraulic lift the small piston has diameter <b>{d1} cm</b> and the large piston <b>{d2} cm</b>. A force of <b>{F} N</b> on the small piston can lift what mass (in kg)? g = 10 m/s².',
        s: 'Pascal’s law: F₂ ⁄ F₁ = A₂ ⁄ A₁ = ({d2} ⁄ {d1})² = {k}². F₂ = {F} × {k}² N. Mass = F₂ ⁄ g = {ans} kg.',
        t: ['Areas go as diameter squared. Square the ratio {d2}/{d1}.', 'That is the force in N. Divide by g to get the mass.', 'Ratio upside down: the bigger piston gives the bigger force.'] } } },

    { id: 'flu3', type: 'num', unit: '%', make(r) {
        for (;;) {
          const x = r.pick([36, 40, 45, 48, 54, 60, 63, 72, 75, 80, 90]), d = r.pick([0.8, 0.9, 1.2, 1.25, 1.5, 2]);
          const ans = x / d;
          if (ans < 100 && x * d < 100 && ok2(ans) && ok2(x * d)) return { v: { x, d: DR.n(d) }, ans, wr: [[x * d, 0], [100 - ans, 1], [x, 2]] };
        }
      },
      T: { en: { q: 'A wooden block floats in water with <b>{x}%</b> of its volume under water. What percentage of its volume will be under the surface of a liquid of relative density <b>{d}</b>?',
        s: 'Floating: weight = buoyant force, so (fraction submerged) × ρ<sub>liquid</sub> stays the same. {x}% × 1 = f × {d}, so f = {x} ⁄ {d} = {ans} %.',
        t: ['Upside down: in a denser liquid less of the block needs to go under.', 'That is the part above the surface.', 'The fraction depends on the liquid’s density, so it changes.'] } } },

    { id: 'flu4', type: 'num', unit: 'm/s', make(r) {
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17]]);
        const h = a * a / 20, y = b * b / 20, H = c * c / 20;
        return { v: { h: DR.n(h), y: DR.n(y), H: DR.n(H) }, ans: a, wr: [[b, 0], [c, 1], [a * a, 2]] };
      },
      T: { en: { q: 'An open tank is filled with water to a height of <b>{H} m</b>. A small hole is made in its side at a height of <b>{y} m</b> above the bottom. Find the speed of water coming out (in m/s). g = 10 m/s².',
        s: 'Depth of the hole below the surface h = {H} − {y} = {h} m. Torricelli: v = √(2gh) = √(2 × 10 × {h}) = {ans} m/s.',
        t: ['h is the depth below the water surface, not the height of the hole above the bottom.', 'Use the depth of the hole, not the full height of water.', 'You forgot the square root: v² = 2gh.'] } } },

    { id: 'flu5', type: 'num', unit: 'kPa', make(r) {
        for (;;) {
          const k = r.pick([2, 3, 4]), v1 = r.pick([1, 1.5, 2, 3]), A2 = r.pick([2, 4, 5, 10]);
          const v2 = k * v1, ans = 0.5 * (v2 * v2 - v1 * v1), Pd = 500 * (v2 * v2 - v1 * v1);
          if (ok2(ans) && ok2(0.5 * (v2 - v1) * (v2 - v1))) return { v: { A1: k * A2, A2, v1: DR.n(v1), v2: DR.n(v2), Pd }, ans, wr: [[2 * ans, 0], [0.5 * v2 * v2, 1], [0.5 * (v2 - v1) * (v2 - v1), 2]] };
        }
      },
      T: { en: { q: 'Water flows through a horizontal pipe. At the wide part the area is <b>{A1} cm²</b> and the speed is <b>{v1} m/s</b>. The narrow part has area <b>{A2} cm²</b>. Find the pressure difference between the two parts (in kPa). Density of water = 1000 kg/m³.',
        s: 'Continuity: A₁v₁ = A₂v₂, so v₂ = {A1} × {v1} ⁄ {A2} = {v2} m/s. Bernoulli: P₁ − P₂ = ½ρ(v₂² − v₁²) = ½ × 1000 × ({v2}² − {v1}²) = {Pd} Pa = {ans} kPa.',
        t: ['You left out the ½ in ½ρv².', 'The water at the wide part is also moving. Subtract ½ρv₁².', 'Bernoulli uses v₂² − v₁², not (v₂ − v₁)².'] } } },

    { id: 'flu6', type: 'num', unit: 'cm/s', make(r) {
        for (;;) {
          const [rho, D] = r.pick([[8100, 800], [9900, 1000], [5400, 500], [2700, 200], [4500, 400]]);
          const d = r.pick([1, 2, 3, 4]), eta = r.pick([0.2, 0.4, 0.5, 1, 2]);
          const rad = d / 2;
          const v = rad * rad * D * 0.002 / eta;
          if (ok2(v) && ok2(v * rho / (9 * D)) && v >= 0.1 && v <= 50) return { v: { rho, d, eta: DR.n(eta), rad: DR.n(rad), drho: 9 * D }, ans: v, wr: [[v * rho / (9 * D), 0], [v / 2, 1], [4 * v, 2]] };
        }
      },
      T: { en: { q: 'A metal ball of diameter <b>{d} mm</b> and density <b>{rho} kg/m³</b> falls through oil of density 900 kg/m³ and viscosity <b>{eta} Pa·s</b>. Find its terminal velocity (in cm/s). g = 10 m/s².',
        s: 'Radius r = {rad} mm. Stokes: v = 2r²(ρ − σ)g ⁄ (9η) = 2 × ({rad} × 10⁻³)² × {drho} × 10 ⁄ (9 × {eta}) m/s. Multiply by 100 for cm/s: {ans} cm/s.',
        t: ['Use ρ − σ: the oil pushes up on the ball (buoyancy).', 'You dropped the 2 in v = 2r²(ρ − σ)g/(9η).', 'You used the diameter as the radius. r = d/2.'] } } }
  ]);
})();

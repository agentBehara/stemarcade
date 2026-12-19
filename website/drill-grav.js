// Exam Drill chapter: Gravitation (AP Inter 1st year physics / JEE Main). g = 10 m/s², R = 6400 km. Original problems.
(function () {
  const fr = DR.fr;
  const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const R2 = x => Math.round(x * 100) / 100;
  // a × 10^e with up to 4 significant figures
  const sci = x => {
    let e = Math.floor(Math.log10(x)), m = Number((x / Math.pow(10, e)).toFixed(3));
    if (m >= 10) { m = Number((m / 10).toFixed(3)); e++; }
    return { h: DR.n(m) + ' × 10<sup>' + e + '</sup>', k: 's' + m + 'e' + e, x: m * Math.pow(10, e) };
  };

  DR.add('grav', { subj: 'physics', name: { en: 'Gravitation' }, sub: { en: 'g with height and depth, escape speed, orbits, Kepler’s law, potential energy' } }, [
    { id: 'grav1', type: 'mcq', unit: 'm/s²', make(r) {
        const deep = r() < 0.5;
        const [a, b] = r.pick(deep ? [[1, 4], [1, 3], [1, 5], [2, 3], [3, 4], [2, 5], [3, 5]] : [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4]]);
        const hs = (a === 1 ? '' : a) + 'R/' + b, ab = a + b;
        const H = fr(10 * b * b, ab * ab), D = fr(10 * (b - a), b);
        if (!deep) return { v: { loI: 0, othI: 0, hs, fm: 'g′ = g (R ⁄ (R + h))² = 10 × (' + b + ' ⁄ ' + ab + ')²' }, ans: H,
          wr: [[D, 0], [fr(10 * b, ab), 1], [fr(10 * ab * ab - 10 * b * b, ab * ab), 2]] };
        return { v: { loI: 1, othI: 1, hs, fm: 'g′ = g (1 − d ⁄ R) = 10 × (1 − ' + a + ' ⁄ ' + b + ')' }, ans: D,
          wr: [[H, 0], [fr(10 * (b - a) * (b - a), b * b), 1], [fr(10 * a, b), 2]] };
      },
      T: { en: { w: { lo: ['height h', 'depth d'], oth: ['a depth', 'a height'] }, q: 'g = 10 m/s² at the Earth’s surface and R is the Earth’s radius. Find g (in m/s²) at {lo} = <b>{hs}</b>.',
        s: '{fm} = {ans} m/s².',
        t: ['That is the formula for {oth}. Above the surface g′ = g(R ⁄ (R + h))²; below it g′ = g(1 − d ⁄ R).', 'Square slip: only the height formula has a square.', 'That is how much g decreases, not the value of g there.'] } } },

    { id: 'grav2', type: 'num', unit: 'km/s', make(r) {
        const [k, j] = r.pick([[36, 9], [25, 4], [1, 4], [4, 64], [64, 16], [100, 4], [1, 16], [9, 36], [49, 4]]);
        const s = Math.sqrt(k / j), t = v => Math.round(v * 1000) / 1000;
        return { v: { k, j, s: DR.n(s) }, ans: t(11.2 * s), wr: [[t(11.2 * k / j), 0], [t(11.2 / s), 1], [t(11.2 * Math.sqrt(k)), 2]] };
      },
      T: { en: { q: 'The escape speed from the Earth is <b>11.2 km/s</b>. A planet has <b>{k}</b> times the Earth’s mass and <b>{j}</b> times its radius. Find the escape speed from the planet (in km/s).',
        s: 'v<sub>e</sub> = √(2GM ⁄ R), so v<sub>e</sub> ∝ √(M ⁄ R). v = 11.2 × √({k} ⁄ {j}) = 11.2 × {s} = {ans} km/s.',
        t: ['You forgot the square root: v<sub>e</sub> ∝ √(M ⁄ R).', 'Ratio upside down: more mass gives a larger escape speed, a larger radius a smaller one.', 'You ignored the change in radius.'] } } },

    { id: 'grav3', type: 'num', unit: 'km/s', make(r) {
        const [n, nd, sn] = r.pick([[1.5625, '25/16', 1.25], [4, '4', 2], [6.25, '6.25', 2.5], [16, '16', 4], [25, '25', 5]]);
        const h = Math.round((n - 1) * 6400);
        return { v: { h, rr: Math.round(n * 6400), n: nd, sn: DR.n(sn) }, ans: R2(8 / sn), wr: [[R2(8 * sn), 0], [R2(8 / n), 1], [8, 2]] };
      },
      T: { en: { q: 'A satellite orbits the Earth at a height of <b>{h} km</b>. Take the Earth’s radius R = 6400 km and g = 10 m/s² at the surface. Find its orbital speed (in km/s).',
        s: 'r = R + h = {rr} km = ({n}) R. v = √(GM ⁄ r) = √(gR² ⁄ r) = √(gR) ⁄ √({n}). √(gR) = √(10 × 6.4 × 10⁶) m/s = 8 km/s, so v = 8 ⁄ {sn} = {ans} km/s.',
        t: ['g is smaller up there. Use v = √(GM ⁄ r) = √(gR² ⁄ r), not √(g r).', 'v ∝ 1 ⁄ √r: you forgot the square root.', '8 km/s is the speed only for an orbit just above the surface.'] } } },

    { id: 'grav4', type: 'num', make(r) {
        const [ks, k, f, sk] = r.pick([['4', 4, 8, 2], ['9', 9, 27, 3], ['16', 16, 64, 4], ['1/4', 0.25, 0.125, 0.5]]);
        const T = k < 1 ? r.pick([80, 160, 320, 480]) : r.pick([10, 20, 30, 40, 50, 60, 90, 100]);
        return { v: { T, ks, fs: DR.n(f) }, ans: T * f, wr: [[T * k, 0], [T * k * k, 1], [T * sk, 2]] };
      },
      T: { en: { q: 'Planet A orbits a star at radius r with a period of <b>{T} days</b>. Planet B orbits the same star at radius <b>{ks} r</b>. Find the period of B (in days).',
        s: 'Kepler’s third law: T² ∝ r³, so T<sub>B</sub> = T<sub>A</sub> (r<sub>B</sub> ⁄ r<sub>A</sub>)<sup>3/2</sup> = {T} × ({ks})<sup>3/2</sup> = {T} × {fs} = {ans} days.',
        t: ['T is not proportional to r: T² ∝ r³.', 'T² ∝ r³ gives T ∝ r<sup>3/2</sup>, not r².', 'T ∝ r<sup>3/2</sup>, not √r.'] } } },

    { id: 'grav5', type: 'mcq', unit: 'J', make(r) {
        const m = r.pick([1, 2, 3, 5, 10, 20]), n = r.pick([3, 4, 7, 9]), mgR = m * 6.4e7;
        return { v: { m, n, n1: n + 1 }, ans: sci(mgR * n / (n + 1)), wr: [[sci(mgR * n), 0], [sci(mgR), 1], [sci(mgR / (n + 1)), 2]] };
      },
      T: { en: { q: 'Find the increase in gravitational potential energy (in J) when a <b>{m} kg</b> body is raised from the Earth’s surface to a height of <b>{n}R</b>. Take R = 6400 km and g = 10 m/s².',
        s: 'U = −GMm ⁄ r and GM = gR². ΔU = GMm(1 ⁄ R − 1 ⁄ {n1}R) = mgR × {n} ⁄ {n1} = {m} × 10 × 6.4 × 10⁶ × {n} ⁄ {n1} = {ans} J.',
        t: ['mgh works only for heights much smaller than R. Here g changes with height.', 'mgR is the energy to take the body very far away (to infinity).', 'That is the size of the PE at that height, not the change from the surface.'] } } },

    { id: 'grav6', type: 'num', unit: 'N', make(r) {
        for (;;) {
          const W = r.pick([500, 600, 700, 720, 800, 900]), k = r.pick([2, 3, 4, 5, 6, 8, 9, 10]), j = r.pick([2, 3, 4]);
          const ans = W * k / (j * j), w = [W * k / j, W * j * j / k, W / 10];
          if (k === j * j || k === j || !nice(ans) || w.some(x => !nice(x)) || new Set([ans].concat(w)).size < 4) continue;
          return { v: { W, k, j, j2: j * j, mm: W / 10 }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A person weighs <b>{W} N</b> on the Earth (g = 10 m/s²). A planet has <b>{k}</b> times the Earth’s mass and <b>{j}</b> times its radius. What would the person weigh there (in N)?',
        s: 'g = GM ⁄ R², so g′ = g × {k} ⁄ {j}² = g × {k} ⁄ {j2}. Weight = {W} × {k} ⁄ {j2} = {ans} N. (The mass stays {mm} kg.)',
        t: ['g ∝ 1 ⁄ R²: square the radius ratio.', 'Ratio upside down: g ∝ M ⁄ R², so mass goes on top.', 'That is the mass in kg, which stays the same. The weight changes with g.'] } } }
  ]);
})();

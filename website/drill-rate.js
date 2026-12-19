// Exam Drill chapter: Rate Measure (AP Inter 1B / JEE Main). Original problems.
(function () {
  const fr = DR.fr, N = DR.n;
  const sg = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = (cs, ps) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const p = ps[k]; const x = p === 0 ? '' : p === 1 ? 't' : 't' + (p === 2 ? '²' : '³'); s += p === 0 ? (c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '')) + Math.abs(c) : sg(c, !s) + x; }); return s || '0'; };
  const R2 = x => Math.round(x * 100) / 100;
  const d2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.011, Math.abs(a) * 0.005) + 0.002);
  const X = v => (v && typeof v === 'object' ? v.x : v);
  const uniq = (a, wr) => new Set([a].concat(wr.map(w => w[0])).map(v => X(v).toFixed(6))).size === wr.length + 1;
  // n ⁄ (dπ) as an answer value
  const fpi = (n, d) => { const g = DR.gcd(n, d); n /= g; d /= g; return { h: '<span class="fr"><i>' + n + '</i><i>' + (d === 1 ? '' : d) + 'π</i></span>', k: 'q' + n + '/' + d, x: n / (d * Math.PI) }; };

  DR.add('rate', { subj: 'maths', name: { en: 'Rate Measure' }, sub: { en: 'Related rates: circles, spheres, ladders, shadows, cones; velocity and acceleration' } }, [
    { id: 'rate1', type: 'mcq', unit: 'cm²/s', make(r) {
        const k = r.int(3, 5), R = r.int(3, 10);
        return { v: { k, R, R2: 2 * R }, ans: fr(2 * R * k, 1, 'π'), wr: [[fr(2 * R, 1, 'π'), 0], [fr(R * R * k, 1, 'π'), 1], [fr(R * k, 1, 'π'), 2]] };
      },
      T: { en: { q: 'A stone dropped in a pond makes a circular ripple whose radius grows at <b>{k} cm/s</b>. How fast is its area growing when the radius is <b>{R} cm</b>?',
        s: 'A = πr², so dA/dt = 2πr × dr/dt = 2π × {R} × {k} = {ans} cm²/s.',
        t: ['That is dA/dr. Multiply by dr/dt = {k}.', 'Differentiate πr² first; do not multiply the area by the rate.', 'd/dr (πr²) = 2πr: you dropped the 2.'] } } },

    { id: 'rate2', type: 'mcq', unit: 'cm/s', make(r) {
        let V, R, wr;
        do { V = r.pick([20, 36, 40, 50, 72, 100]); R = r.int(2, 10); wr = [[fpi(V, 4 * R), 0], [fpi(V, R * R), 1], [fr(4 * R * R * V, 1, 'π'), 2]]; } while (!uniq(fpi(V, 4 * R * R), wr));
        return { v: { V, R, R2: R * R }, ans: fpi(V, 4 * R * R), wr };
      },
      T: { en: { q: 'Air is pumped into a spherical balloon at <b>{V} cm³/s</b>. How fast is the radius increasing when the radius is <b>{R} cm</b>?',
        s: 'V = (4/3)πr³, so dV/dt = 4πr² × dr/dt. dr/dt = {V} ⁄ (4π × {R2}) = {ans} cm/s.',
        t: ['dV/dr = 4πr²: the radius must be squared.', 'Use 4πr² (surface of the sphere), not πr² (area of a circle).', 'Divide the volume rate by 4πr²; do not multiply.'] } } },

    { id: 'rate3', type: 'mcq', unit: 'm/s', make(r) {
        let a, b, L, u, wr;
        do {
          const [p, q, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), m = r.int(1, 2);
          [a, b] = r.shuffle([p * m, q * m]); L = h * m; u = r.int(1, 4);
          wr = [[fr(b * u, a), 0], [u, 1], [fr(a * u, L), 2]];
        } while (!uniq(fr(a * u, b), wr));
        return { v: { L, u, x: a, y: b }, ans: fr(a * u, b), wr };
      },
      T: { en: { q: 'A <b>{L} m</b> ladder leans against a wall. Its foot slides away from the wall at <b>{u} m/s</b>. How fast is the top sliding down when the foot is <b>{x} m</b> from the wall?',
        s: 'x² + y² = {L}². When x = {x}, y = {y}. Differentiate: 2x·dx/dt + 2y·dy/dt = 0, so dy/dt = −x·(dx/dt) ⁄ y = −{x} × {u} ⁄ {y}. The top slides down at {ans} m/s.',
        t: ['Swapped: dy/dt = −x·(dx/dt) ⁄ y, with the height y below.', 'The top and the foot do not move at the same speed.', 'Divide by the height on the wall ({y} m), not by the ladder length.'] } } },

    { id: 'rate4', type: 'num', unit: 'm/s', make(r) {
        let H, h, v, ans, w;
        do {
          H = r.pick([3, 4, 4.5, 5, 6, 7.5]); h = r.pick([1.2, 1.5, 1.6, 1.8]); v = r.pick([1, 1.1, 1.2, 1.4, 1.5, 2]);
          ans = h * v / (H - h); w = [R2(H * v / (H - h)), R2(h * v / H), v];
        } while (!d2(ans) || !far(ans, w));
        return { v: { H: N(H), h: N(h), v: N(v), D: N(R2(H - h)) }, ans: R2(ans), wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'A lamp hangs <b>{H} m</b> above the ground. A boy <b>{h} m</b> tall walks away from the lamp-post at <b>{v} m/s</b>. At what rate (in m/s) does his shadow lengthen?',
        s: 'Let x = boy’s distance from the post, s = shadow length. Similar triangles: s ⁄ {h} = (x + s) ⁄ {H}, so s = {h}x ⁄ {D}. ds/dt = {h} × {v} ⁄ {D} = {ans} m/s.',
        t: ['That is the speed of the tip of the shadow, not the rate its length grows.', 'From similar triangles the shadow is {h}x ⁄ ({H} − {h}), not {h}x ⁄ {H}.', 'The shadow does not grow at the boy’s walking speed.'] } } },

    { id: 'rate5', type: 'num', unit: 'm/s', make(r) {
        let k, b, c, ans, w;
        do { k = r.int(1, 4); b = r.int(1, 40); c = r.int(0, 9); ans = b - 3 * k * k; w = [-2 * k ** 3 + b * k + c, k, b]; } while (!ans || !far(ans, w) || new Set(w).size < 3);
        return { v: { s: poly([1, -3 * k, b, c], [3, 2, 1, 0]), v: poly([3, -6 * k, b], [2, 1, 0]), a: poly([6, -6 * k], [1, 0]), k }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'A particle moves along a line with s = <b>{s}</b> (s in metres, t in seconds). Find its velocity (in m/s) when its acceleration is zero.',
        s: 'v = ds/dt = {v}. a = dv/dt = {a} = 0 gives t = {k} s. v at t = {k}: {ans} m/s.',
        t: ['That is the position s at t = {k}, not the velocity.', '{k} s is the time when a = 0. Put it into v.', 'That is the velocity at t = 0.'] } } },

    { id: 'rate6', type: 'mcq', unit: 'cm/s', make(r) {
        let R, n, h, Q, wr, ans;
        do {
          R = r.pick([5, 10]); n = r.pick([2, 3]); h = r.pick([4, 5, 6, 8, 10]); Q = r.pick([4, 5, 8, 10, 12]);
          ans = fpi(Q * n * n, h * h); wr = [[fpi(Q * n * n, 3 * h * h), 0], [fpi(Q, h * h), 1], [fpi(Q * n * n, h), 2]];
        } while (h >= n * R || !uniq(ans, wr));
        return { v: { R, H: n * R, n, h, Q, h2: h * h, n2: n * n }, ans, wr };
      },
      T: { en: { q: 'Water flows at <b>{Q} cm³/s</b> into an inverted cone of top radius <b>{R} cm</b> and height <b>{H} cm</b>. How fast is the water level rising when the depth is <b>{h} cm</b>?',
        s: 'At depth y the water radius is y ⁄ {n}. V = (1/3)π(y ⁄ {n})²y = πy³ ⁄ (3 × {n2}). dV/dt = πy² ⁄ {n2} × dy/dt, so dy/dt = {Q} × {n2} ⁄ (π × {h2}) = {ans} cm/s.',
        t: ['You dropped the 1/3 of the cone volume; it cancels the 3 from y³.', 'The water radius is y ⁄ {n}, not y: the cone gets narrower.', 'd/dy (y³) = 3y²: square the depth.'] } } }
  ]);
})();

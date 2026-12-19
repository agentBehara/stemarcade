// Exam Drill chapter: Errors and Approximations (AP Inter 1B / JEE Main). Original problems.
(function () {
  const fr = DR.fr, N = DR.n;
  const sg = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = (cs, ps) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const p = ps[k]; const x = p === 0 ? '' : p === 1 ? 'x' : 'x' + (p === 2 ? '²' : '³'); s += p === 0 ? (c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '')) + Math.abs(c) : sg(c, !s) + x; }); return s || '0'; };
  const R2 = x => Math.round(x * 100) / 100;
  const d2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.011, Math.abs(a) * 0.005) + 0.002);
  const pm = x => (x < 0 ? ' − ' : ' + ') + N(Math.abs(x));
  const W = { m: ['radius of a circle', 'side of a square', 'edge of a cube', 'radius of a sphere', 'radius of a sphere'], qty: ['area', 'area', 'volume', 'volume', 'surface area'] };
  const POW = [2, 2, 3, 3, 2];

  DR.add('err', { subj: 'maths', name: { en: 'Errors and Approximations' }, sub: { en: 'Approximate values with dy = f′(x)dx, absolute and percentage errors' } }, [
    { id: 'err1', type: 'num', make(r) {
        let n, k, dx, ans, w;
        do {
          n = r.int(2, 10); k = r.int(1, 10) / 100 * (r() < .3 ? -1 : 1); dx = R2(2 * n * k); ans = R2(n + k);
          w = [R2(n + 2 * k), R2(n + dx), R2(n + n * k)];
        } while (!far(ans, w) || n * n + dx <= 0);
        return { v: { X: N(R2(n * n + dx)), n, n2: n * n, dx: N(dx), n2x: 2 * n, dy: N(k), pdy: pm(k) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'Using differentials, find the approximate value of <b>√{X}</b>.',
        s: 'Take y = √x with x = {n2}, Δx = {dx}. Δy ≈ Δx ⁄ (2√x) = {dx} ⁄ {n2x} = {dy}. So √{X} ≈ {n}{pdy} = {ans}.',
        t: ['d(√x)/dx = 1 ⁄ (2√x): you forgot the 2.', 'Δx must be multiplied by the derivative, not added straight to √x.', 'Divide Δx by 2√x = {n2x}, not by 2 alone.'] } } },

    { id: 'err2', type: 'num', make(r) {
        let n, k, dx, ans, w;
        do {
          n = r.int(2, 5); k = r.int(1, 10) / 100 * (r() < .3 ? -1 : 1); dx = R2(3 * n * n * k); ans = R2(n + k);
          w = [R2(n + dx / (2 * n)), R2(n + dx / (3 * n)), R2(n + dx / 3)];
        } while (!d2(3 * n * n * k) || !far(ans, w) || new Set(w).size < 3);
        return { v: { X: N(R2(n ** 3 + dx)), n, n3: n ** 3, dx: N(dx), d3: 3 * n * n, dy: N(k), pdy: pm(k) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'Using differentials, find the approximate value of <b>∛{X}</b>.',
        s: 'Take y = x<sup>1/3</sup> with x = {n3}, Δx = {dx}. Δy ≈ Δx ⁄ (3x<sup>2/3</sup>) = {dx} ⁄ {d3} = {dy}. So ∛{X} ≈ {n}{pdy} = {ans}.',
        t: ['That is the square-root rule. For a cube root, divide by 3x<sup>2/3</sup>.', 'x<sup>2/3</sup> = {n}², not {n}.', 'Divide by 3x<sup>2/3</sup> = {d3}, not by 3 alone.'] } } },

    { id: 'err3', type: 'num', unit: '%', make(r) {
        const i = r.int(0, 4), k = POW[i], p = r.pick([0.5, 1.5, 2, 2.5, 3, 4]);
        return { v: { mI: i, qtyI: i, p: N(p), k }, ans: R2(k * p), wr: [[p, 0], [R2(p ** k), 1], [R2((k === 3 ? 2 : 3) * p), 2]] };
      },
      T: { en: { w: W, q: 'An error of <b>{p}%</b> is made in measuring the {m}. Find the approximate percentage error in its {qty}.',
        s: 'The {qty} varies as the power {k} of the length. So ΔQ ⁄ Q ≈ {k} × Δx ⁄ x = {k} × {p}% = {ans}%.',
        t: ['The error grows with the power: multiply {p}% by {k}.', 'Do not raise {p}% to a power; multiply it by the power.', 'Area goes with the square (× 2), volume with the cube (× 3).'] } } },

    { id: 'err4', type: 'mcq', unit: 'cm³', make(r) {
        const R = r.int(2, 10), k = r.pick([1, 2, 5, 10]), d = k / 100;
        return { v: { r: R, r2: N(R2(R + d)), d: N(d), r2s: R * R }, ans: fr(4 * R * R * k, 100, 'π'),
          wr: [[fr(2 * R * k, 100, 'π'), 0], [fr(4 * R * R, 1, 'π'), 1], [fr(4 * R * R * k, 300, 'π'), 2]] };
      },
      T: { en: { q: 'The radius of a sphere changes from <b>{r} cm</b> to <b>{r2} cm</b>. Find the approximate change in its volume.',
        s: 'V = (4/3)πr³, so ΔV ≈ 4πr² Δr = 4π × {r2s} × {d} = {ans} cm³.',
        t: ['2πr Δr is the change in the area of a circle, not the volume of a sphere.', 'Multiply dV/dr by the change Δr = {d}.', 'd/dr of (4/3)πr³ is 4πr²: the 3 from the power cancels the 3 below.'] } } },

    { id: 'err5', type: 'num', make(r) {
        let b, c, d, x, h, f0, f1, ans, w;
        do {
          b = r.int(-4, 4); c = r.int(-5, 5); d = r.int(-5, 5); x = r.int(1, 3); h = r.pick([0.01, 0.02, 0.1, -0.01, -0.02]);
          f0 = x ** 3 + b * x * x + c * x + d; f1 = 3 * x * x + 2 * b * x + c; ans = R2(f0 + f1 * h);
          w = [f0, R2(f1 * h), f0 + f1];
        } while (!f1 || !far(ans, w));
        return { v: { f: poly([1, b, c, d], [3, 2, 1, 0]), fd: poly([3, 2 * b, c], [2, 1, 0]), X: N(R2(x + h)), x, h: N(h), f0: N(f0), f1: N(f1), df: pm(R2(f1 * h)) }, ans,
          wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'If f(x) = <b>{f}</b>, find the approximate value of <b>f({X})</b> using differentials.',
        s: 'f(x + Δx) ≈ f(x) + f′(x)Δx with x = {x}, Δx = {h}. f({x}) = {f0}, f′(x) = {fd}, so f′({x}) = {f1}. f({X}) ≈ {f0}{df} = {ans}.',
        t: ['That is f({x}). Add the small change f′({x})Δx.', 'That is only the change Δf. Add it to f({x}).', 'Multiply f′({x}) by Δx = {h} before adding.'] } } },

    { id: 'err6', type: 'num', unit: '%', make(r) {
        let i, k, x, d, ans, w;
        do {
          i = r.int(0, 4); k = POW[i]; x = r.pick([5, 10, 20, 25, 40, 50]); d = r.pick([0.05, 0.1, 0.2, 0.5]);
          ans = k * d / x * 100; w = [R2(d / x * 100), R2(k * d), R2(k * d / x)];
        } while (!d2(ans) || !far(ans, w) || ans > 30 || k * d / x < 0.01);
        return { v: { mI: i, qtyI: i, x, d: N(d), k }, ans: R2(ans), wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { w: W, q: 'The {m} is measured as <b>{x} cm</b> with a possible error of <b>{d} cm</b>. Find the approximate percentage error in its {qty}.',
        s: 'Percentage error in length = ({d} ⁄ {x}) × 100. The {qty} varies as the power {k}, so its percentage error = {k} × ({d} ⁄ {x}) × 100 = {ans}%.',
        t: ['That is the percentage error in the length. Multiply by the power {k}.', 'Divide by the length {x} cm to get a relative error.', 'Multiply the relative error by 100 to get a percentage.'] } } }
  ]);
})();

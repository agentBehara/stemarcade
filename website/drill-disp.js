// Exam Drill chapter: Measures of Dispersion (AP Inter 2A / JEE Main). Original problems.
(function () {
  const clean = x => Math.abs(Math.round(x * 100) - x * 100) < 1e-6; // at most 2 decimal places
  // five whole numbers with a whole-number mean
  const data5 = (r, lo, hi, dv) => {
    for (;;) {
      const m = r.int(lo, hi), d = [0, 0, 0, 0].map(() => r.int(-dv, dv));
      const last = -d.reduce((s, x) => s + x, 0);
      if (Math.abs(last) > dv + 3) continue;
      d.push(last);
      if (d.every(x => x === 0) || m + Math.min(...d) < 1) continue;
      const xs = r.shuffle(d.map(x => m + x));
      return { m, xs, d: xs.map(x => x - m) };
    }
  };
  // √N in simplest form as a value
  const sq = N => {
    let a = 1, b = N; for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; }
    if (b === 1) return DR.val(a);
    return { h: (a > 1 ? a : '') + '√' + b, k: 's' + N, x: Math.sqrt(N) };
  };
  const lin = (a, b) => (a < 0 ? '−' : '') + (Math.abs(a) === 1 ? '' : Math.abs(a)) + 'x' + (b < 0 ? ' − ' : ' + ') + Math.abs(b);

  DR.add('disp', { subj: 'maths', name: { en: 'Measures of Dispersion' }, sub: { en: 'Mean deviation, variance, standard deviation, coefficient of variation' } }, [
    { id: 'disp1', type: 'num', make(r) {
        const { m, xs, d } = data5(r, 8, 40, 8);
        const S = d.reduce((s, x) => s + Math.abs(x), 0);
        return { v: { xs: xs.join(', '), m, dev: d.map(x => Math.abs(x)).join(' + '), S }, ans: S / 5, wr: [[0, 0], [S, 1], [S / 4, 2]] };
      },
      T: { en: { q: 'Find the mean deviation about the mean of <b>{xs}</b>.',
        s: 'Mean = {m}. Absolute deviations |x − {m}|: {dev} = {S}. Mean deviation = {S} ⁄ 5 = {ans}.',
        t: ['Signed deviations always add up to 0; take absolute values |x − x̄|.', 'You forgot to divide by the number of observations, 5.', 'Mean deviation divides by n = 5, not n − 1.'] } } },

    { id: 'disp2', type: 'num', make(r) {
        const { m, xs, d } = data5(r, 5, 20, 6);
        const S = d.reduce((s, x) => s + x * x, 0), sx2 = xs.reduce((s, x) => s + x * x, 0);
        return { v: { xs: xs.join(', '), m, sq: d.map(x => x * x).join(' + '), S }, ans: S / 5, wr: [[S / 4, 0], [sx2 / 5, 1], [S, 2]] };
      },
      T: { en: { q: 'Find the variance of <b>{xs}</b>.',
        s: 'Mean = {m}. Squared deviations (x − {m})²: {sq} = {S}. Variance = {S} ⁄ 5 = {ans}.',
        t: ['Variance of the data divides by n = 5, not n − 1.', 'Σx² ⁄ n is not the variance: subtract the square of the mean.', 'You forgot to divide by n = 5.'] } } },

    { id: 'disp3', type: 'mcq', make(r) {
        const n = r.pick([5, 8, 10, 20]), m = r.int(2, 12), s = r.int(2, 6);
        return { v: { n, sx: n * m, sx2: n * (s * s + m * m), mn: m, m2: m * m, a2: s * s + m * m, v: s * s }, ans: s,
          wr: [[s * s, 0], [sq(s * s + m * m), 1], [sq(s * s + m * m - m), 2]] };
      },
      T: { en: { q: 'For <b>{n}</b> observations, Σx = <b>{sx}</b> and Σx² = <b>{sx2}</b>. Find the standard deviation.',
        s: 'Mean = {sx} ⁄ {n} = {mn}. Variance = Σx² ⁄ n − (mean)² = {a2} − {m2} = {v}. Standard deviation = √{v} = {ans}.',
        t: ['That is the variance; the standard deviation is its square root.', 'Subtract the square of the mean from Σx² ⁄ n.', 'Subtract the square of the mean, ({mn})² = {m2}, not the mean itself.'] } } },

    { id: 'disp4', type: 'num', make(r) {
      for (;;) {
        const s = r.int(2, 12), cv = r.pick([5, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50]), m = 100 * s / cv;
        if (!Number.isInteger(m) || m > 200) continue;
        const wr = [[100 * s * s / m, 0], [100 * m / s, 1], [s / m, 2]];
        if (!wr.every(w => clean(w[0]))) continue;
        return { v: { m, V: s * s, s }, ans: cv, wr };
      } },
      T: { en: { q: 'A data set has mean <b>{m}</b> and variance <b>{V}</b>. Find its coefficient of variation (in %).',
        s: 'Standard deviation σ = √{V} = {s}. C.V. = (σ ⁄ mean) × 100 = ({s} ⁄ {m}) × 100 = {ans}%.',
        t: ['C.V. uses the standard deviation, not the variance: take √{V} first.', 'Upside down: C.V. = σ ⁄ mean × 100.', 'You forgot to multiply by 100 to get a percentage.'] } } },

    { id: 'disp5', type: 'num', make(r) {
        const V = r.int(2, 12), a = r.pick([2, 3, 4, -2, -3]), b = r.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]);
        return { v: { V, y: lin(a, b), a: DR.n(a), a2: a * a }, ans: a * a * V, wr: [[a * a * V + b, 0], [Math.abs(a) * V, 1], [V, 2]] };
      },
      T: { en: { q: 'The variance of x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> is <b>{V}</b>. Each value is changed to <b>y = {y}</b>. Find the variance of the y values.',
        s: 'Adding a constant shifts every value equally, so it does not change the spread. Multiplying by a multiplies the variance by a². Var(y) = ({a})² × {V} = {a2} × {V} = {ans}.',
        t: ['Adding a constant does not change the variance.', 'Variance changes by a², not by |a|; |a| is for the standard deviation.', 'Only adding a constant leaves the variance unchanged; multiplying by a changes it by a².'] } } },

    { id: 'disp6', type: 'num', make(r) {
      for (;;) {
        const x0 = r.int(1, 6) * 2, h = r.pick([2, 3, 4, 5]), xs = [x0, x0 + h, x0 + 2 * h], fs = xs.map(() => r.int(1, 8));
        const N = fs[0] + fs[1] + fs[2], sfx = fs.reduce((s, f, i) => s + f * xs[i], 0);
        if (sfx % N) continue;
        const m = sfx / N, sfd = fs.reduce((s, f, i) => s + f * (xs[i] - m) ** 2, 0), sfx2 = fs.reduce((s, f, i) => s + f * xs[i] ** 2, 0);
        const ans = sfd / N; if (!ans || !clean(ans) || !clean(sfx2 / N) || !clean(sfd / (N - 1))) continue;
        return { v: { xs: xs.join(', '), fs: fs.join(', '), N, sfx, m, sfd }, ans, wr: [[sfd, 0], [sfx2 / N, 1], [sfd / (N - 1), 2]] };
      } },
      T: { en: { q: 'Find the variance of the distribution: x = <b>{xs}</b> with frequencies f = <b>{fs}</b>.',
        s: 'N = Σf = {N}. Mean = Σfx ⁄ N = {sfx} ⁄ {N} = {m}. Σf(x − {m})² = {sfd}. Variance = {sfd} ⁄ {N} = {ans}.',
        t: ['You forgot to divide by N = Σf = {N}.', 'Σfx² ⁄ N is not the variance: subtract the square of the mean.', 'Divide by N = {N}, not N − 1.'] } } }
  ]);
})();

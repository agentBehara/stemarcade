// Exam Drill chapter: Random Variables and Probability Distributions (AP Inter 2A / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const F = n => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
  const C = (n, k) => F(n) / (F(k) * F(n - k));
  const clean = x => Math.abs(Math.round(x * 100) - x * 100) < 1e-6;
  const r2 = x => Math.round(x * 100) / 100;
  const ok = (ans, wr) => { const xs = [DR.val(ans).x].concat(wr.map(w => DR.val(w[0]).x)); return xs.every((x, i) => xs.findIndex(y => Math.abs(y - x) < 1e-9) === i); };
  // four probabilities in tenths (as whole numbers adding to 10)
  const tenths = r => { for (;;) { const p = [r.int(1, 4), r.int(1, 4), r.int(1, 4)]; const l = 10 - p[0] - p[1] - p[2]; if (l >= 1 && l <= 5) return r.shuffle(p.concat(l)); } };
  const dist = r => { const s = r.int(0, 2), xs = [s, s + 1, s + 2, s + 3], p = tenths(r);
    const mu = xs.reduce((t, x, i) => t + x * p[i], 0) / 10, ex2 = xs.reduce((t, x, i) => t + x * x * p[i], 0) / 10;
    return { xs, p, mu: r2(mu), ex2: r2(ex2), xsT: xs.join(', '), pT: p.map(v => '0.' + v).join(', ') }; };
  // value c·e^(ex) shown as a fraction times e to a power
  const pe = (n, d, ex) => { const f = fr(n, d); return { h: f.h + ' e<sup>' + (ex < 0 ? '−' : '') + Math.abs(ex) + '</sup>', k: 'p' + f.k + 'e' + ex, x: f.x * Math.exp(ex) }; };
  const kt = (c, pw) => (c === 1 ? '' : c) + 'k' + (pw === 2 ? '²' : '');

  DR.add('rv', { subj: 'maths', name: { en: 'Random Variables and Distributions' }, sub: { en: 'Mean and variance of a distribution, binomial and Poisson distributions' } }, [
    { id: 'rv1', type: 'num', make(r) {
      for (;;) {
        const d = dist(r), avg = (d.xs[0] + d.xs[3]) / 2;
        const wr = [[avg, 0], [d.ex2, 1], [d.mu / 4, 2]];
        if (!clean(d.mu / 4) || Math.abs(d.mu - avg) < 1e-9) continue;
        return { v: { xs: d.xsT, ps: d.pT, terms: d.xs.map((x, i) => x + '(0.' + d.p[i] + ')').join(' + ') }, ans: d.mu, wr };
      } },
      T: { en: { q: 'A random variable X takes the values <b>{xs}</b> with probabilities <b>{ps}</b> respectively. Find the mean of X.',
        s: 'Mean μ = Σ x·P(x) = {terms} = {ans}.',
        t: ['The values are not equally likely: weight each value by its probability.', 'That is E(X²) = Σ x²·P(x), not the mean.', 'The probabilities already add to 1: do not divide Σ x·P(x) by 4.'] } } },

    { id: 'rv2', type: 'num', make(r) {
        const d = dist(r), v = r2(d.ex2 - d.mu * d.mu);
        return { v: { xs: d.xsT, ps: d.pT, mu: d.mu, ex2: d.ex2, mu2: r2(d.mu * d.mu) }, ans: v,
          wr: [[d.ex2, 0], [r2(d.ex2 - d.mu), 1], [-v, 2]] };
      },
      T: { en: { q: 'A random variable X takes the values <b>{xs}</b> with probabilities <b>{ps}</b> respectively. Find the variance of X.',
        s: 'μ = Σ x·P(x) = {mu}. E(X²) = Σ x²·P(x) = {ex2}. Variance = E(X²) − μ² = {ex2} − {mu2} = {ans}.',
        t: ['That is E(X²); subtract μ² from it.', 'Subtract μ², the square of the mean, not μ.', 'Variance = E(X²) − μ², not μ² − E(X²); it is never negative.'] } } },

    { id: 'rv3', type: 'mcq', make(r) {
      for (;;) {
        const m = r.pick([5, 8, 10]), t = r.int(1, m - 3), a = m * t, b = m - t, n = Math.min(5, b + 1);
        if (n < 4) continue;
        // split b into n − 1 positive parts
        const lin = []; let left = b; for (let i = 0; i < n - 1; i++) { const rest = n - 2 - i; const c = i === n - 2 ? left : r.int(1, Math.min(3, left - rest)); lin.push(c); left -= c; }
        const sh = r.shuffle(lin), q1 = a > 1 && r() < .5 ? r.int(1, a - 1) : 0;
        const ent = sh.map(c => kt(c, 1)); ent[n - 2] = q1 ? kt(q1, 2) + ' + ' + ent[n - 2] : ent[n - 2]; ent.push(kt(a - q1, 2));
        const ans = fr(1, m), wr = [[fr(-1, t), 0], [fr(1, b), 1], [fr(1, a + b), 2]];
        if (!ok(ans, wr)) continue;
        return { v: { xs: ent.map((_, i) => i).join(', '), ps: ent.join(', '), a, b, m, t, eq: (a === 1 ? '' : a) + 'k² + ' + (b === 1 ? '' : b) + 'k − 1 = 0', f: '(' + m + 'k − 1)(' + (t === 1 ? '' : t) + 'k + 1) = 0', k2: fr(-1, t) }, ans, wr };
      } },
      T: { en: { q: 'X takes the values <b>{xs}</b> with probabilities <b>{ps}</b> respectively. Find k.',
        s: 'The probabilities add to 1: {a}k² + {b}k = 1, so {eq}. Factorise: {f}, so k = {ans} or k = {k2}. A probability cannot be negative, so k = {ans}.',
        t: ['k = {k2} makes the probabilities negative; reject it.', 'You left out the k² terms when adding.', 'k² and k are different powers; you cannot add their coefficients.'] } } },

    { id: 'rv4', type: 'mcq', make(r) {
      for (;;) {
        const [pn, pd] = r.pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6]]), qn = pd - pn;
        const n = r.int(4, 6), k = r.int(1, n - 1), c = C(n, k), D = pd ** n;
        const ans = fr(c * pn ** k * qn ** (n - k), D), wr = [[fr(pn ** k * qn ** (n - k), D), 0], [fr(c * pn ** (n - k) * qn ** k, D), 1], [fr(c * pn ** k, pd ** k), 2]];
        if (!ok(ans, wr)) continue;
        return { v: { n, k, nk: n - k, c, p: fr(pn, pd), q: fr(qn, pd) }, ans, wr };
      } },
      T: { en: { q: 'X follows a binomial distribution with n = <b>{n}</b> and p = <b>{p}</b>. Find <b>P(X = {k})</b>.',
        s: 'q = 1 − p = {q}. P(X = {k}) = <sup>{n}</sup>C<sub>{k}</sub> p<sup>{k}</sup> q<sup>{nk}</sup> = {c} × ({p})<sup>{k}</sup> × ({q})<sup>{nk}</sup> = {ans}.',
        t: ['You forgot <sup>{n}</sup>C<sub>{k}</sub>, the number of ways to choose which trials succeed.', 'p and q swapped: p gets the power {k} (successes), q gets {nk}.', 'You forgot the factor q<sup>{nk}</sup> for the failures.'] } } },

    { id: 'rv5', type: 'num', make(r) {
      for (;;) {
        const [pn, pd] = r.pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]), n = r.int(4, 30);
        const mu = n * pn / pd, v = n * pn * (pd - pn) / (pd * pd);
        if (!clean(mu) || !clean(v)) continue;
        const wr = [[mu * mu / v, 0], [mu / v, 1], [2 * mu, 2]];
        if (!wr.every(w => clean(w[0])) || !ok(n, wr)) continue;
        return { v: { mu: DR.n(mu), v: DR.n(v), q: fr(pd - pn, pd), p: fr(pn, pd) }, ans: n, wr };
      } },
      T: { en: { q: 'A binomial distribution has mean <b>{mu}</b> and variance <b>{v}</b>. Find n.',
        s: 'np = {mu} and npq = {v}. Divide: q = {v} ⁄ {mu} = {q}. So p = 1 − q = {p}, and n = {mu} ⁄ p = {ans}.',
        t: ['npq ⁄ np gives q, not p: p = 1 − q.', 'mean ⁄ variance is 1 ⁄ q, not n.', 'p = ½ only when the mean is twice the variance; find q from npq ⁄ np.'] } } },

    { id: 'rv6', type: 'mcq', make(r) {
        let m, k; do { m = r.int(2, 5); k = r.int(2, 4); } while (m === k);
        return { v: { m, k, mk: m ** k, kf: F(k) }, ans: pe(m ** k, F(k), -m),
          wr: [[pe(m ** k, 1, -m), 0], [pe(k ** m, F(m), -k), 1], [pe(m ** k, F(k), m), 2]] };
      },
      T: { en: { q: 'X follows a Poisson distribution with mean <b>{m}</b>. Find <b>P(X = {k})</b>.',
        s: 'P(X = r) = e<sup>−λ</sup> λ<sup>r</sup> ⁄ r!. With λ = {m}, r = {k}: e<sup>−{m}</sup> × {mk} ⁄ {kf} = {ans}.',
        t: ['You forgot to divide by {k}! = {kf}.', 'λ and r swapped: λ = {m} is the mean, r = {k} is the value of X.', 'The exponent is −λ: e<sup>−{m}</sup>, not e<sup>{m}</sup>.'] } } }
  ]);
})();

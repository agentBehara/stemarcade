// Exam Drill chapter: Trigonometry (AP Inter 1A / JEE Main). Original problems, fresh numbers each time.
(function () {
  const fr = DR.fr, P = (n, d) => fr(n, d, 'π');
  const S3 = '√3';
  const fx = (n, d, rad) => { // n·rad/d with rad like '√3'
    const g = DR.gcd(n, d); n /= g; d /= g;
    const top = (n === 1 ? '' : n) + rad;
    return { h: d === 1 ? top : '<span class="fr"><i>' + top + '</i><i>' + d + '</i></span>', k: 'r' + n + '/' + d + rad, x: n * Math.sqrt(3) / d };
  };

  DR.add('trig', { subj: 'maths', name: { en: 'Trigonometry' }, sub: { en: 'Compound and multiple angles, periods, equations, triangles' } }, [
    { id: 'tr1', type: 'mcq', make(r) {
        let p, q; do { p = r.int(1, 4); q = r.int(p + 1, 7); } while (DR.gcd(p, q) > 1);
        const s = p * p + q * q;
        return { v: { p, q, s2: fr(2 * p * q, s), c2: fr(q * q - p * p, s), s1: p * p + ' + ' + q * q }, ans: fr(2 * p * q, s),
          wr: [[fr(2 * p * q, q * q - p * p), 0], [fr(p * q, s), 1], [fr(q * q - p * p, s), 2]] };
      },
      T: { en: { q: 'If tan A = <b>{p}/{q}</b> and A is acute, then sin 2A =',
        s: 'sin 2A = 2 tan A ⁄ (1 + tan²A) = 2·({p}/{q}) ⁄ (1 + {p}²/{q}²) = 2·{p}·{q} ⁄ ({s1}) = {ans}.',
        t: ['That is tan 2A = 2 tan A ⁄ (1 − tan²A). For sin 2A the bottom is 1 <b>+</b> tan²A.', 'You dropped the 2 in sin 2A = 2 sin A cos A.', 'That is cos 2A = (1 − tan²A) ⁄ (1 + tan²A).'] } } },

    { id: 'tr2', type: 'mcq', make(r) {
        const [a, b, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [12, 5, 13], [4, 3, 5]]);
        const c = r.int(1, 9);
        return { v: { a, b, c, h }, ans: h + c, wr: [[a + b + c, 0], [h, 1], [c - h, 2]] };
      },
      T: { en: { q: 'The maximum value of <b>{a} sin θ + {b} cos θ + {c}</b> is',
        s: 'a sin θ + b cos θ lies between −√(a² + b²) and +√(a² + b²). Here √({a}² + {b}²) = {h}, so the maximum is {h} + {c} = {ans}.',
        t: ['sin θ and cos θ cannot both be 1 at the same θ, so you cannot just add {a} + {b}.', 'You forgot to add the constant {c}.', 'That is the minimum value, {c} − {h}.'] } } },

    { id: 'tr3', type: 'num', make(r) {
        const k = r.int(2, 6);
        return { v: { k, k2: 2 * k }, ans: 2 * k + 1, wr: [[2 * k, 0], [2 * k - 1, 1], [k + 1, 2]] };
      },
      T: { en: { q: 'How many values of x in <b>[0, 2π]</b> satisfy <b>sin {k}x = 0</b>?',
        s: 'sin {k}x = 0 means {k}x = nπ, so x = nπ/{k}. For 0 ≤ x ≤ 2π we need n = 0, 1, …, {k2}. That is {ans} values.',
        t: ['Count both ends: x = 0 and x = 2π are both solutions (n = 0 and n = {k2}).', 'Both x = 0 and x = 2π are in the closed interval [0, 2π].', 'All multiples nπ/{k} count, not only those up to π.'] } } },

    { id: 'tr4', type: 'mcq', make(r) {
        const k = r.int(2, 5); const f = r.pick(['sin²', 'cos²', '|sin ', '|cos ']);
        const fn = f[0] === '|' ? f + k + 'x|' : f + '(' + k + 'x)';
        return { v: { fn, k }, ans: P(1, k), wr: [[P(2, k), 0], [P(1, 2 * k), 1], [P(k, 1), 2]] };
      },
      T: { en: { q: 'The period of <b>{fn}</b> is',
        s: 'sin {k}x and cos {k}x repeat every 2π/{k}. Squaring or taking the absolute value makes the negative half look like the positive half, so the graph repeats twice as often: period = π/{k}.',
        t: ['2π/{k} is the period of sin {k}x itself. Squaring or |…| halves it.', 'You halved the period twice.', 'Divide by {k}, do not multiply: a bigger k means faster repeats.'] } } },

    { id: 'tr5', type: 'mcq', make(r) {
        let m, n; do { m = r.int(2, 7); n = r.int(2, 7); } while (m === n);
        return { v: { m, n, mn: m * n }, ans: fr(m + n, m * n - 1), wr: [[fr(m + n, m * n + 1), 0], [fr(m + n, m * n), 1], [fr(n - m, m * n + 1), 2]] };
      },
      T: { en: { q: 'If tan A = <b>1/{m}</b> and tan B = <b>1/{n}</b>, then tan(A + B) =',
        s: 'tan(A + B) = (tan A + tan B) ⁄ (1 − tan A tan B) = (1/{m} + 1/{n}) ⁄ (1 − 1/{mn}). Multiply top and bottom by {mn}: = {ans}.',
        t: ['The bottom of tan(A + B) is 1 <b>−</b> tan A tan B, not 1 + tan A tan B.', 'You added the fractions but forgot the denominator 1 − tan A tan B.', 'That is the formula for tan(A − B).'] } } },

    { id: 'tr6', type: 'num', unit: '', make(r) {
        const a = r.int(3, 12), b = r.int(3, 12), C = r.pick([60, 120]);
        const c2 = C === 60 ? a * a + b * b - a * b : a * a + b * b + a * b;
        const other = C === 60 ? a * a + b * b + a * b : a * a + b * b - a * b;
        return { v: { a, b, C, cs: C === 60 ? '1/2' : '−1/2', sg: C === 60 ? '−' : '+', ab: a * b, sq: a * a + b * b }, ans: c2,
          wr: [[other, 0], [a * a + b * b - 2 * a * b, 1], [a * a + b * b, 2]] };
      },
      T: { en: { q: 'In triangle ABC, a = <b>{a}</b>, b = <b>{b}</b> and angle C = <b>{C}°</b>. Find <b>c²</b>.',
        s: 'Cosine rule: c² = a² + b² − 2ab cos C. cos {C}° = {cs}, so c² = {sq} {sg} {ab} = {ans}.',
        t: ['Check the sign of cos {C}°: it is {cs}.', 'You used cos C = 1. The 2ab must be multiplied by cos C.', 'That is only true when C = 90°.'] } } },

    { id: 'tr7', type: 'mcq', make(r) {
        const [f, A, val, other, half] = r.pick([
          ['cos', 20, fr(1, 8), fx(1, 8, S3), fr(1, 2)], ['cos', 10, fx(1, 8, S3), fr(1, 8), fx(1, 2, S3)],
          ['sin', 20, fx(1, 8, S3), fr(1, 8), fx(1, 2, S3)], ['sin', 10, fr(1, 8), fx(1, 8, S3), fx(1, 2, S3)]]);
        const f3 = f === 'cos' ? (A === 20 ? fr(1, 2) : fx(1, 2, S3)) : (A === 20 ? fx(1, 2, S3) : fr(1, 2));
        const q4 = f3.x / 2; const quarter = f3.k[0] === 'r' ? fx(1, 4, S3) : fr(1, 4);
        return { v: { f, A, B: 60 - A, C: 60 + A, A3: 3 * A, f3 }, ans: val, wr: [[f3, 0], [other, 1], [quarter, 2]] };
      },
      T: { en: { q: 'The value of <b>{f} {A}° · {f} {B}° · {f} {C}°</b> is',
        s: 'Use {f} A · {f}(60° − A) · {f}(60° + A) = ¼ {f} 3A. With A = {A}°: ¼ {f} {A3}° = ¼ · {f3} = {ans}.',
        t: ['You forgot the factor ¼ in the identity.', 'You used the value for the other function (sin and cos swapped).', 'The identity has ¼, not ½: you divided by 2 only.'] } } },

    { id: 'tr8', type: 'mcq', make(r) {
        const [n, d] = r.pick([[7, 5], [6, 5], [5, 4], [4, 3], [17, 13], [13, 10]]);
        return { v: { p: fr(n, d), n, d, p2: fr(n * n, d * d) }, ans: fr(n * n - d * d, d * d),
          wr: [[fr(d * d - n * n, d * d), 0], [fr(n * n - d * d, 2 * d * d), 1], [fr(n * n, d * d), 2]] };
      },
      T: { en: { q: 'If sin θ + cos θ = <b>{p}</b>, then sin 2θ =',
        s: 'Square both sides: sin²θ + cos²θ + 2 sin θ cos θ = {p2}. So 1 + sin 2θ = {p2}, and sin 2θ = {p2} − 1 = {ans}.',
        t: ['Sign slip: it is p² − 1, not 1 − p².', '2 sin θ cos θ is already sin 2θ, so do not halve it.', 'You forgot that sin²θ + cos²θ = 1 must be taken away.'] } } }
  ]);
})();

// Exam Drill chapter: Inverse Trigonometric Functions (AP Inter 1A / JEE Main). Original problems.
(function () {
  const fr = DR.fr, P = (n, d) => fr(n, d, 'π');
  const RNG = { sin: '[−π/2, π/2]', cos: '[0, π]', tan: '(−π/2, π/2)' };
  const T3 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];

  DR.add('itr', { subj: 'maths', name: { en: 'Inverse Trigonometric Functions' }, sub: { en: 'Principal values, sum formulas, sin⁻¹x + cos⁻¹x, simplification, equations' } }, [
    { id: 'itr1', type: 'mcq', make(r) {
        const f = r.pick(['sin', 'cos', 'tan']);
        const tab = { sin: [['1/2', 6], ['1/√2', 4], ['√3/2', 3]], cos: [['1/2', 3], ['1/√2', 4], ['√3/2', 6]], tan: [['1/√3', 6], ['1', 4], ['√3', 3]] };
        const [arg, d] = r.pick(tab[f]);
        const th = P(1, d);
        let ans, wr, rule;
        if (f === 'cos') { ans = P(d - 1, d); rule = 'π − cos⁻¹x'; wr = [[P(-1, d), 3], [th, 1], [P(d + 1, d), 0]]; }
        else { ans = P(-1, d); rule = '−' + f + '⁻¹x'; wr = [[P(f === 'sin' ? d + 1 : 2 * d - 1, d), 0], [th, 1], [P(d - 1, d), 2]]; }
        return { v: { f, arg: '−' + arg, pos: arg, th, rule, rng: RNG[f] }, ans, wr };
      },
      T: { en: { q: 'The principal value of <b>{f}⁻¹({arg})</b> is',
        s: 'Use {f}⁻¹(−x) = {rule}. Here {f}⁻¹({pos}) = {th}, so the value is {ans}, which lies in the principal range {rng}.',
        t: ['That angle has the right {f} value but lies outside the principal range {rng}.', 'The argument is negative, so the answer cannot equal {f}⁻¹({pos}).', 'π − θ is the rule for cos⁻¹(−x), not for {f}⁻¹.', '−θ is the rule for sin⁻¹ and tan⁻¹; for cos⁻¹(−x) use π − cos⁻¹x.'] } } },

    { id: 'itr2', type: 'mcq', make(r) {
        let p, q; do { p = r.int(1, 6); q = r.int(p + 1, 9); } while (DR.gcd(p, q) > 1);
        return { v: { p, q }, ans: fr(q - p, q + p), wr: [[fr(q - p, q), 0], [fr(q + p, q - p), 1], [fr(q, p), 2]] };
      },
      T: { en: { q: 'If <b>tan⁻¹({p}/{q}) + tan⁻¹x = π/4</b>, then x =',
        s: 'tan⁻¹x = π/4 − A with tan A = {p}/{q}. x = tan(π/4 − A) = (1 − tan A) ⁄ (1 + tan A) = (1 − {p}/{q}) ⁄ (1 + {p}/{q}) = {ans}.',
        t: ['tan⁻¹ values do not just subtract like numbers: x ≠ 1 − {p}/{q}.', 'That is tan(π/4 + A); you used the wrong sign.', 'tan⁻¹x + cot⁻¹x = π/2 gives x = cot A only when the sum is π/2, not π/4.'] } } },

    { id: 'itr3', type: 'mcq', make(r) {
        const [n, d] = r.pick([[1, 3], [2, 3], [3, 4], [1, 6], [5, 6], [2, 5], [3, 5], [1, 5], [4, 5], [5, 8]]);
        return { v: { S: P(n, d) }, ans: P(d - n, d), wr: [[P(n, d), 0], [P(d - 2 * n, 2 * d), 1], [P(2 * d - n, d), 2]] };
      },
      T: { en: { q: 'If <b>sin⁻¹x + sin⁻¹y = {S}</b>, then cos⁻¹x + cos⁻¹y =',
        s: 'sin⁻¹x + cos⁻¹x = π/2 and sin⁻¹y + cos⁻¹y = π/2. Adding, cos⁻¹x + cos⁻¹y = π − (sin⁻¹x + sin⁻¹y) = π − {S} = {ans}.',
        t: ['sin⁻¹ and cos⁻¹ of the same number are not equal; they add up to π/2.', 'There are two pairs, so the total is 2 × π/2 = π, not π/2.', 'sin⁻¹x + cos⁻¹x = π/2, not π.'] } } },

    { id: 'itr4', type: 'mcq', make(r) {
        let [a, b, h] = r.pick(T3); if (r() < .5) [a, b] = [b, a]; // a adjacent, b opposite
        const R = { sin: [b, h], cos: [a, h], tan: [b, a] };
        const fs = r.shuffle(['sin', 'cos', 'tan']);
        const fi = fs[0], fo = fs[1], f3 = fs[2];
        const ans = fr(R[fo][0], R[fo][1]);
        return { v: { fi, fo, inp: fr(R[fi][0], R[fi][1]), a, b, h }, ans, wr: [[fr(R[fo][1], R[fo][0]), 0], [fr(R[fi][0], R[fi][1]), 1], [fr(R[f3][0], R[f3][1]), 2]] };
      },
      T: { en: { q: 'The value of <b>{fo}({fi}⁻¹({inp}))</b> is',
        s: 'Let θ = {fi}⁻¹({inp}), an acute angle. In a right triangle: opposite side {b}, adjacent side {a}, hypotenuse {h} (since {a}² + {b}² = {h}²). So {fo} θ = {ans}.',
        t: ['Upside down: check which side goes on top for {fo}.', '{fo}({fi}⁻¹x) = x only when the two functions are the same.', 'You used the wrong pair of sides: that is a different ratio, not {fo} θ.'] } } },

    { id: 'itr5', type: 'mcq', make(r) {
        const f = r.pick(['sin', 'cos', 'tan']);
        let n, k;
        const ok = () => f === 'cos' ? (k > n && k < 2 * n) : (2 * k > n && 2 * k < 3 * n && k !== n);
        do { n = r.pick([3, 4, 5, 6]); k = r.int(2, 11); } while (!ok() || DR.gcd(k, n) > 1);
        const th = P(k, n);
        let ans, wr;
        if (f === 'sin') { ans = P(n - k, n); wr = [[th, 0], [P(k - n, n), 1], [P(2 * n - k, n), 3]]; }
        else if (f === 'cos') { ans = P(2 * n - k, n); wr = [[th, 0], [P(k - n, n), 1], [P(n - k, n), 2]]; }
        else { ans = P(k - n, n); wr = [[th, 0], [P(n - k, n), 2], [P(2 * n - k, n), 3]]; }
        return { v: { f, th, rng: RNG[f] }, ans, wr };
      },
      T: { en: { q: 'The value of <b>{f}⁻¹({f} {th})</b> is',
        s: '{th} is not in the principal range {rng} of {f}⁻¹. Find the angle in {rng} with the same {f} value: {f}({ans}) = {f}({th}). So the answer is {ans}.',
        t: ['{f}⁻¹({f} θ) = θ only when θ is in {rng}.', 'Shifting by π keeps tan the same, but not {f}.', 'The angle π − θ has the same sine, not the same {f}.', 'The angle 2π − θ has the same cosine, not the same {f}.'] } } },

    { id: 'itr6', type: 'mcq', make(r) {
        const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [3, 4], [4, 3], [1, 4], [3, 5], [6, 5], [5, 4], [2, 5]]);
        const N = 2 * p * q, D = 2 * q * q - p * p; // c = N/D
        const c = fr(N, D), g = DR.gcd(N, D), n1 = N / g, d1 = D / g;
        return { v: { c, A: n1, B: 2 * d1, C: 2 * n1, xn: fr(-2 * q, p) }, ans: fr(p, q),
          wr: [[fr(-2 * q, p), 0], [fr(N, 2 * D), 1], [fr(2 * D, N), 2]] };
      },
      T: { en: { q: 'Solve <b>tan⁻¹(x + 1) + tan⁻¹(x − 1) = tan⁻¹({c})</b>.',
        s: 'tan⁻¹A + tan⁻¹B = tan⁻¹((A + B) ⁄ (1 − AB)) when AB < 1. Here A + B = 2x and AB = x² − 1, so 2x ⁄ (2 − x²) = {c}, that is {A}x² + {B}x − {C} = 0. Roots: {ans} and {xn}. Only x = {ans} keeps AB < 1, so x = {ans}.',
        t: ['That root gives AB = x² − 1 > 1, so the left side is tan⁻¹({c}) − π, not tan⁻¹({c}).', 'tan⁻¹ values do not add like numbers: you need the 1 − AB in the denominator.', 'The denominator is 1 − AB, not 1 + AB.'] } } }
  ]);
})();

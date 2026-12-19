// Exam Drill chapter: Mathematical Induction, numeric versions (AP Inter 1A / JEE Main). Original problems.
(function () {
  const fr = DR.fr, gcd = DR.gcd;
  const SU = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SU[c]).join('');
  // expressions f(n) divisible by a fixed number for every natural n
  const DIV = [
    ['n³ − n', n => n ** 3 - n], ['n⁵ − n', n => n ** 5 - n], ['n(n + 1)(n + 2)(n + 3)', n => n * (n + 1) * (n + 2) * (n + 3)],
    ['7ⁿ − 1', n => 7 ** n - 1], ['3²ⁿ − 1', n => 9 ** n - 1], ['5²ⁿ − 1', n => 25 ** n - 1],
    ['10ⁿ + 3·4ⁿ⁺² + 5', n => 10 ** n + 3 * 4 ** (n + 2) + 5], ['2·7ⁿ + 3·5ⁿ − 5', n => 2 * 7 ** n + 3 * 5 ** n - 5],
    ['4ⁿ + 15n − 1', n => 4 ** n + 15 * n - 1], ['3²ⁿ⁺² − 8n − 9', n => 9 ** (n + 1) - 8 * n - 9]];

  DR.add('ind', { subj: 'maths', name: { en: 'Mathematical Induction' }, sub: { en: 'Sums of series, divisibility, nth term, with numbers' } }, [
    { id: 'ind1', type: 'num', make(r) {
        const n = r.int(6, 20), s = n * (n + 1) / 2;
        return { v: { n, n1: n + 1, n2: 2 * n + 1 }, ans: n * (n + 1) * (2 * n + 1) / 6,
          wr: [[s * s, 0], [s, 1], [(n + 1) * (n + 2) * (2 * n + 3) / 6, 2]] };
      },
      T: { en: { q: 'Find <b>1² + 2² + 3² + … + {n}²</b>.',
        s: '1² + 2² + … + n² = n(n + 1)(2n + 1) ⁄ 6. With n = {n}: {n} × {n1} × {n2} ⁄ 6 = {ans}.',
        t: ['That is the formula for the sum of cubes, [n(n + 1)/2]².', 'That is 1 + 2 + … + n, the sum without squares.', 'Off by one: the last term is {n}², so n = {n}.'] } } },

    { id: 'ind2', type: 'num', make(r) {
        const n = r.int(5, 15);
        return { v: { n, n1: n + 1, n2: n + 2 }, ans: n * (n + 1) * (n + 2) / 3,
          wr: [[n * (n + 1) * (n + 2) / 6, 0], [n * (n + 1) * (2 * n + 1) / 6, 1], [(n - 1) * n * (n + 1) / 3, 2]] };
      },
      T: { en: { q: 'Find the sum of the first <b>{n}</b> terms of <b>1·2 + 2·3 + 3·4 + …</b>',
        s: 'The rth term is r(r + 1) = r² + r. Σ r² + Σ r = n(n + 1)(2n + 1)/6 + n(n + 1)/2 = n(n + 1)(n + 2) ⁄ 3. With n = {n}: {n} × {n1} × {n2} ⁄ 3 = {ans}.',
        t: ['The formula is n(n + 1)(n + 2) ⁄ <b>3</b>, not ⁄ 6.', 'You added only the r² parts; r(r + 1) = r² + r.', 'Off by one: the {n}th term is {n}·{n1}.'] } } },

    { id: 'ind3', type: 'num', make(r) {
        const [ex, f] = r.pick(DIV);
        const v1 = f(1), v2 = f(2), v3 = f(3), v4 = f(4), ans = gcd(gcd(gcd(v1, v2), v3), v4);
        let pf = 2; while (ans % pf) pf++;
        return { v: { ex, v1, v2, v3 }, ans, wr: [[v2, 0], [ans / pf, 1], [gcd(v2, v3), 2]] };
      },
      T: { en: { q: 'What is the <b>largest</b> number that divides <b>{ex}</b> for every natural number n?',
        s: 'Check small n: n = 1 gives {v1}, n = 2 gives {v2}, n = 3 gives {v3}. Their largest common divisor is {ans}, and induction proves {ex} is divisible by {ans} for all n. So the answer is {ans}.',
        t: ['That is the value at n = 2; it must also divide the value at n = 1.', 'That divides it, but it is not the largest such number.', 'Do not skip n = 1: the answer must divide {v1} too.'] } } },

    { id: 'ind4', type: 'num', make(r) {
        const a = r.int(1, 4), d = r.int(2, 4), n = r.int(8, 15), t = k => (a + (k - 1) * d) * (a + k * d);
        return { v: { n, a, d, b: a + d, c: a + 2 * d, e: a + 3 * d, p: a + (n - 1) * d, q: a + n * d }, ans: t(n),
          wr: [[t(n + 1), 0], [t(n - 1), 1], [2 * a + (2 * n - 1) * d, 2]] };
      },
      T: { en: { q: 'Find the <b>{n}th term</b> of the series <b>{a}·{b} + {b}·{c} + {c}·{e} + …</b>',
        s: 'The first factors {a}, {b}, {c}, … form an AP: the {n}th is {a} + ({n} − 1) × {d} = {p}. The second factor is the next number in the AP. So the {n}th term = {p} × {q} = {ans}.',
        t: ['The nth term of an AP is a + (n − 1)d, not a + nd.', 'Off by one: that is the term before.', 'The two factors are multiplied, not added.'] } } },

    { id: 'ind5', type: 'num', make(r) {
        const n = r.int(5, 15), s = n * (n + 1) / 2;
        return { v: { n, n1: n + 1, s }, ans: s * s,
          wr: [[n * (n + 1) * (2 * n + 1) / 6, 0], [s, 1], [n * n * (n + 1) * (n + 1) / 2, 2]] };
      },
      T: { en: { q: 'Find <b>1³ + 2³ + 3³ + … + {n}³</b>.',
        s: '1³ + 2³ + … + n³ = [n(n + 1) ⁄ 2]². With n = {n}: ({n} × {n1} ⁄ 2)² = {s}² = {ans}.',
        t: ['That is the formula for the sum of squares.', 'You forgot to square n(n + 1) ⁄ 2.', 'Square the whole of n(n + 1) ⁄ 2, the 2 included: the bottom is 4.'] } } },

    { id: 'ind6', type: 'mcq', make(r) {
        const d = r.int(2, 4), n = r.int(5, 20), L = 1 + n * d, L0 = 1 + (n - 1) * d;
        return { v: { d, n, t1: 1 + d, t2: 1 + 2 * d, L0, L }, ans: fr(n, L),
          wr: [[fr(n * d, L), 0], [fr(n - 1, L0), 1], [fr(1, L0 * L), 2]] };
      },
      T: { en: { q: 'Find the sum of the first <b>{n}</b> terms of <b>1 ⁄ (1·{t1}) + 1 ⁄ ({t1}·{t2}) + …</b>',
        s: 'With a = 1 + (r − 1){d}, the rth term is 1 ⁄ (a(a + {d})) = (1/{d})[1/a − 1/(a + {d})]. The sum telescopes: (1/{d})(1 − 1/{L}) = {n} ⁄ {L} = {ans}.',
        t: ['You forgot the factor 1/{d} from splitting the term.', 'Off by one: the last term ends with 1/{L}, not 1/{L0}.', 'That is only the {n}th term, not the sum.'] } } }
  ]);
})();

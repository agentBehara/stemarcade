// Exam Drill chapter: Binomial Theorem (AP Inter 2A / JEE Main). Original problems.
(function () {
  const F = n => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
  const C = (n, k) => (k < 0 || k > n) ? 0 : F(n) / (F(k) * F(n - k));
  const xp = p => p === 1 ? 'x' : 'x<sup>' + p + '</sup>';

  DR.add('bin', { subj: 'maths', name: { en: 'Binomial Theorem' }, sub: { en: 'General term, middle term, term independent of x, sum of coefficients, remainders' } }, [
    { id: 'bin1', type: 'num', make(r) {
        const n = r.int(5, 8), a = r.int(2, 3), k = r.int(2, 3);
        return { v: { n, a, k, c: C(n, k), ak: a ** k, k1: k + 1 }, ans: C(n, k) * a ** k,
          wr: [[C(n, k), 0], [C(n, k) * a, 1], [C(n, k - 1) * a ** (k - 1), 2]] };
      },
      T: { en: { q: 'Find the coefficient of <b>x<sup>{k}</sup></b> in the expansion of <b>(1 + {a}x)<sup>{n}</sup></b>.',
        s: 'T<sub>r+1</sub> = <sup>{n}</sup>C<sub>r</sub> ({a}x)<sup>r</sup>. For x<sup>{k}</sup> take r = {k}: <sup>{n}</sup>C<sub>{k}</sub> × {a}<sup>{k}</sup> = {c} × {ak} = {ans}.',
        t: ['You left out the factor {a}<sup>{k}</sup>: the {a} is inside the bracket.', 'You multiplied by {a} only once; it must be raised to the power {k}.', 'x<sup>{k}</sup> is in the term T<sub>{k1}</sub>, where r = {k}, not r = {k} − 1.'] } } },

    { id: 'bin2', type: 'num', make(r) {
        const n = r.pick([4, 6, 8]), a = r.int(2, 3), h = n / 2;
        return { v: { n, a, h, h1: h + 1, c: C(n, h), ah: a ** h }, ans: C(n, h) * a ** h,
          wr: [[C(n, h), 0], [C(n, h - 1) * a ** (h - 1), 1], [C(n, h) * a ** n, 2]] };
      },
      T: { en: { q: 'Find the coefficient of the middle term in the expansion of <b>(1 + {a}x)<sup>{n}</sup></b>.',
        s: 'n = {n} is even, so there are {n} + 1 terms and the middle one is T<sub>{h1}</sub> (r = {h}). Coefficient = <sup>{n}</sup>C<sub>{h}</sub> × {a}<sup>{h}</sup> = {c} × {ah} = {ans}.',
        t: ['Do not forget the factor {a}<sup>{h}</sup> from ({a}x)<sup>{h}</sup>.', 'There are {n} + 1 terms, so the middle one is T<sub>{h1}</sub>, not T<sub>{h}</sub>.', 'In the middle term {a} is raised to r = {h}, not to n = {n}.'] } } },

    { id: 'bin3', type: 'num', make(r) {
      for (;;) {
        const [p, q, ns] = r.pick([[2, 1, [3, 6]], [1, 2, [3, 6, 9]], [3, 1, [4, 8]], [1, 3, [4, 8]]]);
        const n = r.pick(ns), k = r.int(2, 3), rr = p * n / (p + q);
        const ans = C(n, rr) * k ** rr;
        if (ans > 20000) continue;
        return { v: { n, k, p, q, f: '(' + xp(p) + ' + ' + k + '⁄' + xp(q) + ')<sup>' + n + '</sup>', rr, c: C(n, rr), kr: k ** rr, pq: p + q, pn: p * n, xpp: xp(p), xq: xp(q), pp: p === 1 ? '' : p, qq: q === 1 ? '' : q },
          ans, wr: [[C(n, rr), 0], [C(n, rr) * k, 1], [C(n, rr) * k ** (n - rr), 2]] };
      } },
      T: { en: { q: 'Find the term independent of x in the expansion of <b>{f}</b>.',
        s: 'T<sub>r+1</sub> = <sup>{n}</sup>C<sub>r</sub> ({xpp})<sup>{n}−r</sup> ({k}⁄{xq})<sup>r</sup>. Power of x: {pp}({n} − r) − {qq}r = 0, so {pq}r = {pn} and r = {rr}. Term = <sup>{n}</sup>C<sub>{rr}</sub> × {k}<sup>{rr}</sup> = {c} × {kr} = {ans}.',
        t: ['You left out the factor {k}<sup>{rr}</sup> that comes from the second term.', 'You multiplied by {k} only once; it must be raised to the power r = {rr}.', 'The {k} sits in the second term, so its power is r = {rr}, not n − r.'] } } },

    { id: 'bin4', type: 'num', make(r) {
        let a, b, n; do { a = r.int(1, 4); b = r.int(1, 4); n = r.int(3, 6); } while (a === b || Math.abs(a - b) ** n > 5000 || (a + b) ** n > 100000);
        return { v: { a: a === 1 ? '' : a, a1: a, b, n, d: DR.n(a - b) }, ans: (a - b) ** n,
          wr: [[(a + b) ** n, 0], [2 ** n, 1], [a ** n - b ** n, 2]] };
      },
      T: { en: { q: 'Find the sum of the coefficients in the expansion of <b>({a}x − {b})<sup>{n}</sup></b>.',
        s: 'Put x = 1: sum of coefficients = ({a1} − {b})<sup>{n}</sup> = ({d})<sup>{n}</sup> = {ans}.',
        t: ['Keep the minus sign: put x = 1 in ({a}x − {b}).', '2<sup>{n}</sup> is the sum of the binomial coefficients <sup>n</sup>C<sub>r</sub> only; here each term also has powers of {a1} and {b}.', '(p − q)<sup>n</sup> is not p<sup>n</sup> − q<sup>n</sup>.'] } } },

    { id: 'bin5', type: 'num', make(r) {
        const n = r.int(7, 12), h = Math.floor(n / 2);
        return { v: { n, h, mid: n % 2 ? 'T<sub>' + (h + 1) + '</sub>, T<sub>' + (h + 2) + '</sub>' : 'T<sub>' + (h + 1) + '</sub>' }, ans: C(n, h),
          wr: [[2 ** n, 0], [C(n, h - 1), 1], [F(n) / F(h), 2]] };
      },
      T: { en: { q: 'Find the greatest binomial coefficient in the expansion of <b>(1 + x)<sup>{n}</sup></b>.',
        s: 'The coefficients <sup>{n}</sup>C<sub>r</sub> are largest in the middle ({mid}). Greatest = <sup>{n}</sup>C<sub>{h}</sub> = {ans}.',
        t: ['2<sup>{n}</sup> is the sum of all the coefficients, not the largest one.', 'You took the term just before the middle; the largest coefficient is at r = {h}.', '<sup>n</sup>C<sub>r</sub> = n! ⁄ (r! (n − r)!): you used only one factorial in the denominator.'] } } },

    { id: 'bin6', type: 'num', make(r) {
        const [b, k, M] = r.pick([[7, 2, 48], [3, 2, 8], [5, 2, 24], [2, 3, 7], [2, 4, 15], [3, 3, 26], [2, 5, 31], [3, 4, 80]]);
        const m = r.int(10, 40), s = r.int(0, k - 1), e = k * m + s, bs = b ** s;
        return { v: { b, k, M, m, s, e }, ans: bs, wr: [[0, 0], [M - bs, 1], [s ? 1 : b, 2]] };
      },
      T: { en: { q: 'Find the remainder when <b>{b}<sup>{e}</sup></b> is divided by <b>{M}</b>.',
        s: '{b}<sup>{k}</sup> = {M} + 1. So {b}<sup>{e}</sup> = ({M} + 1)<sup>{m}</sup> × {b}<sup>{s}</sup>. Expanding ({M} + 1)<sup>{m}</sup>, every term except the last 1 has the factor {M}, so it leaves remainder 1. Remainder = {b}<sup>{s}</sup> = {ans}.',
        t: ['{b}<sup>{e}</sup> is not a multiple of {M}: the last term of the expansion is 1.', '{b}<sup>{k}</sup> = {M} + 1, not {M} − 1: there is no alternating sign.', 'Split the power exactly: {e} = {k} × {m} + {s}, so the leftover factor is {b}<sup>{s}</sup>.'] } } }
  ]);
})();

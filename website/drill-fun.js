// Exam Drill chapter: Functions (AP Inter 1A / JEE Main). Original problems.
(function () {
  const fr = DR.fr, N = DR.n;
  const xm = a => (a < 0 ? 'x + ' + (-a) : a > 0 ? 'x − ' + a : 'x'); // x − a
  const lin = (a, b) => (a === 1 ? '' : a === -1 ? '−' : N(a)) + 'x' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '');
  const cst = c => (c < 0 ? ' − ' + (-c) : ' + ' + c);
  const perm = (n, m) => { let p = 1; for (let i = 0; i < m; i++) p *= n - i; return p; };
  const fact = n => perm(n, n);

  DR.add('fun', { subj: 'maths', name: { en: 'Functions' }, sub: { en: 'Domain, range, composition, inverse, even and odd functions, counting functions' } }, [
    { id: 'fun1', type: 'num', make(r) {
        const a = r.int(-3, 5), b = a + r.int(4, 9);
        return { v: { xa: xm(a), b: N(b), a1: N(a + 1), a2: N(a + 2), a: N(a) }, ans: b - a - 1, wr: [[b - a, 0], [b - a - 2, 1], [b - a + 1, 2]] };
      },
      T: { en: { q: 'How many integers lie in the domain of <b>f(x) = √({b} − x) ⁄ log({xa})</b>?',
        s: 'Need {xa} > 0 (log), log({xa}) ≠ 0 so {xa} ≠ 1, and {b} − x ≥ 0. So {a} < x ≤ {b} with x ≠ {a1}. Integers: {a2}, …, {b}, that is {ans}.',
        t: ['The log is in the denominator, so log({xa}) ≠ 0: x = {a1} is not allowed.', '√0 = 0 is fine in the numerator, so x = {b} is allowed.', 'log needs {xa} > 0, so x = {a} is out; and x = {a1} makes the denominator 0.'] } } },

    { id: 'fun2', type: 'mcq', make(r) {
        let a, b, c, d;
        do { a = r.int(-5, 6); b = r.int(-7, 7); c = r.int(-4, 5); d = r.int(-7, 7); }
        while (!a || !b || !c || !d || a * d === b * c || a === -d || Math.abs(a) === Math.abs(c) || b * c === -d * d || b * a === c * d);
        return { v: { top: lin(a, b), bot: lin(c, d), a: N(a), b: N(b), c: N(c), d: N(d), cp: c < 0 ? '(' + N(c) + ')' : c }, ans: fr(a, c),
          wr: [[fr(-d, c), 0], [fr(c, a), 1], [fr(b, d), 2]] };
      },
      T: { en: { q: 'The range of <b>f(x) = ({top}) ⁄ ({bot})</b> is all real numbers except one value. That value is',
        s: 'Put y = f(x) and solve for x: x = (b − dy) ⁄ (cy − a) with a = {a}, b = {b}, c = {c}, d = {d}. This fails only when cy = a, so y ≠ {a} ⁄ {cp} = {ans}.',
        t: ['That value is missing from the domain (it makes the denominator 0), not from the range.', 'Upside down: the missing value is (coefficient of x on top) ⁄ (coefficient of x below).', 'That is f(0), which is a value f does take.'] } } },

    { id: 'fun3', type: 'num', make(r) {
        let p, q, s, a, ans, t0, t1, t2;
        do {
          p = r.int(-3, 4); q = r.int(-6, 6); s = r.int(-5, 5); a = r.int(-3, 3);
          const f = x => p * x + q, g = x => x * x + s;
          ans = f(g(a)); t0 = g(f(a)); t1 = f(a) * g(a); t2 = f(a) + g(a);
        } while (!p || p === 1 || !q || !s || !a || new Set([ans, t0, t1, t2]).size < 4);
        const ga = a * a + s;
        return { v: { f: lin(p, q), g: 'x²' + cst(s), a: N(a), ga: N(ga), pp: N(p), ga2: ga < 0 ? '(' + N(ga) + ')' : ga, qs: cst(q) }, ans, wr: [[t0, 0], [t1, 1], [t2, 2]] };
      },
      T: { en: { q: 'If f(x) = <b>{f}</b> and g(x) = <b>{g}</b>, find <b>f(g({a}))</b>.',
        s: 'First the inner function: g({a}) = {ga}. Then f({ga}) = {pp} × {ga2}{qs} = {ans}.',
        t: ['That is g(f({a})): the inner function (g) acts first.', 'f(g(x)) means f of g(x), not f(x) × g(x).', 'Composition is not addition: put g({a}) inside f.'] } } },

    { id: 'fun4', type: 'num', make(r) {
        let a, b, x0, k;
        do { a = r.int(2, 7) * (r() < .25 ? -1 : 1); b = r.int(-9, 9); x0 = r.int(-4, 6); k = a * x0 + b; }
        while (!b || a * k + b === 0 || k === 0 || (k + b) % a === 0);
        return { v: { f: lin(a, b), k: N(k), b: N(b), a: N(a), kb: N(k - b) }, ans: x0,
          wr: [[a * k + b, 0], [fr(1, a * k + b), 1], [fr(k + b, a), 2]] };
      },
      T: { en: { q: 'If f(x) = <b>{f}</b>, find <b>f⁻¹({k})</b>.',
        s: 'f⁻¹({k}) is the x with f(x) = {k}: {f} = {k}, so {a}x = {kb} and x = {ans}.',
        t: ['That is f({k}). The inverse undoes f; it does not apply f again.', 'f⁻¹ means the inverse function, not 1 ⁄ f.', 'Sign slip: subtract {b} from both sides before dividing.'] } } },

    { id: 'fun5', type: 'num', make(r) {
        let c, a, m;
        do { c = r.int(-6, 7); a = r.int(1, 4); m = r.int(-12, 15); } while (!c || m === c || 2 * m === c || !m);
        return { v: { c: cst(c), cv: N(c), a, m: N(m), d: N(m - c), nd: N(c - m) }, ans: 2 * c - m, wr: [[-m, 0], [m, 1], [c - m, 2]] };
      },
      T: { en: { q: 'f(x) = <b>px³ + qx{c}</b>, where p and q are constants. If <b>f({a}) = {m}</b>, find <b>f(−{a})</b>.',
        s: 'g(x) = px³ + qx is odd, so g(−{a}) = −g({a}). g({a}) = {m} − ({cv}) = {d}. So f(−{a}) = −({d}) + ({cv}) = {ans}.',
        t: ['f itself is not odd: the constant {cv} does not change sign.', 'Odd powers change sign: f is not even.', 'You forgot to add the constant {cv} back at the end.'] } } },

    { id: 'fun6', type: 'num', make(r) {
        const one = r() < .5;
        let m, n;
        if (one) { m = r.int(2, 4); n = r.int(m + 1, 6); }
        else { do { m = r.int(2, 4); n = r.int(2, 5); } while (m === n || m * n === 8); }
        const ch = perm(n, m) / fact(m);
        return { v: { m, n, kindI: one ? 1 : 0, nm: n + '<sup>' + m + '</sup>', np: n + '!' + ' ⁄ ' + (n - m) + '!' },
          ans: one ? perm(n, m) : n ** m,
          wr: (one ? [[n ** m, 3], [ch, 4], [fact(n), 5]] : [[m ** n, 0], [m * n, 1]].concat(n > m ? [[perm(n, m), 2]] : []))
            .filter((w, k, a) => w[0] !== (one ? perm(n, m) : n ** m) && a.findIndex(z => z[0] === w[0]) === k).concat([[2 ** (m * n), 6]]).slice(0, 3) };
      },
      T: { en: { w: { kind: ['functions', 'one-one functions'] },
        q: 'A set A has <b>{m}</b> elements and a set B has <b>{n}</b> elements. How many {kind} are there from A to B?',
        s: 'All functions: each of the {m} elements of A picks any of the {n} elements of B, giving {nm}. One-one functions: images must be different, giving {np}. Here the answer is {ans}.',
        t: ['Each element of A chooses its image in B, so it is {n}<sup>{m}</sup>, not {m}<sup>{n}</sup>.', 'Choices multiply for each element; they do not just multiply {m} × {n} once.', 'That counts only one-one functions; images may repeat in a general function.', 'That counts all functions; one-one functions need different images.', 'Order matters: different elements of A get different images, so use ⁿPₘ, not ⁿCₘ.', 'That counts one-one maps of B onto itself; only {m} elements need images.', 'That counts all relations from A to B (subsets of A × B), not functions.'] } } }
  ]);
})();

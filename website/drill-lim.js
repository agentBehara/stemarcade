// Exam Drill chapter: Limits and Derivatives (AP Inter 1B / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const sg = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = (cs, ps) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const p = ps[k]; const x = p === 0 ? '' : p === 1 ? 'x' : 'x' + (p === 2 ? '²' : '³'); s += p === 0 ? (c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '')) + Math.abs(c) : sg(c, !s) + x; }); return s; };
  const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'];

  DR.add('lim', { subj: 'maths', name: { en: 'Limits and Derivatives' }, sub: { en: 'Standard limits, limits at infinity, rules of differentiation, minimum values' } }, [
    { id: 'lm1', type: 'mcq', make(r) {
        const n = r.int(2, 5), a = r.int(2, 3);
        return { v: { n, a, xn: 'x' + SUP[n], an: a + SUP[n], n1: n - 1 }, ans: n * a ** (n - 1), wr: [[a ** (n - 1), 0], [n * a ** n, 1], [a ** n, 2]] };
      },
      T: { en: { q: 'lim<sub>x→{a}</sub> <b>({xn} − {an}) ⁄ (x − {a})</b> =',
        s: 'Standard limit: lim (xⁿ − aⁿ) ⁄ (x − a) = n·aⁿ⁻¹. Here n = {n}, a = {a}: {n} × {a}<sup>{n1}</sup> = {ans}.',
        t: ['You forgot the factor n = {n} in front.', 'The power drops by one: aⁿ⁻¹, not aⁿ.', 'You cannot just put x = {a}; that gives 0 ⁄ 0. Use the standard limit.'] } } },

    { id: 'lm2', type: 'mcq', make(r) {
        let p, q; do { p = r.int(2, 9); q = r.int(2, 9); } while (p === q);
        return { v: { p, q }, ans: fr(p, q), wr: [[fr(q, p), 0], [1, 1], [0, 2]] };
      },
      T: { en: { q: 'lim<sub>x→0</sub> <b>sin {p}x ⁄ {q}x</b> =',
        s: 'Write sin {p}x ⁄ {q}x = ({p} ⁄ {q}) · (sin {p}x ⁄ {p}x). As x → 0, sin {p}x ⁄ {p}x → 1, so the limit is {ans}.',
        t: ['Upside down: the {p} from inside the sine goes on top.', 'sin θ ⁄ θ → 1 only when the bottom matches the angle inside sin.', 'sin {p}x → 0 but so does {q}x; it is 0 ⁄ 0, not 0.'] } } },

    { id: 'lm3', type: 'num', make(r) {
        const d = r.pick([1, 2, 4, 5]), a = r.int(1, 9) * (r() < .3 ? -1 : 1), b = r.int(1, 9), c = r.int(1, 9), e = r.int(1, 9), f = r.int(1, 9);
        return { v: { top: poly([a, b, c], [2, 1, 0]), bot: poly([d, e, f], [2, 1, 0]), a: DR.n(a), d }, ans: a / d, wr: [[c / f, 0], [b / e, 1], [0, 2]] };
      },
      T: { en: { q: 'lim<sub>x→∞</sub> <b>({top}) ⁄ ({bot})</b> =',
        s: 'Divide top and bottom by x². Every term with 1/x or 1/x² goes to 0, leaving {a} ⁄ {d} = {ans}.',
        t: ['That is the value at x = 0 (constant terms), not as x → ∞.', 'The x² terms dominate for large x, not the x terms.', 'Both top and bottom are degree 2, so the limit is the ratio of the leading coefficients, not 0.'] } } },

    { id: 'lm4', type: 'num', make(r) {
        const a = r.int(1, 3) * (r() < .3 ? -1 : 1), b = r.int(-5, 5), c = r.int(-6, 6), x = r.int(-2, 3);
        const fp = 3 * a * x * x + 2 * b * x + c;
        return { v: { f: poly([a, b, c], [3, 2, 1]) || 'x³', x: DR.n(x), fd: poly([3 * a, 2 * b, c], [2, 1, 0]) }, ans: fp,
          wr: [[a * x ** 3 + b * x * x + c * x, 0], [3 * a * x * x + b * x + c, 1], [3 * a * x * x + 2 * b * x, 2]] };
      },
      T: { en: { q: 'If f(x) = <b>{f}</b>, find <b>f′({x})</b>.',
        s: 'f′(x) = {fd}. Put x = {x}: f′({x}) = {ans}.',
        t: ['That is f({x}), the value of the function, not its derivative.', 'd/dx (x²) = 2x: you dropped the 2.', 'd/dx of a term like cx is c, not 0.'] } } },

    { id: 'lm5', type: 'mcq', make(r) {
        const a = r.int(2, 5), b = r.int(1, 3), n = r.int(2, 5);
        return { v: { a, b, n, n1: n - 1 }, ans: n * a * b ** (n - 1), wr: [[n * b ** (n - 1), 0], [b ** n, 1], [n * a * b ** n, 2]] };
      },
      T: { en: { q: 'If y = <b>({a}x + {b})<sup>{n}</sup></b>, then dy/dx at x = 0 is',
        s: 'Chain rule: dy/dx = {n}({a}x + {b})<sup>{n1}</sup> × {a}. At x = 0: {n} × {b}<sup>{n1}</sup> × {a} = {ans}.',
        t: ['Chain rule: multiply by the derivative of the inside, {a}.', 'That is y at x = 0, not the slope.', 'The power drops by one after differentiating.'] } } },

    { id: 'lm6', type: 'num', make(r) {
        const p = r.int(-5, 5) || 3, q = r.int(-10, 20);
        return { v: { f: poly([1, -2 * p, q], [2, 1, 0]), p: DR.n(p), q: DR.n(q), p2: p * p }, ans: q - p * p, wr: [[q, 0], [p, 1], [q + p * p, 2]] };
      },
      T: { en: { q: 'Find the minimum value of <b>f(x) = {f}</b>.',
        s: 'f′(x) = 2x − 2({p}) = 0 gives x = {p}. f″ = 2 > 0, so this is a minimum. f({p}) = {p2} − 2·{p2} + ({q}) = {ans}.',
        t: ['That is f(0). The minimum is where f′(x) = 0.', '{p} is where the minimum happens (the x value), not the minimum value.', 'Sign slip: f({p}) = {q} − {p2}.'] } } }
  ]);
})();

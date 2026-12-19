// Exam Drill chapter: Hyperbola (AP Inter 2B / JEE Main). Original problems, fresh numbers each time.
(function () {
  const N = DR.n, fr = DR.fr;
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const surd = n => { let o = 1, i = 2; while (i * i <= n) { if (n % (i * i) === 0) { n /= i * i; o *= i; } else i++; } return n === 1 ? String(o) : (o === 1 ? '' : o) + '√' + n; };
  const TR = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]]; // a, b, c with c² = a² + b²
  // transverse axis along x (X true): x²/a² − y²/b² = 1; else y²/a² − x²/b² = 1
  const eqn = (a, b, X) => X ? 'x²/' + a * a + ' − y²/' + b * b + ' = 1' : 'y²/' + a * a + ' − x²/' + b * b + ' = 1';
  const foc = (c, X) => X ? '(±' + c + ', 0)' : '(0, ±' + c + ')';
  const cx = (n, v) => (n === 1 ? '' : n) + v;

  DR.add('hyb', { subj: 'maths', name: { en: 'Hyperbola' }, sub: { en: 'Eccentricity, foci, latus rectum, focal distances, asymptotes, rectangular and conjugate hyperbolas' } }, [
    { id: 'hyb1', type: 'mcq', make(r) {
        const [a, b, c] = r.pick(TR), X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, B: b * b, C: c * c }, ans: fr(c, a),
          wr: [[fr(c, b), 0], [fr(c * c, a * a), 1], [fr(a, c), 2]] };
      },
      T: { en: { q: 'The eccentricity of the hyperbola <b>{eq}</b> is',
        s: 'a² = {A} (under the positive term), b² = {B}. e = √(1 + b²/a²) = √(1 + {B}/{A}) = √({C}/{A}) = {ans}.',
        t: ['e = c/a: a is under the positive term; you divided by b.', 'You forgot the square root: e² = {C}/{A}.', 'For a hyperbola e > 1; you turned the fraction upside down.'] } } },

    { id: 'hyb2', type: 'mcq', make(r) {
        const X = r() < 0.5;
        if (r() < 0.3) { // rectangular hyperbola x² − y² = a²
          const a = r.int(2, 6), A = a * a;
          return { v: { eq: X ? 'x² − y² = ' + A : 'y² − x² = ' + A, A, B: A, C: 2 * A, cs: a + '√2', ax: X ? 'x' : 'y' }, ans: V(foc(a + '√2', X)),
            wr: [[V(foc(a, X)), 0], [V(foc(a + '√2', !X)), 1], [V('(0, 0)'), 2]] };
        }
        const [a, b, c] = r.pick(TR);
        return { v: { eq: eqn(a, b, X), A: a * a, B: b * b, C: c * c, cs: c, ax: X ? 'x' : 'y' }, ans: V(foc(c, X)),
          wr: [[V(foc(a, X)), 0], [V(foc(c, !X)), 1], [V(foc(surd(Math.abs(a * a - b * b)), X)), 2]] };
      },
      T: { en: { q: 'The foci of the hyperbola <b>{eq}</b> are',
        s: 'The positive term has {ax}², so the transverse axis is the {ax}-axis. a² = {A}, b² = {B}. c² = a² + b² = {C}, c = {cs}. Foci: {ans}.',
        t: ['Those are the vertices (±a). The foci are at ±c, where c² = a² + b².', 'The positive term has {ax}², so the foci lie on the {ax}-axis.', 'For a hyperbola c² = a² + b²; a² − b² is for an ellipse.'] } } },

    { id: 'hyb3', type: 'mcq', make(r) {
        let a, b; do { a = r.int(3, 9); b = r.int(2, 9); } while (a === b);
        const X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, B: b * b, a, b }, ans: fr(2 * b * b, a),
          wr: [[fr(2 * a * a, b), 0], [fr(b * b, a), 1], [fr(2 * b * b, a * a), 2]] };
      },
      T: { en: { q: 'The length of the latus rectum of the hyperbola <b>{eq}</b> is',
        s: 'a² = {A} (under the positive term), b² = {B}, so a = {a}, b = {b}. Latus rectum = 2b²/a = 2·{B}/{a} = {ans}.',
        t: ['Swapped: it is 2b²/a, where a² is under the positive term.', 'Latus rectum = 2b²/a; you dropped the 2.', 'a = √{A} = {a}; divide by a, not by a².'] } } },

    { id: 'hyb4', type: 'num', make(r) {
        const [a, b, c] = r.pick(TR), X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, tc: 2 * c }, ans: 2 * a, wr: [[2 * b, 0], [a, 1], [2 * c, 2]] };
      },
      T: { en: { q: 'S and S′ are the foci of the hyperbola <b>{eq}</b> and P is any point on it. Find <b>|SP − S′P|</b>.',
        s: '|SP − S′P| = 2a, the length of the transverse axis. a² = {A} (under the positive term), so 2a = {ans}.',
        t: ['a² is under the positive term ({A}); you used b.', '|SP − S′P| = 2a, not a.', '2c = {tc} is the distance between the foci.'] } } },

    { id: 'hyb5', type: 'mcq', make(r) {
        let a, b; do { a = r.int(1, 5); b = r.int(1, 5); } while (a === b || DR.gcd(a, b) > 1);
        const P = b * b, Q = a * a, R = P * Q, X = r() < 0.5;
        const eq = X ? cx(P, 'x²') + ' − ' + cx(Q, 'y²') + ' = ' + R : cx(Q, 'y²') + ' − ' + cx(P, 'x²') + ' = ' + R;
        const L = (p, q, c) => V(cx(p, 'x') + ' ± ' + cx(q, 'y') + ' = ' + c);
        return { v: { eq, lhs: eq.split(' = ')[0], P: cx(P, 'x²'), Q: cx(Q, 'y²'), R, bx: cx(b, 'x'), ay: cx(a, 'y'), Pn: P, Qn: Q }, ans: L(b, a, 0),
          wr: [[L(a, b, 0), 0], [L(P, Q, 0), 1], [L(b, a, a * b), 2]] };
      },
      T: { en: { q: 'The asymptotes of the hyperbola <b>{eq}</b> are',
        s: 'Replace the constant {R} by 0: {lhs} = 0, i.e. ({bx} − {ay})({bx} + {ay}) = 0. So {ans}.',
        t: ['Swapped: {P} = {Q} gives {bx} = ±{ay}.', 'Take the square roots of {Pn} and {Qn}.', 'Asymptotes pass through the centre, so the right side is 0.'] } } },

    { id: 'hyb6', type: 'mcq', make(r) {
        const [q, rr, p] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]]);
        return { v: { e: fr(p, q), q2: q * q, p2: p * p, r2: rr * rr }, ans: fr(p, rr),
          wr: [[fr(q, p), 0], [fr(rr, p), 1], [fr(p * p, rr * rr), 2]] };
      },
      T: { en: { q: 'The eccentricity of a hyperbola is <b>{e}</b>. The eccentricity of its conjugate hyperbola is',
        s: '1/e² + 1/e′² = 1. So 1/e′² = 1 − {q2}/{p2} = {r2}/{p2}, and e′ = {ans}.',
        t: ['e·e′ = 1 is wrong; use 1/e² + 1/e′² = 1.', 'That is 1/e′; turn it upside down.', 'You forgot the square root: that is e′².'] } } }
  ]);
})();

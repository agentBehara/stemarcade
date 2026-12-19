// Exam Drill chapter: Ellipse (AP Inter 2B / JEE Main). Original problems, fresh numbers each time.
(function () {
  const N = DR.n, fr = DR.fr;
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const sg = r => r.pick([1, -1]);
  const surd = n => { let o = 1, i = 2; while (i * i <= n) { if (n % (i * i) === 0) { n /= i * i; o *= i; } else i++; } return n === 1 ? String(o) : (o === 1 ? '' : o) + '√' + n; };
  const TR = [[5, 4, 3], [5, 3, 4], [13, 12, 5], [13, 5, 12], [10, 8, 6], [10, 6, 8], [17, 15, 8], [17, 8, 15]]; // a, b, c with c² = a² − b²
  // x²/A + y²/B = 1 with semi-major a along x (X true) or y
  const eqn = (a, b, X) => X ? 'x²/' + a * a + ' + y²/' + b * b + ' = 1' : 'x²/' + b * b + ' + y²/' + a * a + ' = 1';
  const foc = (c, X) => X ? '(±' + c + ', 0)' : '(0, ±' + c + ')';

  DR.add('ell', { subj: 'maths', name: { en: 'Ellipse' }, sub: { en: 'Eccentricity, foci, latus rectum, focal distances, tangents, area' } }, [
    { id: 'ell1', type: 'mcq', make(r) {
        const [a, b, c] = r.pick(TR), X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, B: b * b, C: c * c }, ans: fr(c, a),
          wr: [[fr(b, a), 0], [fr(c, b), 1], [fr(c * c, a * a), 2]] };
      },
      T: { en: { q: 'The eccentricity of the ellipse <b>{eq}</b> is',
        s: 'a² = {A} (the larger denominator), b² = {B}. e = √(1 − b²/a²) = √(1 − {B}/{A}) = √({C}/{A}) = {ans}.',
        t: ['b/a = √(1 − e²), not e.', 'e = c/a, where a is the semi-major axis; you divided by b.', 'You forgot the square root: e² = {C}/{A}.'] } } },

    { id: 'ell2', type: 'mcq', make(r) {
        const [a, b, c] = r.pick(TR), X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, B: b * b, C: c * c, c, mv: X ? 'x' : 'y' }, ans: V(foc(c, X)),
          wr: [[V(foc(a, X)), 0], [V(foc(c, !X)), 1], [V(foc(surd(a * a + b * b), X)), 2]] };
      },
      T: { en: { q: 'The foci of the ellipse <b>{eq}</b> are',
        s: 'The larger denominator is under {mv}², so the major axis is the {mv}-axis. a² = {A}, b² = {B}. c² = a² − b² = {C}, c = {c}. Foci: {ans}.',
        t: ['Those are the vertices (±a). The foci are at ±c, where c² = a² − b².', 'The larger denominator is under {mv}², so the foci lie on the {mv}-axis.', 'For an ellipse c² = a² − b²; a² + b² is for a hyperbola.'] } } },

    { id: 'ell3', type: 'mcq', make(r) {
        let a, b; do { a = r.int(3, 9); b = r.int(2, 8); } while (b >= a);
        const X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, B: b * b, a, b }, ans: fr(2 * b * b, a),
          wr: [[fr(2 * a * a, b), 0], [fr(b * b, a), 1], [fr(2 * b * b, a * a), 2]] };
      },
      T: { en: { q: 'The length of the latus rectum of the ellipse <b>{eq}</b> is',
        s: 'a² = {A}, b² = {B}, so a = {a}, b = {b}. Latus rectum = 2b²/a = 2·{B}/{a} = {ans}.',
        t: ['Swapped: it is 2b²/a, with a the semi-major axis.', 'Latus rectum = 2b²/a; you dropped the 2.', 'a = √{A} = {a}; divide by a, not by a².'] } } },

    { id: 'ell4', type: 'num', make(r) {
        const [a, b, c] = r.pick(TR), X = r() < 0.5;
        return { v: { eq: eqn(a, b, X), A: a * a, tc: 2 * c }, ans: 2 * a, wr: [[2 * b, 0], [a, 1], [2 * c, 2]] };
      },
      T: { en: { q: 'S and S′ are the foci of the ellipse <b>{eq}</b> and P is any point on it. Find <b>SP + S′P</b>.',
        s: 'SP + S′P = 2a, the length of the major axis. a² = {A}, so 2a = {ans}.',
        t: ['Use the semi-major axis a (larger denominator {A}), not b.', 'SP + S′P = 2a, not a.', '2c = {tc} is the distance between the foci.'] } } },

    { id: 'ell5', type: 'num', make(r) {
        let A, B; do { A = r.int(2, 20); B = r.int(2, 20); } while (A === B);
        const m = r.int(2, 4) * sg(r), m2 = m * m;
        return { v: { eq: 'x²/' + A + ' + y²/' + B + ' = 1', mx: N(m) + 'x', A, B, m: N(m), m2 }, ans: A * m2 + B,
          wr: [[A * m2 - B, 0], [A * m + B, 1], [B * m2 + A, 2]] };
      },
      T: { en: { q: 'The line <b>y = {mx} + c</b> touches the ellipse <b>{eq}</b>. Find <b>c²</b>.',
        s: 'y = mx + c touches x²/a² + y²/b² = 1 when c² = a²m² + b². Here a² = {A}, b² = {B}, m² = {m2}: c² = {A}·{m2} + {B} = {ans}.',
        t: ['c² = a²m² − b² is for the hyperbola. For the ellipse it is + b².', 'You forgot to square m: m² = {m2}.', 'a² is under x² and b² under y²; you swapped them.'] } } },

    { id: 'ell6', type: 'mcq', make(r) {
        let p, q; do { p = r.int(2, 6); q = r.int(2, 6); } while (p === q || p * q === p + q);
        const A = p * p, B = q * q;
        return { v: { eq: B + 'x² + ' + A + 'y² = ' + A * B, R: A * B, A, B, p, q }, ans: fr(p * q, 1, 'π'),
          wr: [[fr(A * B, 1, 'π'), 0], [fr(p + q, 1, 'π'), 1], [fr(Math.max(A, B), 1, 'π'), 2]] };
      },
      T: { en: { q: 'The area enclosed by the ellipse <b>{eq}</b> is',
        s: 'Divide by {R}: x²/{A} + y²/{B} = 1. The semi-axes are {p} and {q}. Area = πab = π·{p}·{q} = {ans}.',
        t: ['Take square roots: the semi-axes are √{A} and √{B}.', 'π(a + b) is not the area; area = πab.', 'πa² is the area of the auxiliary circle, not of the ellipse.'] } } }
  ]);
})();

// Exam Drill chapter: Quadratic Expressions (AP Inter 2A / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const pw = ts => { let s = ''; ts.forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), m = (a === 1 && v) ? '' : String(a); s += s ? (c < 0 ? ' − ' : ' + ') + m + v : (c < 0 ? '−' : '') + m + v; }); return s || '0'; };
  const eq = (b, c) => ({ h: pw([[1, 'x²'], [b, 'x'], [c, '']]) + ' = 0', k: 'q' + b + ',' + c, x: b * 1000 + c + 0.25 });
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };

  DR.add('quad', { subj: 'maths', name: { en: 'Quadratic Expressions' }, sub: { en: 'Sum and product of roots, discriminant, equal roots, maximum and minimum, forming equations' } }, [
    { id: 'quad1', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(2, 5), b = nz(r, -9, 9), c = nz(r, -9, 9);
          const ans = fr(-b, c), w = [fr(-c, b), fr(b, c), fr(-b, a)];
          if (new Set([ans.k].concat(w.map(x => x.k))).size < 4) continue;
          return { v: { e: pw([[a, 'x²'], [b, 'x'], [c, '']]), s: fr(-b, a), p: fr(c, a) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'α and β are the roots of <b>{e} = 0</b>. Find <b>1/α + 1/β</b>.',
        s: 'α + β = −b/a = {s} and αβ = c/a = {p}. 1/α + 1/β = (α + β) ⁄ αβ = −b/c = {ans}.',
        t: ['Upside down: it is (α + β) ⁄ αβ, not αβ ⁄ (α + β).', 'Sign slip: α + β = −b/a.', 'That is α + β. You still have to divide by αβ.'] } } },

    { id: 'quad2', type: 'num', make(r) {
        const a = r.pick([1, 1, 2]), b = r.int(3, 11);
        const ans = Math.floor(b * b / (4 * a)) + 1;
        return { v: { e: pw([[a, 'x²'], [b, 'x']]), a, b, b2: b * b, a4: 4 * a }, ans, wr: [[ans - 1, 0], [Math.floor(b * b / a) + 1, 1], [Math.floor(b * b / (2 * a)) + 1, 2]] };
      },
      T: { en: { q: 'Find the least positive integer c for which <b>{e} + c = 0</b> has non-real (imaginary) roots.',
        s: 'Non-real roots need Δ = b² − 4ac to be negative: {b2} − {a4}c is negative only when c is more than {b2} ⁄ {a4}. The least such integer is {ans}.',
        t: ['At that c, Δ ≥ 0 and the roots are still real. Δ must be strictly negative.', 'Δ = b² − 4ac: you left out the 4.', 'Δ = b² − 4ac, not b² − 2ac.'] } } },

    { id: 'quad3', type: 'mcq', make(r) {
        for (;;) {
          const b = r.int(2, 9), c = r.int(1, 6);
          if (b * b === 4 * c || b === 1) continue;
          return { v: { b, c, b2: b * b, c4: 4 * c }, ans: fr(b * b, 4 * c), wr: [[fr(b * b, c), 0], [fr(b, 4 * c), 1], [fr(4 * c, b * b), 2]] };
        }
      },
      T: { en: { q: 'For what value of k does <b>kx² − {b}x + {c} = 0</b> have equal roots?',
        s: 'Equal roots: Δ = b² − 4ac = 0. So {b2} − 4·k·{c} = 0, giving k = {b2} ⁄ {c4} = {ans}.',
        t: ['Δ = b² − 4ac: you left out the 4.', 'b must be squared: b² = {b2}.', 'Upside down: k = b² ⁄ (4c).'] } } },

    { id: 'quad4', type: 'num', make(r) {
        for (;;) {
          const a = r.pick([1, 1, 2, 3]), s = nz(r, -6, 6), t = nz(r, -6, 6);
          const ans = s * s - 2 * t;
          if (new Set([ans, s * s + 2 * t, s * s - t, s * s]).size < 4) continue;
          return { v: { e: pw([[a, 'x²'], [-a * s, 'x'], [a * t, '']]), s: DR.n(s), t: DR.n(t), s2: s * s, t2: DR.n(2 * t) }, ans, wr: [[s * s + 2 * t, 0], [s * s - t, 1], [s * s, 2]] };
        }
      },
      T: { en: { q: 'If α and β are the roots of <b>{e} = 0</b>, find <b>α² + β²</b>.',
        s: 'α + β = {s}, αβ = {t}. α² + β² = (α + β)² − 2αβ = {s2} − ({t2}) = {ans}.',
        t: ['Sign slip: (α + β)² = α² + β² + 2αβ, so subtract 2αβ.', '(α + β)² has 2αβ, not αβ.', 'You forgot to subtract 2αβ.'] } } },

    { id: 'quad5', type: 'num', make(r) {
        for (;;) {
          const a = r.pick([-3, -2, -1, 1, 2, 3]), x0 = nz(r, -4, 4), c = r.int(-9, 9);
          const b = -2 * a * x0, ans = c - a * x0 * x0;
          if (!ans || new Set([ans, x0, -ans, c]).size < 4) continue;
          return { v: { e: pw([[a, 'x²'], [b, 'x'], [c, '']]), kindI: a < 0 ? 0 : 1, x0: DR.n(x0), a: DR.n(a), b: DR.n(b), c: DR.n(c) }, ans, wr: [[x0, 0], [-ans, 1], [c, 2]] };
        }
      },
      T: { en: { w: { kind: ['maximum', 'minimum'] }, q: 'Find the <b>{kind}</b> value of <b>{e}</b>.',
        s: 'The extreme value is at x = −b ⁄ 2a = {x0}. Put it in: f({x0}) = (4ac − b²) ⁄ 4a = {ans}. It is a {kind} because a = {a}.',
        t: ['x = −b ⁄ 2a is where the {kind} occurs. Put it back into the expression to get the value.', 'Sign slip: the extreme value is (4ac − b²) ⁄ 4a, not (b² − 4ac) ⁄ 4a.', 'f(0) = c is just the value at x = 0, not the {kind}.'] } } },

    { id: 'quad6', type: 'mcq', make(r) {
        const m = nz(r, -4, 4), n = r.pick([2, 3, 5, 6, 7]);
        return { v: { m: DR.n(m), n, s: DR.n(2 * m), p: DR.n(m * m - n) }, ans: eq(-2 * m, m * m - n),
          wr: [[eq(2 * m, m * m - n), 0], [eq(-2 * m, m * m + n), 1], [eq(-m, m * m - n), 2]] };
      },
      T: { en: { q: 'The quadratic equation whose roots are <b>{m} + √{n}</b> and <b>{m} − √{n}</b> is',
        s: 'Sum of roots = {s}. Product = ({m})² − (√{n})² = {p}. The equation is x² − (sum)x + (product) = 0: {ans}.',
        t: ['The equation is x² − (sum)x + product = 0: the middle term takes a minus.', '(m + √n)(m − √n) = m² − n, not m² + n.', 'The √{n} parts cancel, but the {m}s add: the sum is 2 × {m}.'] } } }
  ]);
})();

// Exam Drill chapter: Vectors (AP Inter 1A / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const vs = (a) => { // vector a1 i + a2 j + a3 k as text
    const n = ['i', 'j', 'k']; let s = '';
    a.forEach((c, k) => { if (!c) return; const m = Math.abs(c) === 1 ? '' : Math.abs(c); s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + m + n[k]; });
    return s || '0';
  };
  const nz = r => { let x; do x = r.int(-4, 4); while (!x); return x; };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  DR.add('vec', { subj: 'maths', name: { en: 'Vectors' }, sub: { en: 'Dot and cross product, projection, area, volume' } }, [
    { id: 'vc1', type: 'num', make(r) {
        const a = [nz(r), nz(r), nz(r)], b = [nz(r), nz(r), nz(r)];
        const d = dot(a, b), abs = a.reduce((s, x, k) => s + Math.abs(x * b[k]), 0);
        return { v: { a: vs(a), b: vs(b), t: a.map((x, k) => '(' + DR.n(x) + ')(' + DR.n(b[k]) + ')').join(' + ') }, ans: d,
          wr: [[abs, 0], [a[0] * b[0] + a[1] * b[1], 1], [(a[0] + a[1] + a[2]) * (b[0] + b[1] + b[2]), 2]] };
      },
      T: { en: { q: 'If <b>a</b> = {a} and <b>b</b> = {b}, find <b>a · b</b>.',
        s: 'a · b = a₁b₁ + a₂b₂ + a₃b₃ = {t} = {ans}.',
        t: ['Keep the signs: a negative component times a positive one gives a negative term.', 'You left out the k components.', 'Multiply matching components only, then add. Do not multiply the sums.'] } } },

    { id: 'vc2', type: 'mcq', make(r) {
        const p = r.int(2, 6), q = r.int(2, 6), th = r.pick([60, 120]);
        const ab = th === 60 ? p * q / 2 : -p * q / 2, s2 = p * p + q * q + 2 * ab;
        return { v: { p, q, s2, pq: p * p + q * q }, ans: ab, wr: [[2 * ab, 0], [-ab, 1], [p * q, 2]] };
      },
      T: { en: { q: '|<b>a</b>| = <b>{p}</b>, |<b>b</b>| = <b>{q}</b> and |<b>a</b> + <b>b</b>| = <b>√{s2}</b>. Find <b>a · b</b>.',
        s: '|a + b|² = |a|² + |b|² + 2 a·b, so {s2} = {pq} + 2 a·b, giving a·b = ({s2} − {pq}) ⁄ 2 = {ans}.',
        t: ['You forgot to divide by 2: |a + b|² has the term 2 a·b.', 'Sign slip: check whether {s2} is more or less than {pq}.', 'a·b = |a||b| only when the vectors point the same way.'] } } },

    { id: 'vc3', type: 'mcq', make(r) {
        const [b, m] = r.pick([[[2, 1, 2], 3], [[1, 2, 2], 3], [[3, 0, 4], 5], [[2, 3, 6], 7], [[0, 3, 4], 5], [[6, 2, 3], 7]]);
        let a, d; do { a = [nz(r), nz(r), nz(r)]; d = dot(a, b); } while (!d);
        return { v: { a: vs(a), b: vs(b), d: DR.n(d), m }, ans: fr(d, m), wr: [[d, 0], [fr(d, m * m), 1], [fr(-d, m), 2]] };
      },
      T: { en: { q: 'The projection of <b>a</b> = {a} on <b>b</b> = {b} is',
        s: 'Projection = (a · b) ⁄ |b|. a · b = {d}, |b| = {m}, so the projection is {ans}.',
        t: ['You forgot to divide by |b| = {m}.', 'Divide by |b|, not |b|². (a·b)/|b|² gives the scale factor for the projection vector.', 'Sign slip in a · b.'] } } },

    { id: 'vc4', type: 'num', make(r) {
        let a, b, c; do { a = [nz(r), nz(r), 0]; b = [nz(r), nz(r), 0]; c = a[0] * b[1] - a[1] * b[0]; } while (!c);
        const A = Math.abs(c) / 2;
        return { v: { a: vs(a), b: vs(b), c: Math.abs(c) }, ans: A, wr: [[Math.abs(c), 0], [Math.abs(a[0] * b[1] + a[1] * b[0]) / 2, 1], [Math.abs(dot(a, b)) / 2, 2]] };
      },
      T: { en: { q: 'Find the area of the triangle with sides <b>a</b> = {a} and <b>b</b> = {b}.',
        s: 'Area = ½ |a × b|. Here a × b = (a₁b₂ − a₂b₁) k, with size {c}. Area = {c} ⁄ 2 = {ans}.',
        t: ['That is the parallelogram. The triangle is half of it.', 'The cross product has a minus: a₁b₂ − a₂b₁.', 'Area uses the cross product, not the dot product.'] } } },

    { id: 'vc5', type: 'mcq', make(r) {
        for (;;) {
          const p = nz(r), q = nz(r), x = nz(r), z = nz(r), y = r.pick([1, 2, -1, -2]);
          const k = p * x + q * z; if (k % y || !k) continue;
          return { v: { p: DR.n(p), q: DR.n(q), x: DR.n(x), y: DR.n(y), z: DR.n(z), eq: DR.n(k) + (y < 0 ? ' − ' : ' + ') + (Math.abs(y) === 1 ? '' : Math.abs(y)) + 'λ', yv: DR.n(y), k: DR.n(k), a: vs([p, 0, 0]) + ' + λj ' + (q < 0 ? '− ' : '+ ') + (Math.abs(q) === 1 ? '' : Math.abs(q)) + 'k', b: vs([x, y, z]), }, ans: -k / y,
            wr: [[k / y, 0], [-k, 1], [fr(-y, k), 2]] };
        }
      },
      T: { en: { q: 'For what λ are <b>{a}</b> and <b>{b}</b> perpendicular?',
        s: 'Perpendicular means the dot product is 0: ({p})({x}) + λ({y}) + ({q})({z}) = 0, so {eq} = 0 and λ = {ans}.',
        t: ['Sign slip when moving {k} across the equals sign.', 'You forgot to divide by the coefficient of λ, which is {y}.', 'λ = −{k} ⁄ {y}, not the other way up.'] } } },

    { id: 'vc6', type: 'num', make(r) {
        for (;;) {
          const a = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], b = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], c = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)];
          const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
          const bad = a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
          if (!det || Math.abs(det) > 60 || bad === det) continue;
          return { v: { a: vs(a), b: vs(b), c: vs(c), d: DR.n(det) }, ans: Math.abs(det), wr: [[Math.abs(det) / 6, 0], [Math.abs(det) / 2, 1], [Math.abs(bad), 2]] };
        }
      },
      T: { en: { q: 'Find the volume of the parallelepiped with edges <b>{a}</b>, <b>{b}</b> and <b>{c}</b>.',
        s: 'Volume = |[a b c]| = |a · (b × c)|, the absolute value of the 3 × 3 determinant of the components. The determinant is {d}, so the volume is {ans}.',
        t: ['Dividing by 6 gives the tetrahedron, not the parallelepiped.', 'No ½ here: that is for triangle area.', 'Expanding a determinant, the middle term takes a minus sign.'] } } }
  ]);
})();

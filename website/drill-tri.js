// Exam Drill chapter: Properties of Triangles (AP Inter 1A / JEE Main). Original problems on triangles with whole-number area.
(function () {
  const fr = DR.fr;
  const TRI = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [13, 14, 15], [9, 10, 17], [11, 13, 20], [5, 5, 6], [5, 5, 8],
    [10, 13, 13], [4, 13, 15], [7, 15, 20], [10, 17, 21], [13, 20, 21], [6, 25, 29], [12, 16, 20], [20, 21, 29], [10, 10, 12], [15, 15, 24]];
  const info = t => { const [a, b, c] = t, s = (a + b + c) / 2, D = Math.round(Math.sqrt(s * (s - a) * (s - b) * (s - c))); return { s, D, right: a * a + b * b === c * c }; };
  const L = ['a', 'b', 'c'], AL = ['A', 'B', 'C'], SUB = ['₁', '₂', '₃'];
  // random labelling of the sides; returns sides [a, b, c] and i (asked side) and j (another side with a different length)
  const lab = (r, t) => { const S = r.shuffle(t); let i, j; do { i = r.int(0, 2); j = r.int(0, 2); } while (S[i] === S[j]); return { S, i, j }; };
  const terminating = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;
  const SA = [[3, 5, 4], [4, 5, 3], [5, 13, 12], [12, 13, 5], [8, 17, 15], [15, 17, 8], [7, 25, 24], [24, 25, 7]];

  DR.add('tri', { subj: 'maths', name: { en: 'Properties of Triangles' }, sub: { en: 'Sine rule, half-angle formulas, area, circumradius, inradius and ex-radii' } }, [
    { id: 'tri1', type: 'mcq', make(r) {
        const [p, q, c] = r.pick(SA), a = r.int(2, 20);
        return { v: { a, sa: fr(p, q), aq: a * q, p2: 2 * p }, ans: fr(a * q, 2 * p), wr: [[fr(a * q, p), 0], [fr(a * p, 2 * q), 1], [fr(a * q, 2 * c), 2]] };
      },
      T: { en: { q: 'In triangle ABC, a = <b>{a}</b> and sin A = <b>{sa}</b>. Find the circumradius <b>R</b>.',
        s: 'Sine rule: a ⁄ sin A = 2R. So R = a ⁄ (2 sin A) = {aq} ⁄ {p2} = {ans}.',
        t: ['a ⁄ sin A is 2R, not R: divide by 2.', 'Divide a by sin A; do not multiply.', 'The sine rule uses sin A, not cos A.'] } } },

    { id: 'tri2', type: 'mcq', make(r) {
        let t, s, D, S, i, j;
        do { t = r.pick(TRI); ({ s, D } = info(t)); ({ S, i, j } = lab(r, t)); } while (D === s * (s - S[i]) || s === s - S[j] || D * D === s * s * (s - S[i]) * (s - S[j]));
        return { v: { a: S[0], b: S[1], c: S[2], X: AL[i], x: L[i], s, D, r: fr(D, s), sx: s - S[i] }, ans: fr(D, s * (s - S[i])),
          wr: [[fr(s * (s - S[i]), D), 0], [fr(D, s * s), 1], [fr(D, s * (s - S[j])), 2]] };
      },
      T: { en: { q: 'In triangle ABC, a = <b>{a}</b>, b = <b>{b}</b>, c = <b>{c}</b>. Find <b>tan({X}/2)</b>.',
        s: 's = {s}, Δ = √(s(s − a)(s − b)(s − c)) = {D}, r = Δ ⁄ s = {r}. tan({X}/2) = r ⁄ (s − {x}) = {r} ⁄ {sx} = {ans}.',
        t: ['Upside down: tan({X}/2) = r ⁄ (s − {x}).', 'Divide r by s − {x}, not by s.', 'For angle {X} use s − {x}, the side opposite {X}.'] } } },

    { id: 'tri3', type: 'num', make(r) {
        const t = r.pick(TRI.filter(t => !info(t).right)), { s, D } = info(t), S = r.shuffle(t);
        return { v: { a: S[0], b: S[1], c: S[2], s, s1: s - S[0], s2: s - S[1], s3: s - S[2], D2: D * D }, ans: D,
          wr: [[D * D, 0], [t[0] * t[1] / 2, 1], [t[0] * t[1] * t[2] / 4, 2]] };
      },
      T: { en: { q: 'Find the area of the triangle with sides <b>{a}</b>, <b>{b}</b> and <b>{c}</b>.',
        s: 'Heron: s = ({a} + {b} + {c}) ⁄ 2 = {s}. Δ = √(s(s − a)(s − b)(s − c)) = √({s} × {s1} × {s2} × {s3}) = √{D2} = {ans}.',
        t: ['You forgot the square root.', '½ × base × height works with two sides only when the angle between them is 90°.', 'Δ = abc ⁄ (4R): you left out R.'] } } },

    { id: 'tri4', type: 'mcq', make(r) {
        const t = r.pick(TRI), { s, D } = info(t), S = r.shuffle(t), abc = t[0] * t[1] * t[2];
        return { v: { a: S[0], b: S[1], c: S[2], D, abc, D4: 4 * D }, ans: fr(abc, 4 * D), wr: [[fr(abc, 2 * D), 0], [fr(D, s), 1], [fr(4 * D, abc), 2]] };
      },
      T: { en: { q: 'Find the circumradius <b>R</b> of the triangle with sides <b>{a}</b>, <b>{b}</b> and <b>{c}</b>.',
        s: 'By Heron’s formula Δ = {D}. R = abc ⁄ (4Δ) = {abc} ⁄ {D4} = {ans}.',
        t: ['The formula has 4Δ in the denominator, not 2Δ.', 'That is the inradius r = Δ ⁄ s.', 'Upside down: R = abc ⁄ (4Δ).'] } } },

    { id: 'tri5', type: 'num', make(r) {
        let t, s, D, S, i;
        do { t = r.pick(TRI); ({ s, D } = info(t)); ({ S, i } = lab(r, t)); } while (!terminating(D / s) || new Set([D / s, D / (2 * s), D / (s - S[i]), s / D].map(x => x.toFixed(4))).size < 4);
        return { v: { a: S[0], b: S[1], c: S[2], s, D }, ans: D / s, wr: [[D / (2 * s), 0], [D / (s - S[i]), 1], [s / D, 2]] };
      },
      T: { en: { q: 'Find the inradius <b>r</b> of the triangle with sides <b>{a}</b>, <b>{b}</b> and <b>{c}</b>.',
        s: 's = {s}, Δ = √(s(s − a)(s − b)(s − c)) = {D}. r = Δ ⁄ s = {D} ⁄ {s} = {ans}.',
        t: ['s is half the perimeter; you divided by the whole perimeter.', 'Δ ⁄ (s − a) is an ex-radius. The inradius is Δ ⁄ s.', 'Upside down: r = Δ ⁄ s.'] } } },

    { id: 'tri6', type: 'mcq', make(r) {
        const t = r.pick(TRI), { s, D } = info(t), { S, i, j } = lab(r, t);
        const o = S.reduce((x, y) => x + y, 0) - S[i];
        return { v: { a: S[0], b: S[1], c: S[2], k: SUB[i], x: L[i], s, D, sx: s - S[i] }, ans: fr(D, s - S[i]),
          wr: [[fr(D, s), 0], [fr(D, s - S[j]), 1], [fr(D, o), 2]] };
      },
      T: { en: { q: 'In triangle ABC, a = <b>{a}</b>, b = <b>{b}</b>, c = <b>{c}</b>. Find the ex-radius <b>r{k}</b>.',
        s: 's = {s}, Δ = √(s(s − a)(s − b)(s − c)) = {D}. r{k} = Δ ⁄ (s − {x}) = {D} ⁄ {sx} = {ans}.',
        t: ['That is the inradius r = Δ ⁄ s.', 'r{k} goes with side {x}: use s − {x}.', 's is half the perimeter, so s − {x} is not the sum of the other two sides.'] } } }
  ]);
})();

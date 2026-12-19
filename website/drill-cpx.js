// Exam Drill chapter: Complex Numbers (AP Inter 2A / JEE Main). Original problems.
(function () {
  const fr = DR.fr, P = (n, d) => fr(n, d, 'π');
  // complex number (rn + in·i) / d as an answer value
  const cz = (rn, inn, d) => {
    d = d || 1; const R = fr(rn, d), I = fr(inn, d); let h = '';
    if (R.x) h = R.h;
    if (I.x) { const ai = fr(Math.abs(inn), Math.abs(d)); const m = ai.x === 1 ? '' : ai.h; h += h ? (I.x < 0 ? ' − ' : ' + ') + m + 'i' : (I.x < 0 ? '−' : '') + m + 'i'; }
    return { h: h || '0', k: 'z' + R.k + ',' + I.k, x: R.x * 1000 + I.x + 0.000123 };
  };
  const zs = (a, b) => cz(a, b).h;
  // ±(p + qi), written with a positive real part
  const pm = (p, q) => { if (p < 0 || (p === 0 && q < 0)) { p = -p; q = -q; } return { h: '±(' + zs(p, q) + ')', k: 'pm' + p + ',' + q, x: p * 1000 + q + 0.5 }; };
  // line Ax + By + C = 0, reduced, A > 0 (or A = 0, B > 0)
  const line = (A, B, C) => {
    const g = DR.gcd(DR.gcd(A, B), C); A /= g; B /= g; C /= g;
    if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; C = -C; }
    let s = ''; [[A, 'x'], [B, 'y'], [C, '']].forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), m = (a === 1 && v) ? '' : String(a); s += s ? (c < 0 ? ' − ' : ' + ') + m + v : (c < 0 ? '−' : '') + m + v; });
    return { h: s + ' = 0', k: 'L' + A + ',' + B + ',' + C, x: A * 1e6 + B * 1e3 + C + 0.25 };
  };
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };

  DR.add('cpx', { subj: 'maths', name: { en: 'Complex Numbers' }, sub: { en: 'Modulus, argument, conjugate, division, powers of i, locus, square roots' } }, [
    { id: 'cpx1', type: 'num', make(r) {
        const T = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]];
        for (;;) {
          const [a0, b0, m1] = r.pick(T), [c0, d0, m2] = r.pick(T);
          const a = a0 * r.pick([1, -1]), b = b0 * r.pick([1, -1]), c = c0 * r.pick([1, -1]), d = d0 * r.pick([1, -1]);
          // z1 · conj(z2) = (a + bi)(c − di)
          const re = a * c + b * d, im = b * c - a * d;
          const w = Math.abs(re) + Math.abs(im);
          if (w === m1 * m2) continue;
          return { v: { z1: zs(a, b), z2: zs(c, d), m1, m2 }, ans: m1 * m2, wr: [[m1 + m2, 0], [m1 * m1 * m2 * m2, 1], [w, 2]] };
        }
      },
      T: { en: { q: 'If z₁ = <b>{z1}</b> and z₂ = <b>{z2}</b>, find <b>|z₁ · z̄₂|</b>.',
        s: '|z̄₂| = |z₂|, and the modulus of a product is the product of the moduli. |z₁| = {m1}, |z₂| = {m2}, so |z₁ · z̄₂| = {m1} × {m2} = {ans}.',
        t: ['|z₁ z₂| = |z₁| × |z₂|: multiply the moduli, do not add them.', 'You forgot the square root: |x + iy| = √(x² + y²).', 'The modulus is √(x² + y²), not |x| + |y|.'] } } },

    { id: 'cpx2', type: 'mcq', make(r) {
        const [al, x0, y0] = r.pick([[[1, 4], 1, '1'], [[1, 6], '√3', '1'], [[1, 3], '1', '√3']]);
        const k = r.pick([1, 2]), Q = r.pick([2, 3, 4]);
        const sx = Q === 2 || Q === 3 ? -1 : 1, sy = Q === 2 ? 1 : -1;
        const re = (sx < 0 ? '−' : '') + (k === 1 ? x0 : (x0 === 1 || x0 === '1' ? '2' : '2' + x0));
        const imM = k === 1 ? (y0 === '1' ? '' : y0) : (y0 === '1' ? '2' : '2' + y0);
        const z = re + (sy < 0 ? ' − ' : ' + ') + (y0 === '√3' ? (k === 1 ? 'i√3' : '2i√3') : imM + 'i');
        const [n, d] = al, a = P(n, d), pa = P(d - n, d), ma = P(-(d - n), d), pp = P(d + n, d);
        let ans, wr;
        if (Q === 2) { ans = pa; wr = [[a, 0], [ma, 1], [pp, 2]]; }
        else if (Q === 3) { ans = ma; wr = [[a, 0], [pa, 1], [pp, 2]]; }
        else { ans = P(-n, d); wr = [[a, 1], [ma, 2], [P(2 * d - n, d), 2]]; }
        return { v: { z, al: a }, ans, wr };
      },
      T: { en: { q: 'The principal argument of <b>z = {z}</b> is',
        s: 'Reference angle α = tan⁻¹|y/x| = {al}. Find the quadrant from the signs of x and y, then use α, π − α, −(π − α) or −α. Principal argument (in (−π, π]) = {ans}.',
        t: ['You ignored the quadrant: tan⁻¹|y/x| = {al} is only the reference angle.', 'Check the sign: points above the real axis have a positive argument, points below have a negative one.', 'The principal argument lies in (−π, π]. Use π − α in the 2nd quadrant and −(π − α) in the 3rd.'] } } },

    { id: 'cpx3', type: 'mcq', make(r) {
        for (;;) {
          const p = nz(r, -4, 4), q = nz(r, -4, 4), c = nz(r, -3, 3), d = nz(r, -3, 3);
          if (c * c === d * d) continue;
          const a = p * c - q * d, b = p * d + q * c;
          if (!a || !b) continue;
          const D = c * c + d * d;
          return { v: { z1: zs(a, b), z2: zs(c, d), zc: zs(c, -d), num: zs(a * c + b * d, b * c - a * d), D }, ans: cz(p, q),
            wr: [[cz(a * c - b * d, a * d + b * c, D), 0], [cz(a * c + b * d, b * c - a * d, c * c - d * d), 1], [cz(p, -q), 2]] };
        }
      },
      T: { en: { q: 'Write <b>({z1}) ⁄ ({z2})</b> in the form x + iy.',
        s: 'Multiply top and bottom by the conjugate {zc}. Top: ({z1})({zc}) = {num}. Bottom: |z|² = {D}. Divide each part by {D}: {ans}.',
        t: ['Multiply by the conjugate, with the sign of the imaginary part changed, not by the denominator itself.', 'The bottom is c² + d² because i² = −1, not c² − d².', 'Sign slip in the imaginary part: −i × i = +1.'] } } },

    { id: 'cpx4', type: 'mcq', make(r) {
        const V = [[1, 0], [0, 1], [-1, 0], [0, -1]];
        const mA = [[1, 0], [0, 1], [1, 0], [0, -1]];   // i² taken as 1
        const mB = [[1, 0], [0, 1], [1, 0], [0, 1]];    // remainder on division by 2
        const mC = [[1, 0], [0, -1], [-1, 0], [0, 1]];  // i and i³ swapped
        for (;;) {
          const e = [r.int(10, 99), r.int(10, 99), r.int(10, 99), r.int(10, 99)];
          if (new Set(e).size < 4) continue;
          const sum = m => e.reduce((s, x) => [s[0] + m[x % 4][0], s[1] + m[x % 4][1]], [0, 0]);
          const [s, a, b, c] = [V, mA, mB, mC].map(sum).map(t => cz(t[0], t[1]));
          if (new Set([s.k, a.k, b.k, c.k]).size < 4) continue;
          return { v: { p: e[0], q: e[1], u: e[2], w: e[3], rs: e.map(x => x % 4).join(', ') }, ans: s, wr: [[a, 0], [b, 1], [c, 2]] };
        }
      },
      T: { en: { q: 'Simplify <b>i<sup>{p}</sup> + i<sup>{q}</sup> + i<sup>{u}</sup> + i<sup>{w}</sup></b>.',
        s: 'Powers of i repeat every 4: i⁰ = 1, i¹ = i, i² = −1, i³ = −i. The remainders on dividing the powers by 4 are {rs}. Adding the matching values gives {ans}.',
        t: ['i² = −1, not 1.', 'Divide the power by 4, not by 2: powers of i repeat every 4 steps.', 'You swapped i and i³: i¹ = i and i³ = −i.'] } } },

    { id: 'cpx5', type: 'mcq', make(r) {
        for (;;) {
          const a1 = r.int(-4, 4), a2 = r.int(-4, 4), b1 = r.int(-4, 4), b2 = r.int(-4, 4);
          if (a1 === b1 && a2 === b2) continue;
          if ((!a1 && !a2) || (!b1 && !b2)) continue;
          const A = 2 * (b1 - a1), B = 2 * (b2 - a2), C = a1 * a1 + a2 * a2 - b1 * b1 - b2 * b2;
          if (!C) continue;
          const ans = line(A, B, C), w0 = line(b2 - a2, -(b1 - a1), (b1 - a1) * a2 - (b2 - a2) * a1), w1 = line(A, B, -C), w2 = line(A / 2, B / 2, C);
          if (new Set([ans.k, w0.k, w1.k, w2.k]).size < 4) continue;
          return { v: { za: zs(a1, a2), zb: zs(b1, b2), na: a1 * a1 + a2 * a2, nb: b1 * b1 + b2 * b2 }, ans, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The locus of z = x + iy satisfying <b>|z − ({za})| = |z − ({zb})|</b> is',
        s: 'z is equally far from the points {za} and {zb}, so the locus is the perpendicular bisector of the segment joining them. Square both sides and expand: the x² and y² cancel and |a|² = {na}, |b|² = {nb} give {ans}.',
        t: ['That line passes through both points. Equal distance from two points gives the perpendicular bisector.', 'Sign slip in the constant: it is |a|² − |b|² after moving terms across.', 'Expanding (x − a₁)² gives −2a₁x: you dropped the factor 2.'] } } },

    { id: 'cpx6', type: 'mcq', make(r) {
        for (;;) {
          const p = r.int(1, 4), q = nz(r, -4, 4);
          if (p === Math.abs(q)) continue;
          const a = p * p - q * q, b = 2 * p * q;
          const ans = pm(p, q), w0 = pm(p, -q), w1 = pm(q, p), w2 = pm(p * p, Math.sign(q) * q * q);
          if (new Set([ans.k, w0.k, w1.k, w2.k]).size < 4) continue;
          return { v: { z: zs(a, b), a: DR.n(a), b: DR.n(b), m: p * p + q * q, x2: p * p, y2: q * q }, ans, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The square roots of <b>{z}</b> are',
        s: 'Let (x + iy)² = {z}. Then x² − y² = {a} and 2xy = {b}. Also x² + y² = |z| = {m}. So x² = {x2}, y² = {y2}, and 2xy = {b} fixes the signs: {ans}.',
        t: ['Sign slip: 2xy = {b} decides whether x and y have the same or opposite signs.', 'x² − y² = {a} tells you which part is larger: you swapped x and y.', 'Those are x² and y². Take their square roots.'] } } }
  ]);
})();

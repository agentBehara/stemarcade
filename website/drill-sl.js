// Exam Drill chapter: Straight Lines (AP Inter 1B / JEE Main). Original problems.
(function () {
  const N = DR.n, fr = DR.fr, gcd = DR.gcd;
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) % 1000003; return h; };
  const S = h => ({ h, k: 's' + h, x: hash(h) });
  // terms [[coef, 'x²'], ...] -> "3x² − 4xy + 5 = 0"
  const ex = ts => { let s = ''; ts.forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), m = (a === 1 && v) ? '' : a; s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + m + v; }); return s || '0'; };
  const eq = (ts, rhs) => ex(ts) + ' = ' + N(rhs || 0);
  const norm = (cs, sign) => { const g = cs.reduce((a, b) => gcd(a, b), 0) || 1; const f = cs.find(c => c) < 0 && sign !== false ? -1 : 1; return cs.map(c => c * f / g); };
  const diff = a => new Set(a.map(v => Math.round(DR.val(v).x * 1e4))).size === a.length;
  // c√n ⁄ d, simplified
  const sd = (c, n, d) => { d = d || 1; let o = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; o *= i; } c *= o; if (n === 1 || !c) return fr(c, d);
    const g = gcd(c, d); c /= g; d /= g; if (d < 0) { c = -c; d = -d; } const top = (Math.abs(c) === 1 ? '' : Math.abs(c)) + '√' + n;
    return { h: (c < 0 ? '−' : '') + (d === 1 ? top : '<span class="fr"><i>' + top + '</i><i>' + d + '</i></span>'), k: 'r' + c + '√' + n + '/' + d, x: c * Math.sqrt(n) / d }; };
  // point from numbers or value objects
  const pt = (...cs) => { const v = cs.map(c => typeof c === 'number' ? fr(c, 1) : c); const k = 'p' + v.map(c => c.k).join(','); return { h: '(' + v.map(c => c.h).join(', ') + ')', k, x: hash(k) }; };
  const ptf = (ns, d) => pt(...ns.map(n => fr(n, d)));
  const sub = (a, b) => N(a) + (b < 0 ? ' + ' + (-b) : ' − ' + b); // "a − b" without (−)
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };
  const line = (a, b, c) => eq([[a, 'x'], [b, 'y'], [c, '']]);
  const PY = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17]];
  const sgn = r => (r() < .5 ? -1 : 1);

  DR.add('sl', { subj: 'maths', name: { en: 'Straight Lines' }, sub: { en: 'Intercepts, distances, angle between lines, image of a point, concurrency' } }, [
    { id: 'sl1', type: 'mcq', make(r) {
        for (;;) {
          const a = nz(r, -6, 6), b = nz(r, -6, 6), c = nz(r, -12, 12), ab = Math.abs(a * b);
          const ans = fr(c * c, 2 * ab), w = [fr(c * c, ab), fr(ab, 2), fr(ab, 2 * c * c)];
          if (!diff([ans].concat(w))) continue;
          return { v: { L: line(a, b, c), xi: fr(-c, a), yi: fr(-c, b), xa: fr(Math.abs(c), Math.abs(a)), ya: fr(Math.abs(c), Math.abs(b)) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the area of the triangle formed by the line <b>{L}</b> and the coordinate axes.',
        s: 'x-intercept = −c ⁄ a = {xi}, y-intercept = −c ⁄ b = {yi}. Area = ½ × {xa} × {ya} = {ans}.',
        t: ['You forgot the ½ in the triangle area.', 'The intercepts are −c ⁄ a and −c ⁄ b, not the coefficients a and b.', 'The intercepts are −c ⁄ a and −c ⁄ b; you turned them upside down.'] } } },

    { id: 'sl2', type: 'mcq', make(r) {
        for (;;) {
          const [p, q, d] = r.pick(PY), a = p, b = q * sgn(r), c = r.int(-10, 10), x = r.int(-5, 5), y = r.int(-5, 5);
          const n = a * x + b * y + c, n0 = a * x + b * y;
          const ans = fr(Math.abs(n), d), w = [fr(Math.abs(n), d * d), fr(Math.abs(n0), d), Math.abs(n)];
          if (!n || !diff([ans].concat(w))) continue;
          return { v: { L: line(a, b, c), x: N(x), y: N(y), n: N(n), s: d * d, d }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the distance of the point <b>({x}, {y})</b> from the line <b>{L}</b>.',
        s: 'd = |ax₁ + by₁ + c| ⁄ √(a² + b²) = |{n}| ⁄ √{s} = |{n}| ⁄ {d} = {ans}.',
        t: ['Divide by √(a² + b²), not by a² + b².', 'You left out the constant c when putting the point in.', 'You forgot to divide by √(a² + b²).'] } } },

    { id: 'sl3', type: 'mcq', make(r) {
        for (;;) {
          const [p, q, d] = r.pick(PY.slice(0, 4)), a = p, b = q * sgn(r), k = r.pick([2, 3]), c1 = r.int(-9, 9), c2 = r.int(-15, 15);
          const D = Math.abs(k * c1 - c2);
          const ans = fr(D, k * d), w = [fr(Math.abs(c1 - c2), d), fr(Math.abs(k * c1 + c2), k * d), fr(D, d)];
          if (!D || !diff([ans].concat(w))) continue;
          return { v: { L1: line(a, b, c1), L2: line(k * a, k * b, c2), k, M: line(k * a, k * b, k * c1), df: sub(k * c1, c2), kd: k * d }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the distance between the parallel lines <b>{L1}</b> and <b>{L2}</b>.',
        s: 'Make the x and y coefficients the same: multiply the first line by {k} to get {M}. Then d = |c₁ − c₂| ⁄ √(a² + b²) = |{df}| ⁄ {kd} = {ans}.',
        t: ['First make the x and y coefficients equal in both lines, then subtract the constants.', 'Subtract the constants c₁ − c₂, do not add them.', 'After multiplying by {k}, √(a² + b²) also grows {k} times.'] } } },

    { id: 'sl4', type: 'mcq', make(r) {
        for (;;) {
          const a1 = r.int(1, 4), b1 = nz(r, -3, 3), a2 = r.int(1, 4), b2 = nz(r, -3, 3), c1 = r.int(-9, 9), c2 = r.int(-9, 9);
          const nu = Math.abs(a2 * b1 - a1 * b2), de = Math.abs(a1 * a2 + b1 * b2), d0 = Math.abs(b1 * b2 - a1 * a2), n1 = Math.abs(a2 * b1 + a1 * b2);
          if (!nu || !de || !d0 || !n1) continue;
          const ans = fr(nu, de), w = [fr(nu, d0), fr(n1, de), fr(de, nu)];
          if (!diff([ans].concat(w))) continue;
          return { v: { L1: line(a1, b1, c1), L2: line(a2, b2, c2), m1: fr(-a1, b1), m2: fr(-a2, b2) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'θ is the acute angle between the lines <b>{L1}</b> and <b>{L2}</b>. Find tan θ.',
        s: 'Slopes: m₁ = −a ⁄ b = {m1}, m₂ = {m2}. tan θ = |(m₁ − m₂) ⁄ (1 + m₁m₂)| = {ans}.',
        t: ['The bottom is 1 + m₁m₂, not 1 − m₁m₂.', 'Subtract the slopes on top: m₁ − m₂.', 'Upside down: that is cot θ.'] } } },

    { id: 'sl5', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 3), b = nz(r, -3, 3), x = r.int(-5, 5), y = r.int(-5, 5), t = nz(r, -2, 2), s = a * a + b * b, c = t * s - a * x - b * y;
          if (Math.abs(c) > 15 || a === b) continue;
          const ans = pt(x - 2 * t * a, y - 2 * t * b), w = [pt(x - t * a, y - t * b), pt(x + 2 * t * a, y + 2 * t * b), pt(x - 2 * t * b, y - 2 * t * a)];
          if (!diff([ans].concat(w))) continue;
          return { v: { L: line(a, b, c), x: N(x), y: N(y), n: N(t * s), s, t: N(t) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the image of the point <b>({x}, {y})</b> in the line <b>{L}</b>.',
        s: 'k = (ax₁ + by₁ + c) ⁄ (a² + b²) = {n} ⁄ {s} = {t}. Image = (x₁ − 2ak, y₁ − 2bk) = {ans}.',
        t: ['That is the foot of the perpendicular. The image is twice as far: use 2k.', 'Sign slip: the image is (x₁ − 2ak, y₁ − 2bk).', 'The perpendicular to ax + by + c = 0 has direction (a, b), not (b, a).'] } } },

    { id: 'sl6', type: 'num', make(r) {
        for (;;) {
          const p = nz(r, -4, 4), q = nz(r, -4, 4), a1 = r.int(1, 4), b1 = nz(r, -4, 4), a2 = r.int(1, 4), b2 = nz(r, -4, 4), k = nz(r, -5, 5), b3 = nz(r, -4, 4);
          if (a1 * b2 === a2 * b1 || Math.abs(p) === Math.abs(q)) continue;
          const c1 = -(a1 * p + b1 * q), c2 = -(a2 * p + b2 * q), c3 = -(k * p + b3 * q);
          const w = [fr(b3 * q + c3, p), fr(-(b3 * p + c3), q), fr(-b3 * q, p)];
          if (!c3 || !diff([k].concat(w))) continue;
          return { v: { L1: line(a1, b1, c1), L2: line(a2, b2, c2), L3: eq([[1, 'kx'], [b3, 'y'], [c3, '']]), p: N(p), q: N(q), e: eq([[p, 'k'], [b3 * q + c3, '']]) }, ans: k, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The lines <b>{L1}</b>, <b>{L2}</b> and <b>{L3}</b> are concurrent. Find k.',
        s: 'Solve the first two lines: they meet at ({p}, {q}). This point lies on the third line: {e}, so k = {ans}.',
        t: ['Sign slip when moving the constant across.', 'You put x and y the wrong way round: the point is ({p}, {q}).', 'You left out the constant term of the third line.'] } } }
  ]);
})();

// Exam Drill chapter: Pair of Straight Lines (AP Inter 1B / JEE Main). Original problems.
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
  const pair = (a, B, b) => eq([[a, 'x²'], [B, 'xy'], [b, 'y²']]);
  const kx = (c, d) => { const t = ex([[c, 'k'], [d, '']]); return d ? '(' + t + ')' : (c === 1 ? 'k' : c === -1 ? '−k' : c + 'k'); };

  DR.add('psl', { subj: 'maths', name: { en: 'Pair of Straight Lines' }, sub: { en: 'Angle between the lines, perpendicular and coincident lines, slopes, point of intersection, bisectors' } }, [
    { id: 'psl1', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 6), b = nz(r, -6, 6), h = nz(r, -4, 4), D = h * h - a * b;
          if (D <= 0 || a + b === 0 || a === b) continue;
          const s = Math.abs(a + b), ans = sd(2, D, s), w = [sd(1, D, s), sd(2, D, Math.abs(a - b)), sd(2, 4 * h * h - a * b, s)];
          if (!diff([ans].concat(w))) continue;
          return { v: { E: pair(a, 2 * h, b), a: N(a), b: N(b), h: N(h), D, s }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'θ is the acute angle between the lines given by <b>{E}</b>. Find tan θ.',
        s: 'For ax² + 2hxy + by² = 0: tan θ = 2√(h² − ab) ⁄ |a + b|. Here a = {a}, h = {h}, b = {b}: tan θ = 2√{D} ⁄ {s} = {ans}.',
        t: ['You dropped the 2 in front of √(h² − ab).', 'The bottom is |a + b|, not |a − b|.', 'The xy coefficient is 2h, so h is half of it.'] } } },

    { id: 'psl2', type: 'mcq', make(r) {
        for (;;) {
          const q = r.pick([2, 3, 4]), k = nz(r, -5, 5), p = r.int(-6, 6), s = -(1 + q) * k - p, B = nz(r, -7, 7);
          if (Math.abs(s) > 20 || q === 1) continue;
          const ans = k, w = [fr(s - p, 1 - q), -k, fr(-(p + s), 2)];
          if (!diff([ans].concat(w))) continue;
          return { v: { ea: kx(1, p), eb: kx(q, s), B: ex([[B, 'xy']]).replace(/^−/, ' − ').replace(/^(\d|x)/, ' + $1'), sm: ex([[1 + q, 'k'], [p + s, '']]) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'For what k does <b>{ea}x²{B} + {eb}y² = 0</b> represent a pair of perpendicular lines?',
        s: 'Perpendicular lines: coefficient of x² + coefficient of y² = 0. So {ea} + {eb} = 0, i.e. {sm} = 0, giving k = {ans}.',
        t: ['Perpendicular needs a + b = 0, not a = b.', 'Sign slip while solving for k.', 'You did not add up the k terms correctly: both coefficients contain k.'] } } },

    { id: 'psl3', type: 'mcq', make(r) {
        for (;;) {
          const h = nz(r, -6, 6), b = nz(r, -6, 6);
          const ans = fr(h * h, b), w = [fr(4 * h * h, b), -b, fr(-h * h, b)];
          if (!diff([ans].concat(w))) continue;
          return { v: { E: eq([[1, 'kx²'], [2 * h, 'xy'], [b, 'y²']]), B: N(2 * h), h: N(h), h2: h * h, b: b < 0 ? '(' + N(b) + ')' : b }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find k if <b>{E}</b> represents a pair of coincident lines.',
        s: 'Coincident lines need h² = ab. Here 2h = {B}, so h = {h} and h² = {h2}. So {h2} = k × {b}, k = {ans}.',
        t: ['The xy coefficient is 2h: halve it before squaring.', 'a + b = 0 is the condition for perpendicular lines.', 'Sign slip: h² = ab, so k = h² ⁄ b.'] } } },

    { id: 'psl4', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 6), b = nz(r, -6, 6), h = nz(r, -5, 5), sum = r() < .5;
          if (h * h <= a * b) continue;
          const sm = fr(-2 * h, b), pr = fr(a, b);
          const ans = sum ? sm : pr, w = sum ? [fr(-2 * h, a), fr(2 * h, b), pr] : [fr(b, a), fr(-a, b), sm];
          if (!diff([ans].concat(w))) continue;
          return { v: { E: pair(a, 2 * h, b), what: sum ? 'm₁ + m₂' : 'm₁m₂', sm, pr }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'm₁ and m₂ are the slopes of the lines <b>{E}</b>. Find <b>{what}</b>.',
        s: 'Divide by x² and put m = y ⁄ x: bm² + 2hm + a = 0. So m₁ + m₂ = −2h ⁄ b = {sm} and m₁m₂ = a ⁄ b = {pr}. Answer: {ans}.',
        t: ['The quadratic in m = y ⁄ x is bm² + 2hm + a = 0, so divide by b, not a.', 'Sign slip: m₁ + m₂ = −2h ⁄ b and m₁m₂ = +a ⁄ b.', 'Sum and product mixed up: m₁ + m₂ = −2h ⁄ b, m₁m₂ = a ⁄ b.'] } } },

    { id: 'psl5', type: 'mcq', make(r) {
        for (;;) {
          const p = nz(r, -3, 3), q = nz(r, -3, 3), l1 = r.int(-2, 2), m1 = r.int(-2, 2), l2 = r.int(-2, 2), m2 = r.int(-2, 2);
          if ((!l1 && !m1) || (!l2 && !m2) || l1 * m2 === l2 * m1 || Math.abs(p) === Math.abs(q)) continue;
          const n1 = -(l1 * p + m1 * q), n2 = -(l2 * p + m2 * q);
          const cs = norm([l1 * l2, l1 * m2 + l2 * m1, m1 * m2, l1 * n2 + l2 * n1, m1 * n2 + m2 * n1, n1 * n2]);
          if (Math.abs(cs[5]) > 20 || !cs[0] || !cs[2]) continue;
          const ans = pt(p, q), w = [pt(-p, -q), pt(q, p), pt(p, -q)];
          if (!diff([ans].concat(w))) continue;
          return { v: { E: eq([[cs[0], 'x²'], [cs[1], 'xy'], [cs[2], 'y²'], [cs[3], 'x'], [cs[4], 'y'], [cs[5], '']]),
            e1: eq([[2 * cs[0], 'x'], [cs[1], 'y'], [cs[3], '']]), e2: eq([[cs[1], 'x'], [2 * cs[2], 'y'], [cs[4], '']]) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: '<b>{E}</b> represents a pair of lines. Find their point of intersection.',
        s: 'The point satisfies ax + hy + g = 0 and hx + by + f = 0 (the partial derivatives of S are zero): {e1} and {e2}. Solving them gives {ans}.',
        t: ['Sign slip: solve the two equations again carefully.', 'You wrote x and y the wrong way round.', 'Sign slip in the y-coordinate: check hx + by + f = 0.'] } } },

    { id: 'psl6', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 6), b = r.int(-6, 6), h = nz(r, -4, 4), d = a - b;
          if (!d) continue;
          const B = cs => S(eq([[cs[0], 'x²'], [cs[1], 'xy'], [cs[2], 'y²']]));
          const ans = B(norm([h, -d, -h])), w = [B(norm([d, -h, -d])), B(norm([h, d, -h])), B(norm([2 * h, -d, -2 * h]))];
          if (!diff([ans].concat(w))) continue;
          return { v: { E: pair(a, 2 * h, b), h: N(h), d: N(d) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the equation of the pair of angle bisectors of the lines <b>{E}</b>.',
        s: 'Bisectors of ax² + 2hxy + by² = 0: h(x² − y²) = (a − b)xy. Here h = {h}, a − b = {d}. Simplifying: {ans}.',
        t: ['h and a − b swapped: it is h(x² − y²) = (a − b)xy.', 'Sign slip: (a − b)xy, not (b − a)xy.', 'h is half the xy coefficient.'] } } }
  ]);
})();

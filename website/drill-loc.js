// Exam Drill chapter: Locus and Transformation of Axes (AP Inter 1B / JEE Main). Original problems.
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
  const sq = (v, a) => a ? '(' + v + (a < 0 ? ' + ' + (-a) : ' − ' + a) + ')²' : v + '²';
  const sh = (v, a) => v + (a < 0 ? ' − ' + (-a) : ' + ' + a); // X + h
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };

  DR.add('loc', { subj: 'maths', name: { en: 'Locus and Transformation of Axes' }, sub: { en: 'Locus, shifting the origin, rotating the axes' } }, [
    { id: 'loc1', type: 'mcq', make(r) {
        for (;;) {
          const x1 = r.int(-5, 5), y1 = r.int(-5, 5), x2 = r.int(-5, 5), y2 = r.int(-5, 5), dx = x2 - x1, dy = y2 - y1;
          if (!dx || !dy) continue;
          const c = x1 * x1 + y1 * y1 - x2 * x2 - y2 * y2;
          const L = cs => S(eq([[cs[0], 'x'], [cs[1], 'y'], [cs[2], '']]));
          const a = L(norm([2 * dx, 2 * dy, c])), w0 = L(norm([dx, dy, c])), w1 = L(norm([2 * dx, 2 * dy, -c])), w2 = L(norm([-2 * dy, 2 * dx, dy * (x1 + x2) - dx * (y1 + y2)]));
          if (!c || !diff([a, w0, w1, w2])) continue;
          return { v: { x1: N(x1), y1: N(y1), x2: N(x2), y2: N(y2), e1: sq('x', x1) + ' + ' + sq('y', y1), e2: sq('x', x2) + ' + ' + sq('y', y2) }, ans: a, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'Find the locus of a point P that is equidistant from A({x1}, {y1}) and B({x2}, {y2}).',
        s: 'PA² = PB²: {e1} = {e2}. The x² and y² terms cancel. Collect the rest: {ans}.',
        t: ['Expanding (x − a)² gives −2ax: you dropped the 2 from the x and y terms.', 'Sign slip in the constant: move the numbers to one side carefully.', 'That line runs along AB. The locus is the perpendicular bisector of AB.'] } } },

    { id: 'loc2', type: 'mcq', make(r) {
        for (;;) {
          const [k1, k2] = r.pick([[2, 1], [1, 2], [3, 1], [1, 3]]);
          const x1 = r.int(-3, 3), y1 = r.int(-3, 3), x2 = r.int(-3, 3), y2 = r.int(-3, 3);
          if (x1 === x2 && y1 === y2) continue;
          const f = (p, q, s) => S(eq((cs => [[cs[0], 'x²'], [cs[1], 'y²'], [cs[2], 'x'], [cs[3], 'y'], [cs[4], '']])(norm([q - p, q - p, -2 * s * (q * x1 - p * x2), -2 * s * (q * y1 - p * y2), q * (x1 * x1 + y1 * y1) - p * (x2 * x2 + y2 * y2)]))));
          const a = f(k1 * k1, k2 * k2, 1), w0 = f(k1, k2, 1), w1 = f(k2 * k2, k1 * k1, 1), w2 = f(k1 * k1, k2 * k2, -1);
          if (!diff([a, w0, w1, w2])) continue;
          return { v: { k1, k2, x1: N(x1), y1: N(y1), x2: N(x2), y2: N(y2), p: k1 * k1, q: k2 * k2 }, ans: a, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'A(<b>{x1}, {y1}</b>) and B(<b>{x2}, {y2}</b>) are fixed. P moves so that PA : PB = <b>{k1} : {k2}</b>. The locus of P is',
        s: 'PA ⁄ PB = {k1} ⁄ {k2}, so {q}·PA² = {p}·PB². Write PA² = (x − x₁)² + (y − y₁)², PB² likewise, expand and collect: {ans}.',
        t: ['Square the ratio too: PA² : PB² = {p} : {q}.', 'The ratio is the wrong way round: PA goes with {k1}, PB with {k2}.', 'Sign slip: (x − a)² = x² − 2ax + a², the middle term is negative.'] } } },

    { id: 'loc3', type: 'mcq', make(r) {
        for (;;) {
          const p = nz(r, -5, 5), q = nz(r, -5, 5), yax = r() < .5, c = p * p + q * q;
          const sqv = yax ? 'y²' : 'x²', oth = yax ? 'x²' : 'y²';
          const E = (s2, sg, k) => S(eq([[1, s2], [-2 * p * sg, 'x'], [-2 * q * sg, 'y'], [k, '']]));
          const a = E(sqv, 1, c), w0 = E(oth, 1, c), w1 = E(sqv, -1, c), w2 = E(sqv, 1, 0);
          if (!diff([a, w0, w1, w2])) continue;
          return { v: { p: N(p), q: N(q), ax: yax ? 'y' : 'x', d: yax ? 'x' : 'y', e: sq('x', p) + ' + ' + sq('y', q) }, ans: a, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'Find the locus of a point equidistant from the point <b>({p}, {q})</b> and the <b>{ax}-axis</b>.',
        s: 'The distance of (x, y) from the {ax}-axis is |{d}|. So {e} = {d}². Expand and cancel {d}²: {ans}.',
        t: ['Distance from the y-axis is |x|, and from the x-axis it is |y|. You mixed them up.', 'Sign slip: (x − a)² = x² − 2ax + a².', 'You dropped the constant a² + b² from the expansion.'] } } },

    { id: 'loc4', type: 'mcq', make(r) {
        for (;;) {
          const h = nz(r, -5, 5), k = nz(r, -5, 5), x = r.int(-6, 6), y = r.int(-6, 6);
          const a = pt(x - h, y - k), w0 = pt(x + h, y + k), w1 = pt(h - x, k - y), w2 = pt(x - k, y - h);
          if (h === k || !diff([a, w0, w1, w2])) continue;
          return { v: { h: N(h), k: N(k), x: N(x), y: N(y), X: sub(x, h), Y: sub(y, k) }, ans: a, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The origin is shifted to <b>({h}, {k})</b> without turning the axes. Find the new coordinates of P(<b>{x}, {y}</b>).',
        s: 'New coordinates: X = x − h, Y = y − k. X = {X}, Y = {Y}, so P is {ans}.',
        t: ['Subtract the new origin, do not add it: X = x − h.', 'It is x − h, not h − x.', 'h goes with x and k goes with y. You swapped them.'] } } },

    { id: 'loc5', type: 'mcq', make(r) {
        for (;;) {
          const D = 2 * r.int(-3, 3), E = 2 * r.int(-3, 3), F = r.int(-9, 9), h = nz(r, -3, 3), k = nz(r, -3, 3);
          const C = (d, e, c) => S(eq([[1, 'X²'], [1, 'Y²'], [d, 'X'], [e, 'Y'], [c, '']]));
          const a = C(2 * h + D, 2 * k + E, h * h + k * k + D * h + E * k + F), w0 = C(D - 2 * h, E - 2 * k, h * h + k * k - D * h - E * k + F),
            w1 = C(D, E, h * h + k * k + D * h + E * k + F), w2 = C(2 * h + D, 2 * k + E, D * h + E * k + F);
          if (!diff([a, w0, w1, w2])) continue;
          return { v: { c: eq([[1, 'x²'], [1, 'y²'], [D, 'x'], [E, 'y'], [F, '']]), h: N(h), k: N(k), X: sh('X', h), Y: sh('Y', k) }, ans: a, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The origin is shifted to <b>({h}, {k})</b>. What does <b>{c}</b> become?',
        s: 'Put x = {X}, y = {Y} in the equation, expand the squares and collect terms: {ans}.',
        t: ['For a shift to (h, k), x = X + h, not X − h.', '(X + h)² = X² + 2hX + h²: you left out the 2hX term.', 'You left out h² + k², which comes from expanding the squares.'] } } },

    { id: 'loc6', type: 'mcq', make(r) {
        for (;;) {
          const x = nz(r, -6, 6), y = nz(r, -6, 6), t = r.pick([45, 90]);
          if (Math.abs(x) === Math.abs(y)) continue;
          const P = (a, b) => pt(sd(a[0], 2, 2), sd(b[0], 2, 2)); // [s] means s ⁄ √2
          let a, w0, w1, w2, X, Y;
          if (t === 90) { a = pt(y, -x); w0 = pt(-y, x); w1 = pt(-x, y); w2 = pt(y, x); X = N(y); Y = N(-x); }
          else { a = P([x + y], [y - x]); w0 = P([x - y], [x + y]); w1 = P([y - x], [x + y]); w2 = P([x + y], [x - y]); X = sd(x + y, 2, 2).h; Y = sd(y - x, 2, 2).h; }
          if (!diff([a, w0, w1, w2])) continue;
          return { v: { x: N(x), y: N(y), t, X, Y }, ans: a, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The axes are rotated through <b>{t}°</b> about the origin. Find the new coordinates of P(<b>{x}, {y}</b>).',
        s: 'X = x cos θ + y sin θ, Y = −x sin θ + y cos θ. With θ = {t}°: X = {X}, Y = {Y}. So P is {ans}.',
        t: ['That turns the point, not the axes. For the axes use X = x cos θ + y sin θ.', 'You swapped X and Y.', 'Sign slip in Y: Y = −x sin θ + y cos θ.'] } } }
  ]);
})();

// Exam Drill chapter: The Plane (AP Inter 1B / JEE Main). Original problems.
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
  const QD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15]];
  const dr = r => { const q = r.pick(QD), v = r.shuffle(q.slice(0, 3)).map(x => (r() < .5 ? -x : x)); if (v[0] < 0) v[0] = -v[0]; return [v, q[3]]; };
  const pl = (c, d) => eq([[c[0], 'x'], [c[1], 'y'], [c[2], 'z'], [d, '']]);       // ax + by + cz + d = 0
  const pr = (c, k) => eq([[c[0], 'x'], [c[1], 'y'], [c[2], 'z']], k);             // ax + by + cz = k
  const PR = cs => S(pr(cs, cs[3]));
  const par = n => (n < 0 ? '(' + N(n) + ')' : String(n));
  const lcm = (a, b) => a / gcd(a, b) * b;
  const tx = a => a.map(N).join(', ');
  const crs = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];

  DR.add('pln', { subj: 'maths', name: { en: 'The Plane' }, sub: { en: 'Equation of a plane, intercept and normal form, distance from a point, angle between planes' } }, [
    { id: 'pln1', type: 'mcq', make(r) {
        for (;;) {
          const p = nz(r, -6, 6), q = nz(r, -6, 6), s = nz(r, -6, 6);
          if (p > 0 && q > 0 && s > 0) continue;
          const L = lcm(lcm(Math.abs(p), Math.abs(q)), Math.abs(s)), A = Math.abs;
          const ans = PR(norm([L / p, L / q, L / s, L], false)), w = [PR(norm([p, q, s, 1], false)), PR(norm([L / p, L / q, L / s, 0], false)), PR(norm([L / A(p), L / A(q), L / A(s), L], false))];
          if (!diff([ans].concat(w))) continue;
          return { v: { p: N(p), q: N(q), s: N(s), pp: par(p), qq: par(q), ss: par(s), L }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A plane cuts intercepts <b>{p}</b>, <b>{q}</b> and <b>{s}</b> on the x, y and z axes. Find its equation.',
        s: 'Intercept form: x ⁄ a + y ⁄ b + z ⁄ c = 1, so x ⁄ {pp} + y ⁄ {qq} + z ⁄ {ss} = 1. Multiply by {L} and simplify: {ans}.',
        t: ['The intercepts go in the denominators: x ⁄ a + y ⁄ b + z ⁄ c = 1.', 'The right side is 1, not 0. A plane with 0 there passes through the origin.', 'Keep the minus sign of a negative intercept.'] } } },

    { id: 'pln2', type: 'mcq', make(r) {
        for (;;) {
          const P = () => [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], A = P(), B = P(), C = P();
          const u = B.map((x, k) => x - A[k]), v = C.map((x, k) => x - A[k]), n0 = crs(u, v);
          if (!n0[0] || !n0[1] || !n0[2]) continue;
          const n = norm(n0), d = dot(n, A), m = [n[0], -n[1], n[2]];
          if (!d || Math.abs(d) > 30 || n.some(x => Math.abs(x) > 12)) continue;
          const ans = PR(norm(n.concat(d))), w = [PR(norm(n.concat(-d))), PR(norm(m.concat(dot(m, A)))), PR(norm(n.concat(0)))];
          if (!diff([ans].concat(w))) continue;
          return { v: { A: tx(A), B: tx(B), C: tx(C), u: tx(u), v: tx(v), n: tx(n), d: N(d) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the equation of the plane through A(<b>{A}</b>), B(<b>{B}</b>) and C(<b>{C}</b>).',
        s: 'AB = ({u}), AC = ({v}). Normal n = AB × AC, which simplifies to ({n}). n · A = {d}, so the plane is {ans}.',
        t: ['Sign slip in the constant: the plane is n · r = n · A.', 'In the cross product the j component has a minus sign.', 'You left out the constant, so your plane passes through the origin.'] } } },

    { id: 'pln3', type: 'mcq', make(r) {
        for (;;) {
          const [c, m] = dr(r), d = r.int(-12, 12), P = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], n = dot(c, P) + d;
          const ans = fr(Math.abs(n), m), w = [fr(Math.abs(n), m * m), fr(Math.abs(n - d), m), Math.abs(n)];
          if (!n || !diff([ans].concat(w))) continue;
          return { v: { E: pl(c, d), P: tx(P), n: N(n), m2: m * m, m }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the distance of the point <b>({P})</b> from the plane <b>{E}</b>.',
        s: 'd = |ax₁ + by₁ + cz₁ + d| ⁄ √(a² + b² + c²) = |{n}| ⁄ √{m2} = |{n}| ⁄ {m} = {ans}.',
        t: ['Divide by √(a² + b² + c²), not by a² + b² + c².', 'You left out the constant term when putting the point in.', 'You forgot to divide by √(a² + b² + c²).'] } } },

    { id: 'pln4', type: 'num', make(r) {
        for (;;) {
          const a1 = nz(r, -4, 4), b1 = nz(r, -3, 3), c1 = nz(r, -4, 4), a2 = nz(r, -4, 4), c2 = nz(r, -4, 4), d1 = nz(r, -6, 6), d2 = nz(r, -6, 6), S1 = a1 * a2 + c1 * c2;
          if (!S1 || S1 % b1) continue;
          const k = -S1 / b1, w = [-k, fr(b1 * a2, a1), fr(-(S1 + d1 * d2), b1)];
          if (!diff([k].concat(w))) continue;
          return { v: { P1: pl([a1, b1, c1], d1), P2: eq([[a2, 'x'], [1, 'ky'], [c2, 'z'], [d2, '']]), e: eq([[b1, 'k'], [S1, '']]), t: '(' + N(a1) + ')(' + N(a2) + ') + (' + N(b1) + ')k + (' + N(c1) + ')(' + N(c2) + ')' }, ans: k, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The planes <b>{P1}</b> and <b>{P2}</b> are perpendicular. Find k.',
        s: 'Perpendicular planes: a₁a₂ + b₁b₂ + c₁c₂ = 0. {t} = 0, i.e. {e}, so k = {ans}.',
        t: ['Sign slip when solving for k.', 'That makes the normals parallel. Perpendicular planes need a₁a₂ + b₁b₂ + c₁c₂ = 0.', 'The constant terms do not enter: use only the normal (a, b, c).'] } } },

    { id: 'pln5', type: 'mcq', make(r) {
        for (;;) {
          const [u, p] = dr(r), [v, q] = dr(r), d1 = r.int(-9, 9), d2 = r.int(-9, 9), dt = dot(u, v), D = Math.abs(dt);
          if (!dt || !d1 || !d2) continue;
          const ans = fr(D, p * q), w = [D, fr(Math.abs(dt + d1 * d2), p * q), fr(-D, p * q)];
          if (!diff([ans].concat(w))) continue;
          return { v: { P1: pl(u, d1), P2: pl(v, d2), dt: N(dt), p, q }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'θ is the acute angle between the planes <b>{P1}</b> and <b>{P2}</b>. Find cos θ.',
        s: 'The angle between planes is the angle between their normals. cos θ = |a₁a₂ + b₁b₂ + c₁c₂| ⁄ (|n₁| |n₂|) = |{dt}| ⁄ ({p} × {q}) = {ans}.',
        t: ['You forgot to divide by the lengths of the normals.', 'The constant terms are not part of the normal; leave them out.', 'For the acute angle take the absolute value, so cos θ is positive.'] } } },

    { id: 'pln6', type: 'mcq', make(r) {
        for (;;) {
          const [c, m] = dr(r), d = nz(r, -12, 12), sg = d < 0 ? -1 : 1, S1 = Math.abs(c[0]) + Math.abs(c[1]) + Math.abs(c[2]);
          const ans = ptf(c.map(x => sg * x), m), w = [ptf(c.map(x => -sg * x), m), ptf(c.map(x => sg * x), m * m), ptf(c.map(x => sg * x), S1)];
          if (!diff([ans].concat(w))) continue;
          return { v: { E: pr(c, d), m, p: fr(Math.abs(d), m) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The plane <b>{E}</b> is written in normal form lx + my + nz = p with p > 0. Find (l, m, n).',
        s: '√(a² + b² + c²) = {m}. Divide by {m}, and change all signs if the right side is negative, so that p = {p} > 0. Then (l, m, n) = {ans}.',
        t: ['In normal form p must be positive: change all signs only when the right side is negative.', 'Divide by √(a² + b² + c²), not by a² + b² + c².', 'Divide by √(a² + b² + c²), not by the sum of the coefficients.'] } } }
  ]);
})();

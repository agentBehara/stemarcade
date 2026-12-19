// Exam Drill chapter: System of Circles (AP Inter 2B / JEE Main). Original problems, fresh numbers each time.
(function () {
  const N = DR.n, fr = DR.fr;
  const ex = ts => { let s = ''; ts.forEach(([c, t]) => { if (!c) return; const a = Math.abs(c), b = (a === 1 && t) ? t : a + t; s += s ? (c < 0 ? ' − ' : ' + ') + b : (c < 0 ? '−' : '') + b; }); return s || '0'; };
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const pt = (x, y) => '(' + N(x) + ', ' + N(y) + ')';
  const gen = (D, E, c) => ex([[1, 'x²'], [1, 'y²'], [D, 'x'], [E, 'y'], [c, '']]) + ' = 0';
  const circ = (h, k, c) => gen(-2 * h, -2 * k, c);
  const ln = (A, B, C) => { const g = DR.gcd(DR.gcd(A, B), C); A /= g; B /= g; C /= g; if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; C = -C; } return ex([[A, 'x'], [B, 'y'], [C, '']]) + ' = 0'; };
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };
  const ev = (r, lo, hi) => 2 * r.int(lo, hi);
  const sg = r => r.pick([1, -1]);
  const distinct = vals => new Set(vals.map(v => v.k)).size === vals.length;
  const VEC = { 5: [[3, 4], [4, 3], [5, 0], [0, 5]], 10: [[6, 8], [8, 6], [10, 0], [0, 10]], 13: [[5, 12], [12, 5], [13, 0], [0, 13]] };
  // number of common tangents for radii a, b and centre distance d
  const nct = (a, b, d) => { const e = 1e-9, s = a + b, f = Math.abs(a - b); return d > s + e ? 4 : Math.abs(d - s) < e ? 3 : d > f + e ? 2 : Math.abs(d - f) < e ? 1 : 0; };

  DR.add('soc', { subj: 'maths', name: { en: 'System of Circles' }, sub: { en: 'Angle between circles, orthogonal circles, radical axis, common chord, common tangents' } }, [
    { id: 'soc1', type: 'mcq', make(r) {
        for (;;) {
          const r1 = r.int(2, 9), r2 = r.int(2, 9), d = r.int(2, 15);
          if (!(Math.abs(r1 - r2) < d && d < r1 + r2)) continue;
          const n = r1 * r1 + r2 * r2 - d * d;
          if (!n) continue;
          const ans = fr(Math.abs(n), 2 * r1 * r2), wr = [[fr(Math.abs(n), r1 * r2), 0], [fr(Math.abs(r1 * r1 + r2 * r2 - d), 2 * r1 * r2), 1], [fr(Math.abs(r1 * r1 - r2 * r2 + d * d), 2 * r1 * d), 2], [fr(Math.abs(r2 * r2 - r1 * r1 + d * d), 2 * r2 * d), 2]];
          if (new Set([ans].concat(wr.map(w => w[0])).map(v => v.k)).size < 4) continue;
          return { v: { r1, r2, d, d2: d * d, n: N(n), den: 2 * r1 * r2 }, ans, wr };
        }
      },
      T: { en: { q: 'Two circles of radii <b>{r1}</b> and <b>{r2}</b> have their centres <b>{d}</b> units apart. The cosine of the acute angle between the circles is',
        s: 'At a common point P, the radii {r1}, {r2} and C₁C₂ = {d} form a triangle. cos θ = |r₁² + r₂² − d²| ⁄ (2r₁r₂) = |{n}| ⁄ {den} = {ans}.',
        t: ['The denominator is 2r₁r₂; you dropped the 2.', 'Use d² = {d2}, not d.', 'That is the angle at a centre. The angle between the circles is at the common point P.'] } } },

    { id: 'soc2', type: 'num', make(r) {
        for (;;) {
          const D1 = ev(r, -4, 4), E1 = ev(r, -4, 4), c1 = nz(r, -9, 9), D2 = ev(r, -4, 4), E2 = ev(r, -4, 4);
          if (!D1 || !E1 || !D2 || !E2) continue;
          const lhs = (D1 * D2 + E1 * E2) / 2, k = lhs - c1;
          if (c1 >= (D1 * D1 + E1 * E1) / 4 || k >= (D2 * D2 + E2 * E2) / 4) continue;
          return { v: { s1: gen(D1, E1, c1), s2: ex([[1, 'x²'], [1, 'y²'], [D2, 'x'], [E2, 'y']]) + ' + k = 0', g1: N(D1 / 2), f1: N(E1 / 2), g2: N(D2 / 2), f2: N(E2 / 2), c1: N(c1), lhs: N(lhs) }, ans: k,
            wr: [[lhs / 2 - c1, 0], [2 * lhs - c1, 1], [lhs + c1, 2]] };
        }
      },
      T: { en: { q: 'The circles <b>{s1}</b> and <b>{s2}</b> cut each other orthogonally. Find <b>k</b>.',
        s: 'Orthogonal: 2g₁g₂ + 2f₁f₂ = c₁ + c₂. Here g₁ = {g1}, f₁ = {f1}, c₁ = {c1}, g₂ = {g2}, f₂ = {f2}. 2({g1})({g2}) + 2({f1})({f2}) = {lhs} = {c1} + k, so k = {ans}.',
        t: ['The condition is 2g₁g₂ + 2f₁f₂ = c₁ + c₂; you dropped the 2.', 'g is half the coefficient of x (and f half that of y).', 'Move c₁ to the other side with a change of sign: k = 2g₁g₂ + 2f₁f₂ − c₁.'] } } },

    { id: 'soc3', type: 'mcq', make(r) {
        for (;;) {
          const D1 = ev(r, -4, 4), E1 = ev(r, -4, 4), c1 = r.int(-12, 12), D2 = ev(r, -4, 4), E2 = ev(r, -4, 4), c2 = r.int(-12, 12);
          const a = D1 - D2, b = E1 - E2;
          if ((!a && !b) || c1 === c2 || !c1 || !c2 || c1 >= (D1 * D1 + E1 * E1) / 4 || c2 >= (D2 * D2 + E2 * E2) / 4) continue;
          const ans = V(ln(a, b, c1 - c2)), w = [V(ln(a, b, c1 + c2)), V(ln(b, -a, (b * D1 - a * E1) / 2)), V(ln(a, b, 0))];
          if (!distinct([ans].concat(w))) continue;
          return { v: { s1: gen(D1, E1, c1), s2: gen(D2, E2, c2), raw: ex([[a, 'x'], [b, 'y'], [c1 - c2, '']]) + ' = 0' }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The radical axis of the circles <b>{s1}</b> and <b>{s2}</b> is',
        s: 'Radical axis: S₁ − S₂ = 0. The x² and y² terms cancel: {raw}, i.e. {ans}.',
        t: ['Subtract the constants too: c₁ − c₂, not c₁ + c₂.', 'That is the line of centres. The radical axis is perpendicular to it.', 'You dropped the constant term c₁ − c₂.'] } } },

    { id: 'soc4', type: 'num', make(r) {
        const a = r.int(2, 6), p1 = r.int(1, 5), p2 = r.int(1, 5), d = p1 + p2, h = r.int(-3, 3), k = r.int(-3, 3), vert = r() < 0.5;
        const [h2, k2] = vert ? [h, k + d] : [h + d, k];
        const R1 = p1 * p1 + a * a, R2 = p2 * p2 + a * a, c1 = h * h + k * k - R1, c2 = h2 * h2 + k2 * k2 - R2;
        return { v: { s1: circ(h, k, c1), s2: circ(h2, k2, c2), rax: ln(-2 * h + 2 * h2, -2 * k + 2 * k2, c1 - c2), C1: pt(h, k), p1, p1s: p1 * p1, R1 }, ans: 2 * a,
          wr: [[a, 0], [d, 1], [2 * a * a, 2]] };
      },
      T: { en: { q: 'The length of the common chord of the circles <b>{s1}</b> and <b>{s2}</b> is',
        s: 'The common chord lies on S₁ − S₂ = 0: {rax}. Distance of C₁{C1} from it: p = {p1}. r₁² = {R1}. Half chord = √({R1} − {p1s}), so chord = {ans}.',
        t: ['√(r₁² − p²) is half the chord; double it.', 'That is the distance between the centres, not the chord.', 'You forgot the square root: half chord = √(r₁² − p²).'] } } },

    { id: 'soc5', type: 'num', make(r) {
        for (;;) {
          const d = r.pick([5, 10, 13]), [ax, ay] = r.pick(VEC[d]), h = r.int(-3, 3), k = r.int(-3, 3), h2 = h + sg(r) * ax, k2 = k + sg(r) * ay;
          const want = r.int(0, 4), r1 = r.int(1, d + 5), r2 = r.int(1, d + 5);
          const ans = nct(r1, r2, d);
          if (ans !== want) continue;
          const c1 = h * h + k * k - r1 * r1, c2 = h2 * h2 + k2 * k2 - r2 * r2;
          const w1 = 2 * (h * h + k * k) - r1 * r1, w2 = 2 * (h2 * h2 + k2 * k2) - r2 * r2;
          const wr1 = w1 > 0 && w2 > 0 ? nct(Math.sqrt(w1), Math.sqrt(w2), d) : NaN;
          const cmp = ['d < |r₁ − r₂|', 'd = |r₁ − r₂|', '|r₁ − r₂| < d < r₁ + r₂', 'd = r₁ + r₂', 'd > r₁ + r₂'][ans];
          return { v: { s1: circ(h, k, c1), s2: circ(h2, k2, c2), C1: pt(h, k), C2: pt(h2, k2), r1, r2, d, s: r1 + r2, df: Math.abs(r1 - r2), cmp }, ans,
            wr: [[4 - ans, 0], [wr1, 1], [2, 2]] };
        }
      },
      T: { en: { q: 'How many common tangents do the circles <b>{s1}</b> and <b>{s2}</b> have?',
        s: 'C₁{C1}, r₁ = {r1}; C₂{C2}, r₂ = {r2}. d = C₁C₂ = {d}, r₁ + r₂ = {s}, |r₁ − r₂| = {df}. Here {cmp}, so the number of common tangents is {ans}.',
        t: ['Recheck: d > r₁ + r₂ gives 4, d = r₁ + r₂ gives 3, d = |r₁ − r₂| gives 1, d < |r₁ − r₂| gives 0.', 'The radius is √(g² + f² − c), not √(g² + f² + c).', 'There are exactly 2 common tangents only when the circles cut at two points.'] } } },

    { id: 'soc6', type: 'mcq', make(r) {
        for (;;) {
          const X = r.int(-4, 4), Y = r.int(-4, 4), P = r.int(-10, 10);
          if (!X || !Y) continue;
          const D = [ev(r, -4, 4), ev(r, -4, 4), ev(r, -4, 4)], E = [ev(r, -4, 4), ev(r, -4, 4), ev(r, -4, 4)];
          const det = (D[1] - D[0]) * (E[2] - E[0]) - (D[2] - D[0]) * (E[1] - E[0]);
          if (!det) continue;
          const sx = -(D[0] + D[1] + D[2]) / 2, sy = -(E[0] + E[1] + E[2]) / 2;
          if (sx % 3 || sy % 3) continue;
          const c = D.map((_, i) => P - X * X - Y * Y - D[i] * X - E[i] * Y);
          if (c.some((ci, i) => ci >= (D[i] * D[i] + E[i] * E[i]) / 4)) continue;
          const ans = V(pt(X, Y)), w = [V(pt(-X, -Y)), V(pt(sx / 3, sy / 3)), V(pt(0, 0))];
          if (!distinct([ans].concat(w))) continue;
          return { v: { s1: gen(D[0], E[0], c[0]), s2: gen(D[1], E[1], c[1]), s3: gen(D[2], E[2], c[2]),
            l1: ln(D[0] - D[1], E[0] - E[1], c[0] - c[1]), l2: ln(D[1] - D[2], E[1] - E[2], c[1] - c[2]) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The radical centre of the circles <b>{s1}</b>, <b>{s2}</b> and <b>{s3}</b> is',
        s: 'S₁ − S₂ = 0 gives {l1}. S₂ − S₃ = 0 gives {l2}. Solve these two lines: {ans}.',
        t: ['Sign slip while solving; put the point back into both lines to check.', 'The radical centre is not the centroid of the three centres.', 'You dropped the constant terms of the radical axes.'] } } }
  ]);
})();

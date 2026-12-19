// Exam Drill chapter: Circle (AP Inter 2B / JEE Main). Original problems, fresh numbers each time.
(function () {
  const N = DR.n;
  // signed sum of terms [[coef, 'x²'], ...]; coefficient 1 is hidden before a letter
  const ex = ts => { let s = ''; ts.forEach(([c, t]) => { if (!c) return; const a = Math.abs(c), b = (a === 1 && t) ? t : a + t; s += s ? (c < 0 ? ' − ' : ' + ') + b : (c < 0 ? '−' : '') + b; }); return s || '0'; };
  const nums = a => a.map((x, i) => i ? (x < 0 ? ' − ' : ' + ') + Math.abs(x) : N(x)).join('');
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const pt = (x, y) => '(' + N(x) + ', ' + N(y) + ')';
  const circ = (h, k, c) => ex([[1, 'x²'], [1, 'y²'], [-2 * h, 'x'], [-2 * k, 'y'], [c, '']]) + ' = 0';
  const ln = (A, B, C) => { const g = DR.gcd(DR.gcd(A, B), C); A /= g; B /= g; C /= g; if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; C = -C; } return ex([[A, 'x'], [B, 'y'], [C, '']]) + ' = 0'; };
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };
  const sg = r => r.pick([1, -1]);
  const distinct = vals => new Set(vals.map(v => v.k)).size === vals.length;

  DR.add('cir', { subj: 'maths', name: { en: 'Circle' }, sub: { en: 'Centre and radius, tangent length, power of a point, chords, tangents' } }, [
    { id: 'cir1', type: 'mcq', make(r) {
        const h = nz(r, -6, 6), k = nz(r, -6, 6), rad = r.int(2, 7), c = h * h + k * k - rad * rad;
        const C = (x, y, rr) => V('C' + pt(x, y) + ', r = ' + rr);
        return { v: { eq: circ(h, k, c), g: N(-h), f: N(-k), D: N(-2 * h), c: N(c), r2: rad * rad, cx: N(h), cy: N(k) }, ans: C(h, k, rad),
          wr: [[C(-h, -k, rad), 0], [C(h, k, rad * rad), 1], [C(2 * h, 2 * k, rad), 2]] };
      },
      T: { en: { q: 'The centre C and radius r of the circle <b>{eq}</b> are',
        s: 'Compare with x² + y² + 2gx + 2fy + c = 0: g = {g}, f = {f}, c = {c}. Centre (−g, −f) = ({cx}, {cy}). r = √(g² + f² − c) = √{r2}. So {ans}.',
        t: ['The centre is (−g, −f): change the signs of g and f.', 'r² = g² + f² − c = {r2}; you forgot the square root.', 'Halve the coefficient of x first: 2g = {D}, so g = {g}.'] } } },

    { id: 'cir2', type: 'num', make(r) {
        const [rad, L, d] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
        const vs = { 5: [[3, 4], [4, 3], [5, 0], [0, 5]], 10: [[6, 8], [8, 6], [10, 0], [0, 10]], 13: [[5, 12], [12, 5], [13, 0], [0, 13]] }[d];
        const [dx, dy] = r.pick(vs), h = r.int(-3, 3), k = r.int(-3, 3), x1 = h + sg(r) * dx, y1 = k + sg(r) * dy;
        const c = h * h + k * k - rad * rad;
        return { v: { eq: circ(h, k, c), P: pt(x1, y1), S: L * L, wk: nums([x1 * x1, y1 * y1, -2 * h * x1, -2 * k * y1, c].filter(x => x)) }, ans: L,
          wr: [[L * L, 0], [d, 1], [d - rad, 2]] };
      },
      T: { en: { q: 'The length of the tangent from <b>P{P}</b> to the circle <b>{eq}</b> is',
        s: 'Length = √S₁₁. Put P in the left side: S₁₁ = {wk} = {S}. Length = √{S} = {ans}.',
        t: ['S₁₁ = {S} is the square of the length; take the square root.', 'That is the distance from P to the centre. Tangent length = √(d² − r²).', 'd − r is the shortest distance from P to the circle, not the tangent length.'] } } },

    { id: 'cir3', type: 'num', make(r) {
        for (;;) {
          const h = nz(r, -5, 5), k = nz(r, -5, 5), rad = r.int(1, 6), c = h * h + k * k - rad * rad;
          const x1 = r.int(-6, 6), y1 = r.int(-6, 6);
          const S = x1 * x1 + y1 * y1 - 2 * h * x1 - 2 * k * y1 + c;
          if (!c || !S) continue;
          return { v: { eq: circ(h, k, c), P: pt(x1, y1), x1: N(x1), y1: N(y1), wk: nums([x1 * x1, y1 * y1, -2 * h * x1, -2 * k * y1, c].filter(x => x)) }, ans: S,
            wr: [[S - 2 * c, 0], [x1 * x1 + y1 * y1 - h * x1 - k * y1 + c, 1], [-S, 2]] };
        }
      },
      T: { en: { q: 'The power of the point <b>P{P}</b> with respect to the circle <b>{eq}</b> is',
        s: 'Power = S₁₁. Put x = {x1}, y = {y1} in the left side: {wk} = {ans}.',
        t: ['Keep the sign of the constant term c as it is in the equation.', 'Use the full coefficients of x and y: S₁₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c.', 'Power = d² − r² = S₁₁, not r² − d².'] } } },

    { id: 'cir4', type: 'num', make(r) {
        const on = [[3, 4], [4, 3], [5, 0], [0, 5]];
        for (;;) {
          const h = r.int(-3, 3), k = r.int(-3, 3);
          if (!h && !k) continue;
          const non = r.int(1, 2), ps = [];
          for (let i = 0; i < non; i++) { const [a, b] = r.pick(on); ps.push([h + sg(r) * a, k + sg(r) * b]); }
          while (ps.length < 4) { const a = r.int(-7, 7), b = r.int(-7, 7); if (a * a + b * b !== 25) ps.push([h + a, k + b]); }
          const P = r.shuffle(ps), key = P.map(p => p.join()).join(';');
          if (new Set(P.map(p => p.join())).size < 4) continue;
          const S = P.map(([x, y]) => (x - h) * (x - h) + (y - k) * (y - k) - 25);
          const ins = S.filter(s => s < 0).length, onc = S.filter(s => s === 0).length, out = 4 - ins - onc;
          if (!ins || !out) continue;
          const orig = P.filter(([x, y]) => x * x + y * y < 25).length;
          const L = ['A', 'B', 'C', 'D'];
          return { v: { eq: circ(h, k, h * h + k * k - 25), pts: P.map((p, i) => L[i] + pt(p[0], p[1])).join(', '), list: S.map((s, i) => L[i] + ': ' + N(s)).join(', '), cx: N(h), cy: N(k), key }, ans: ins,
            wr: [[ins + onc, 0], [out, 1], [orig, 2]] };
        }
      },
      T: { en: { q: 'How many of the points <b>{pts}</b> lie strictly inside the circle <b>{eq}</b>?',
        s: 'Find S₁₁ for each point: {list}. S₁₁ < 0 inside, S₁₁ = 0 on, S₁₁ > 0 outside. Inside: {ans}.',
        t: ['Points with S₁₁ = 0 lie on the circle, not inside.', 'S₁₁ > 0 means outside. Inside needs S₁₁ < 0.', 'The centre is ({cx}, {cy}), not the origin. Use S₁₁, not x² + y².'] } } },

    { id: 'cir5', type: 'num', make(r) {
        const [p, hc, rad] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
        const [a, b, n] = r.pick([[3, 4, 5], [4, 3, 5], [3, -4, 5], [4, -3, 5], [1, 0, 1], [0, 1, 1]]);
        const h = r.int(-4, 4), k = r.int(-4, 4), s = sg(r), C = s * p * n - a * h - b * k;
        return { v: { ln: ln(a, b, C), eq: circ(h, k, h * h + k * k - rad * rad), cx: N(h), cy: N(k), r: rad, r2: rad * rad, p, p2: p * p, n, num: N(s * p * n) }, ans: 2 * hc,
          wr: [[hc, 0], [2 * (rad - p), 1], [2 * rad, 2]] };
      },
      T: { en: { q: 'The length of the chord cut off by the line <b>{ln}</b> on the circle <b>{eq}</b> is',
        s: 'Centre ({cx}, {cy}), r = {r}. Distance from the centre to the line: p = |{num}| ⁄ {n} = {p}. Chord = 2√(r² − p²) = 2√({r2} − {p2}) = {ans}.',
        t: ['√(r² − p²) is half the chord; double it.', 'Use Pythagoras: half chord = √(r² − p²), not r − p.', 'The chord equals the diameter only if the line passes through the centre.'] } } },

    { id: 'cir6', type: 'mcq', make(r) {
        for (;;) {
          const h = r.int(-4, 4), k = r.int(-4, 4);
          if (!h || !k) continue;
          const [ax, ay] = r.pick([[3, 4], [4, 3]]), dx = sg(r) * ax, dy = sg(r) * ay, x1 = h + dx, y1 = k + dy, c = h * h + k * k - 25;
          const ans = V(ln(dx, dy, -(dx * x1 + dy * y1)));
          const w = [V(ln(dy, -dx, -(dy * x1 - dx * y1))), V(ln(x1, y1, -25)), V(ln(x1 + h, y1 + k, h * x1 + k * y1 + c))];
          if (!distinct([ans].concat(w))) continue;
          return { v: { eq: circ(h, k, c), P: pt(x1, y1), g: N(-h), f: N(-k), c: N(c), gw: N(h) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The equation of the tangent to the circle <b>{eq}</b> at the point <b>{P}</b> is',
        s: 'Tangent at (x₁, y₁): S₁ = 0, i.e. xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0 with g = {g}, f = {f}, c = {c}. Simplify: {ans}.',
        t: ['That line passes through the centre: it is the normal at P.', 'xx₁ + yy₁ = r² works only for a circle with centre at the origin.', 'Sign slip: g = {g} (half the coefficient of x), not {gw}.'] } } }
  ]);
})();

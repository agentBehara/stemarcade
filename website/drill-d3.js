// Exam Drill chapter: 3D Coordinates and Direction Cosines (AP Inter 1B / JEE Main). Original problems.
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
  const dr = r => { const q = r.pick(QD), v = r.shuffle(q.slice(0, 3)).map(x => (r() < .5 ? -x : x)); return [v, q[3]]; };
  const P3 = a => pt(...a);
  const rnd = r => [r.int(-5, 5), r.int(-5, 5), r.int(-5, 5)];
  const tx = a => a.map(N).join(', ');

  DR.add('d3', { subj: 'maths', name: { en: '3D Coordinates and Direction Cosines' }, sub: { en: 'Distance, section formula, centroid, direction cosines and ratios, angle between lines' } }, [
    { id: 'd31', type: 'num', make(r) {
        for (;;) {
          const [d, m] = dr(r), A = rnd(r), B = A.map((x, k) => x + d[k]);
          const sm = A.reduce((s, x, k) => s + (x + B[k]) ** 2, 0);
          const w = [m * m, Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]), sd(1, sm, 1)];
          if (B.some(x => Math.abs(x) > 12) || !diff([m].concat(w)) || Math.abs(w[2].x - m) < 0.1) continue;
          return { v: { A: tx(A), B: tx(B), sq: d.map(x => Math.abs(x) + '²').join(' + '), m2: m * m }, ans: m, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the distance between A(<b>{A}</b>) and B(<b>{B}</b>).',
        s: 'AB = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²) = √({sq}) = √{m2} = {ans}.',
        t: ['You forgot the square root.', 'Square the differences, add, then take the square root. Do not just add the differences.', 'Use the differences of the coordinates, not their sums.'] } } },

    { id: 'd32', type: 'mcq', make(r) {
        for (;;) {
          const [m, n] = r.pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), A = rnd(r), u = [r.int(-2, 2), r.int(-2, 2), r.int(-2, 2)];
          if (!u.some(x => x)) continue;
          const B = A.map((x, k) => x + (m + n) * u[k]);
          const ans = P3(A.map((x, k) => x + m * u[k])), w = [P3(A.map((x, k) => x + n * u[k])), ptf(A.map((x, k) => x + B[k]), 2), ptf(A.map((x, k) => m * B[k] - n * x), m - n)];
          if (!diff([ans].concat(w))) continue;
          return { v: { A: tx(A), B: tx(B), m, n, s: m + n }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the point that divides the line joining A(<b>{A}</b>) and B(<b>{B}</b>) internally in the ratio <b>{m} : {n}</b>.',
        s: 'P = (mB + nA) ⁄ (m + n) = ({m}·B + {n}·A) ⁄ {s}. Do this for each coordinate: {ans}.',
        t: ['m goes with B and n goes with A. You swapped them.', 'That is the midpoint; it is right only for the ratio 1 : 1.', 'That is the external division formula (mB − nA) ⁄ (m − n).'] } } },

    { id: 'd33', type: 'mcq', make(r) {
        for (;;) {
          const A = rnd(r), B = rnd(r), G = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], C = G.map((g, k) => 3 * g - A[k] - B[k]);
          if (C.some(x => Math.abs(x) > 15)) continue;
          const ans = P3(C), w = [P3(G.map((g, k) => g - A[k] - B[k])), ptf(G.map((g, k) => g + A[k] + B[k]), 3), P3(G.map((g, k) => 2 * g - A[k]))];
          if (!diff([ans].concat(w))) continue;
          return { v: { A: tx(A), B: tx(B), G: tx(G) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The centroid of triangle ABC is G(<b>{G}</b>). A = (<b>{A}</b>) and B = (<b>{B}</b>). Find C.',
        s: 'G = (A + B + C) ⁄ 3, so C = 3G − A − B for each coordinate: {ans}.',
        t: ['Multiply G by 3 first: C = 3G − A − B.', 'G is not the average of A, B and G. Use G = (A + B + C) ⁄ 3.', 'G is not the midpoint of AC; it divides each median in the ratio 2 : 1.'] } } },

    { id: 'd34', type: 'mcq', make(r) {
        for (;;) {
          const [d, m] = dr(r), A = rnd(r), B = A.map((x, k) => x + d[k]), S1 = Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]);
          if (B.some(x => Math.abs(x) > 12)) continue;
          const ans = ptf(d, m), w = [ptf(d, m * m), ptf(d, S1), P3(d)];
          if (!diff([ans].concat(w))) continue;
          return { v: { A: tx(A), B: tx(B), d: tx(d), m2: m * m, m }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Find the direction cosines of the line from A(<b>{A}</b>) to B(<b>{B}</b>).',
        s: 'Direction ratios: B − A = ({d}). Length = √{m2} = {m}. Divide each by {m}: {ans}.',
        t: ['Divide by √(a² + b² + c²), not by a² + b² + c².', 'Divide by √(a² + b² + c²), not by the sum of the ratios.', 'Those are direction ratios. Direction cosines have l² + m² + n² = 1.'] } } },

    { id: 'd35', type: 'mcq', make(r) {
        for (;;) {
          const [u, p] = dr(r), [v, q] = dr(r), dt = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], D = Math.abs(dt);
          if (!dt) continue;
          const ans = fr(D, p * q), w = [D, fr(D, p + q), fr(-D, p * q)];
          if (!diff([ans].concat(w))) continue;
          return { v: { u: tx(u), v: tx(v), dt: N(dt), p, q }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Two lines have direction ratios (<b>{u}</b>) and (<b>{v}</b>). If θ is the acute angle between them, find cos θ.',
        s: 'cos θ = |a₁a₂ + b₁b₂ + c₁c₂| ⁄ (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²)) = |{dt}| ⁄ ({p} × {q}) = {ans}.',
        t: ['You forgot to divide by the lengths of the two direction ratios.', 'Multiply the two lengths in the bottom, do not add them.', 'For the acute angle take the absolute value, so cos θ is positive.'] } } },

    { id: 'd36', type: 'mcq', make(r) {
        for (;;) {
          const q = r.pick(QD), o = r.shuffle(q.slice(0, 3)), l = o[0] * (r() < .5 ? -1 : 1), m = o[1] * (r() < .5 ? -1 : 1), n = o[2], d = q[3];
          const ans = fr(n, d), w = [fr(d - l - m, d), fr(n * n, d * d), sd(1, 2 * d * d - l * l - m * m, d)];
          if (!diff([ans].concat(w))) continue;
          return { v: { l: fr(l, d), m: fr(m, d), l2: fr(l * l, d * d), m2: fr(m * m, d * d), n2: fr(n * n, d * d) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A line makes angles α, β, γ with the x, y, z axes. cos α = <b>{l}</b>, cos β = <b>{m}</b> and γ is acute. Find cos γ.',
        s: 'cos²α + cos²β + cos²γ = 1. cos²γ = 1 − {l2} − {m2} = {n2}. γ is acute, so cos γ = {ans}.',
        t: ['The rule uses squares: cos²α + cos²β + cos²γ = 1.', 'That is cos²γ; take the square root.', 'The cosines satisfy cos²α + cos²β + cos²γ = 1. The sum of the sin² terms is 2.'] } } }
  ]);
})();

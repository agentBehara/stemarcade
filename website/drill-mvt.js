// Exam Drill chapter: Mean Value Theorems, Maxima and Minima (AP Inter 1B / JEE Main). Original problems.
(function () {
  const N = DR.n;
  const sg = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = (cs, ps) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const p = ps[k]; const x = p === 0 ? '' : p === 1 ? 'x' : 'x' + (p === 2 ? '²' : '³'); s += p === 0 ? (c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '')) + Math.abs(c) : sg(c, !s) + x; }); return s || '0'; };
  const R2 = x => Math.round(x * 100) / 100;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.011, Math.abs(a) * 0.005) + 0.002);
  const fac = p => (p === 0 ? 'x' : '(x ' + (p > 0 ? '−' : '+') + ' ' + Math.abs(p) + ')');

  // LMVT cases for f(x) = x³ + px² + qx on [a, b] with exactly one whole-number c inside
  const LM = [];
  for (let p = -3; p <= 3; p++) for (let a = -3; a <= 2; a++) for (let b = a + 2; b <= a + 5; b++) {
    const K = a * a + a * b + b * b + p * (a + b); // f′(c) - q must equal K: 3c² + 2pc − K = 0
    const D = 4 * p * p + 12 * K; if (D < 0) continue;
    const sq = Math.sqrt(D), r1 = (-2 * p + sq) / 6, r2 = (-2 * p - sq) / 6;
    const ins = [r1, r2].filter(c => c > a && c < b);
    if (ins.length !== 1) continue;
    const c = ins[0], o = c === r1 ? r2 : r1;
    if (Math.abs(c - Math.round(c)) > 1e-9 || c === (a + b) / 2) continue;
    LM.push([p, a, b, Math.round(c), R2(o)]);
  }

  DR.add('mvt', { subj: 'maths', name: { en: 'Mean Value Theorems, Maxima and Minima' }, sub: { en: 'Rolle’s and Lagrange’s theorems, greatest and least values, optimisation' } }, [
    { id: 'mvt1', type: 'num', make(r) {
        const p = r.int(-3, 2), k = r.int(1, 2), q = p + 3 * k;
        return { v: { f: q === 0 ? 'x' + fac(p) + '²' : (p === 0 ? 'x²' : fac(p) + '²') + fac(q), p: N(p), q: N(q), s: N(p + 2 * q), g: poly([3, -(p + 2 * q)], [1, 0]), f1: fac(p) },
          ans: p + 2 * k, wr: [[(p + q) / 2, 0], [p, 1], [p + k, 2]] };
      },
      T: { en: { q: 'Find c of Rolle’s theorem for <b>f(x) = {f}</b> on [{p}, {q}].',
        s: 'f({p}) = f({q}) = 0. f′(x) = {f1}({g}). f′(c) = 0 gives c = {p} or c = {ans}. Only {ans} lies inside ({p}, {q}).',
        t: ['The midpoint works only for quadratics. Solve f′(c) = 0.', 'c must lie strictly inside the interval, not at an end.', 'Recheck f′: for (x − p)²(x − q) it is (x − p)(3x − p − 2q), so c = (p + 2q) ⁄ 3.'] } } },

    { id: 'mvt2', type: 'num', make(r) {
        let p, a, b, c, o, q, m;
        do { [p, a, b, c, o] = r.pick(LM); q = r.int(-5, 5); m = a * a + a * b + b * b + p * (a + b) + q; } while (!far(c, [(a + b) / 2, o, m]));
        return { v: { f: poly([1, p, q], [3, 2, 1]), fd: poly([3, 2 * p, q], [2, 1, 0]).replace(/x/g, 'c'), a: N(a), b: N(b), ba: b - a, m: N(m), o: N(o) }, ans: c, wr: [[(a + b) / 2, 0], [o, 1], [m, 2]] };
      },
      T: { en: { q: 'Find c of Lagrange’s mean value theorem for <b>f(x) = {f}</b> on [{a}, {b}].',
        s: '(f({b}) − f({a})) ⁄ {ba} = {m}. Solve f′(c) = {fd} = {m}: c = {ans} or c = {o}. Only {ans} lies in ({a}, {b}).',
        t: ['The midpoint works only for quadratics, not cubics.', 'That root lies outside ({a}, {b}).', 'That is the slope of the chord, f′(c), not c.'] } } },

    { id: 'mvt3', type: 'num', make(r) {
        let a, b, lo, hi, d, f, xs, best, worst, alt, ans;
        do {
          a = r.int(-2, 1); b = a + r.int(1, 3); lo = a - r.int(1, 2); hi = b + r.int(1, 2); d = r.int(-5, 5);
          f = x => 2 * x ** 3 - 3 * (a + b) * x * x + 6 * a * b * x + d;
          xs = [lo, a, b, hi]; best = xs.reduce((u, x) => (f(x) > f(u) ? x : u), lo); worst = xs.reduce((u, x) => (f(x) < f(u) ? x : u), lo);
          ans = f(best); alt = (best === a || best === b) ? Math.max(f(lo), f(hi)) : f(a);
        } while (!far(ans, [best, f(worst), alt]) || new Set([best, f(worst), alt]).size < 3 || Math.abs(ans) > 200);
        return { v: { f: poly([2, -3 * (a + b), 6 * a * b, d], [3, 2, 1, 0]), fd: '6' + fac(a) + fac(b), lo: N(lo), hi: N(hi), a: N(a), b: N(b),
          fl: N(f(lo)), fa: N(f(a)), fb: N(f(b)), fh: N(f(hi)) }, ans, wr: [[best, 0], [f(worst), 1], [alt, 2]] };
      },
      T: { en: { q: 'Find the greatest value of <b>f(x) = {f}</b> on [{lo}, {hi}].',
        s: 'f′(x) = {fd} = 0 at x = {a}, {b}. Values: f({lo}) = {fl}, f({a}) = {fa}, f({b}) = {fb}, f({hi}) = {fh}. The greatest is {ans}.',
        t: ['That is the x where the greatest value occurs; give f(x).', 'That is the least value.', 'Compare f at the turning points and at both ends of the interval.'] } } },

    { id: 'mvt4', type: 'num', unit: 'cm³', make(r) {
        const j = r.int(1, 5);
        return { v: { S: 6 * j, j, b: 4 * j }, ans: 16 * j ** 3, wr: [[13.5 * j ** 3, 0], [25 * j ** 3, 1], [j, 2]] };
      },
      T: { en: { q: 'Equal squares are cut from the corners of a square sheet of side <b>{S} cm</b> and the sides are folded up to make an open box. Find the greatest volume of the box.',
        s: 'Cut side x: V = x({S} − 2x)². V′ = ({S} − 2x)({S} − 6x) = 0 gives x = {j} (x = {S}/2 gives no box). V = {j} × {b}² = {ans} cm³.',
        t: ['x = S/4 is a guess. Solve V′ = 0: x = S/6.', 'Cutting from both ends removes 2x from each side, not x.', 'That is the side of the cut square, not the volume.'] } } },

    { id: 'mvt5', type: 'num', unit: 'm²', make(r) {
        const L = r.pick([40, 60, 80, 100, 120, 200]);
        return { v: { L, h: L / 2, q: L / 4 }, ans: L * L / 8, wr: [[L * L / 16, 0], [R2(L * L / 9), 1], [L / 2, 2]] };
      },
      T: { en: { q: 'A farmer has <b>{L} m</b> of fencing to enclose a rectangular field beside a straight river. No fence is needed along the river. Find the greatest area.',
        s: 'Let the two sides from the river be x. Then the side along the river is {L} − 2x. A = x({L} − 2x), A′ = {L} − 4x = 0 gives x = {q}. A = {q} × {h} = {ans} m².',
        t: ['That is for fencing all four sides. Here the river side needs no fence.', 'The best field is not a square here: x = {L}/4, not {L}/3.', 'That is the length of the river side, not the area.'] } } },

    { id: 'mvt6', type: 'num', make(r) {
        const j = r.int(2, 8), S = 3 * j;
        return { v: { S, S2: 2 * S, j, y: 2 * j }, ans: 4 * j ** 3, wr: [[R2(S ** 3 / 8), 0], [R2(S * S / 4), 1], [2 * j, 2]] };
      },
      T: { en: { q: 'Two positive numbers x and y add up to <b>{S}</b>. Find the greatest value of <b>xy²</b>.',
        s: 'P = (S − y)y² with S = {S}. P′ = {S2}y − 3y² = 0 gives y = {y}, x = {j}. P = {j} × {y}² = {ans}.',
        t: ['Equal halves maximise xy, not xy². Solve dP/dy = 0.', 'That is the greatest value of xy, not xy².', 'That is y, the number; find the product xy².'] } } }
  ]);
})();

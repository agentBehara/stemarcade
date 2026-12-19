// Exam Drill chapter: Parabola (AP Inter 2B / JEE Main). Original problems, fresh numbers each time.
(function () {
  const N = DR.n, fr = DR.fr;
  const ex = ts => { let s = ''; ts.forEach(([c, t]) => { if (!c) return; const a = Math.abs(c), b = (a === 1 && t) ? t : a + t; s += s ? (c < 0 ? ' − ' : ' + ') + b : (c < 0 ? '−' : '') + b; }); return s || '0'; };
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const pt = (x, y) => '(' + N(x) + ', ' + N(y) + ')';
  const sh = (v, k) => k ? '(' + v + (k > 0 ? ' − ' : ' + ') + Math.abs(k) + ')' : v; // (x − h)
  const sq = (v, k) => k ? sh(v, k) + '²' : v + '²';
  const lin = (c, v, k) => N(c) + sh(v, k); // c(x − h)
  const sg = r => r.pick([1, -1]);
  const distinct = vals => new Set(vals.map(v => v.k)).size === vals.length;
  // a parabola with vertex (h, k): axis 'x' → (y − k)² = 4sa(x − h); axis 'y' → (x − h)² = 4sa(y − k)
  const para = (r) => {
    let h, k; do { h = r.int(-5, 5); k = r.int(-5, 5); } while (!h || !k);
    const ax = r.pick(['x', 'y']), s = sg(r), a = r.int(1, 5), X = ax === 'x';
    const eq = X ? sq('y', k) + ' = ' + lin(4 * s * a, 'x', h) : sq('x', h) + ' = ' + lin(4 * s * a, 'y', k);
    const std = X ? 'Y² = ' + N(4 * s * a) + 'X' : 'X² = ' + N(4 * s * a) + 'Y';
    return { h, k, ax, s, a, X, eq, std, sv: X ? 'y' : 'x' };
  };

  DR.add('par', { subj: 'maths', name: { en: 'Parabola' }, sub: { en: 'Focus, directrix, latus rectum, focal distance, parametric points, tangents' } }, [
    { id: 'par1', type: 'mcq', make(r) {
        for (;;) {
          const P = para(r), { h, k, s, a, X } = P;
          const ans = V(X ? pt(h + s * a, k) : pt(h, k + s * a));
          const w = [V(X ? pt(h + 4 * s * a, k) : pt(h, k + 4 * s * a)), V(X ? pt(s * a, 0) : pt(0, s * a)), V(X ? pt(h, k + s * a) : pt(h + s * a, k))];
          if (!distinct([ans].concat(w))) continue;
          return { v: { eq: P.eq, std: P.std, fstd: X ? pt(s * a, 0) : pt(0, s * a), h: N(h), k: N(k), fa: 4 * a, a, sv: P.sv, ax: P.ax }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The focus of the parabola <b>{eq}</b> is',
        s: 'Shift the origin to the vertex ({h}, {k}): {std}. Its focus is {fstd} in X, Y. Shift back: {ans}.',
        t: ['4a = {fa}, so a = {a}; you used 4a as a.', 'Shift back: the vertex is ({h}, {k}), not the origin.', 'The squared term is in {sv}, so the axis is parallel to the {ax}-axis.'] } } },

    { id: 'par2', type: 'mcq', make(r) {
        for (;;) {
          const P = para(r), { h, k, s, a, X } = P, dv = X ? 'x' : 'y', o = X ? h : k;
          const ans = V(dv + ' = ' + N(o - s * a));
          const w = [V(dv + ' = ' + N(o + s * a)), V(dv + ' = ' + N(o - 4 * s * a)), V((X ? 'y' : 'x') + ' = ' + N((X ? k : h) - s * a))];
          if (!distinct([ans].concat(w))) continue;
          return { v: { eq: P.eq, std: P.std, dstd: (X ? 'X' : 'Y') + ' = ' + N(-s * a), h: N(h), k: N(k), fa: 4 * a, a, ax: P.ax, dv }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The directrix of the parabola <b>{eq}</b> is',
        s: 'Shift the origin to the vertex ({h}, {k}): {std}. Its directrix is {dstd}. Shift back: {ans}.',
        t: ['That line passes through the focus. The directrix is on the other side of the vertex.', 'a = {a}, not 4a = {fa}.', 'The axis is parallel to the {ax}-axis, so the directrix is a line {dv} = constant.'] } } },

    { id: 'par3', type: 'num', make(r) {
        for (;;) {
          const P = para(r), { h, k, s, a, X } = P;
          const D = X ? -2 * k : -2 * h, E = -4 * s * a, F = X ? k * k + 4 * s * a * h : h * h + 4 * s * a * k;
          if (Math.abs(D) === 4 * a) continue;
          const eq = X ? ex([[1, 'y²'], [D, 'y'], [E, 'x'], [F, '']]) + ' = 0' : ex([[1, 'x²'], [D, 'x'], [E, 'y'], [F, '']]) + ' = 0';
          return { v: { eq, std: P.eq, sv: P.sv, lv: P.ax }, ans: 4 * a, wr: [[a, 0], [2 * a, 1], [Math.abs(D), 2]] };
        }
      },
      T: { en: { q: 'The length of the latus rectum of the parabola <b>{eq}</b> is',
        s: 'Complete the square: {std}. Latus rectum = |4a| = {ans}.',
        t: ['That is a. The latus rectum is 4a.', '2a is half the latus rectum.', 'The coefficient of {sv} only moves the vertex; 4a comes from the {lv} term.'] } } },

    { id: 'par4', type: 'num', make(r) {
        const a = r.int(1, 4), t = r.int(1, 3) * sg(r), s = sg(r), X = r() < 0.5;
        const u = s * a * t * t, w = 2 * a * t; // coordinate along the axis, and across it
        const eq = X ? 'y² = ' + N(4 * s * a) + 'x' : 'x² = ' + N(4 * s * a) + 'y';
        return { v: { eq, P: X ? pt(u, w) : pt(w, u), a, fa: 4 * a, U: a * t * t, cv: X ? 'x₁' : 'y₁' }, ans: a * t * t + a,
          wr: [[a * t * t - a, 0], [a * t * t + 4 * a, 1], [Math.abs(w) + a, 2]] };
      },
      T: { en: { q: '<b>P{P}</b> is a point on the parabola <b>{eq}</b> with focus S. Find <b>SP</b>.',
        s: 'Here a = {a}. SP = distance of P from the directrix = |{cv}| + a = {U} + {a} = {ans}.',
        t: ['SP = |{cv}| + a, not |{cv}| − a.', 'a = {a}; you used 4a = {fa}.', 'Use the coordinate along the axis ({cv}), not the other one.'] } } },

    { id: 'par5', type: 'num', make(r) {
        const a = r.int(1, 4), t = r.int(1, 5) * sg(r), s = sg(r), X = r() < 0.5;
        const u = s * a * t * t, w = 2 * a * t;
        const eq = X ? 'y² = ' + N(4 * s * a) + 'x' : 'x² = ' + N(4 * s * a) + 'y';
        const form = X ? '(' + (s < 0 ? '−' : '') + 'at², 2at)' : '(2at, ' + (s < 0 ? '−' : '') + 'at²)';
        return { v: { eq, P: X ? pt(u, w) : pt(w, u), form, a, a2: 2 * a, cv: X ? 'y' : 'x', cvv: N(w) }, ans: t,
          wr: [[2 * t, 0], [-t, 1], [t / 2, 2]] };
      },
      T: { en: { q: 'The point <b>{P}</b> lies on the parabola <b>{eq}</b>. Writing its points as {form}, find the parameter <b>t</b> of this point.',
        s: 'Here a = {a}. Compare {cv} = 2at: {cvv} = {a2}t, so t = {ans}.',
        t: ['The coordinate is 2at, so divide by 2a = {a2}, not by a.', 'Check the sign: t has the same sign as {cv} = {cvv}.', 'Divide by 2a = {a2}, not by 4a.'] } } },

    { id: 'par6', type: 'mcq', make(r) {
        const a = r.int(1, 6), m = r.int(1, 4) * sg(r);
        return { v: { mx: ex([[m, 'x']]), eq: 'y² = ' + 4 * a + 'x', a, fa: 4 * a, m: N(m) }, ans: fr(a, m),
          wr: [[fr(a * m, 1), 0], [fr(4 * a, m), 1], [fr(-a, m), 2], [fr(m, a), 0]] };
      },
      T: { en: { q: 'The line <b>y = {mx} + c</b> touches the parabola <b>{eq}</b>. Then c =',
        s: 'y = mx + c touches y² = 4ax when c = a/m. Here a = {a}, m = {m}, so c = {ans}.',
        t: ['The condition is c = a/m: divide a by m.', '4a = {fa}, so a = {a}; use a, not 4a.', 'Sign: for y² = 4ax the condition is c = +a/m.'] } } }
  ]);
})();

// Exam Drill chapter: Tangents and Normals (AP Inter 1B / JEE Main). Original problems.
(function () {
  const fr = DR.fr, N = DR.n;
  const sg = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = (cs, ps) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const p = ps[k]; const x = p === 0 ? '' : p === 1 ? 'x' : 'x' + (p === 2 ? '²' : '³'); s += p === 0 ? (c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '')) + Math.abs(c) : sg(c, !s) + x; }); return s || '0'; };
  const R2 = x => Math.round(x * 100) / 100;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.011, Math.abs(a) * 0.005) + 0.002);
  const X = v => (v && typeof v === 'object' ? v.x : v);
  const uniq = (a, wr) => new Set([a].concat(wr.map(w => w[0])).map(v => X(v).toFixed(6))).size === wr.length + 1;
  // a line y = mx + c, or a point (x, y), as an answer value
  const eq = (m, c) => ({ h: 'y = ' + poly([m, c], [1, 0]), k: 'e' + m + '_' + c, x: m * 1000 + c });
  const pt = (x, y) => ({ h: '(' + N(x) + ', ' + N(y) + ')', k: 'p' + x + '_' + y, x: x * 10000 + y });

  DR.add('tan', { subj: 'maths', name: { en: 'Tangents and Normals' }, sub: { en: 'Slopes, equations of tangents, angle between curves, subtangent and subnormal' } }, [
    { id: 'tan1', type: 'mcq', make(r) {
        let a, b, c, d, p, m;
        do { a = r.int(0, 1); b = r.int(-3, 3); c = r.int(-5, 5); d = r.int(-5, 5); p = r.int(-2, 2); m = 3 * a * p * p + 2 * b * p + c; }
        while ((!a && !b) || Math.abs(m) < 2);
        return { v: { f: poly([a, b, c, d], [3, 2, 1, 0]), fd: poly([3 * a, 2 * b, c], [2, 1, 0]), p: N(p), m: N(m) }, ans: fr(-1, m), wr: [[m, 0], [fr(1, m), 1], [-m, 2]] };
      },
      T: { en: { q: 'Find the slope of the normal to <b>y = {f}</b> at the point where x = <b>{p}</b>.',
        s: 'dy/dx = {fd}. At x = {p} the tangent has slope {m}. The normal is perpendicular, so its slope = −1 ⁄ ({m}) = {ans}.',
        t: ['That is the slope of the tangent. The normal is perpendicular to it.', 'Perpendicular slopes multiply to −1: you missed the minus sign.', 'Take the negative reciprocal, not just the negative.'] } } },

    { id: 'tan2', type: 'mcq', make(r) {
        let a, b, c, p, m, y0, wr;
        do {
          a = r.int(1, 2); b = r.int(-4, 4); c = r.int(-5, 5); p = r.int(-3, 3) || 2; m = 2 * a * p + b; y0 = a * p * p + b * p + c;
          wr = [[eq(m, y0 + m * p), 0], [eq(b, y0 - b * p), 1], [eq(m, c), 2]];
        } while (!uniq(eq(m, y0 - m * p), wr));
        return { v: { f: poly([a, b, c], [2, 1, 0]), fd: poly([2 * a, b], [1, 0]), p: N(p), y0: N(y0), m: N(m) }, ans: eq(m, y0 - m * p), wr };
      },
      T: { en: { q: 'Find the equation of the tangent to <b>y = {f}</b> at the point ({p}, {y0}).',
        s: 'dy/dx = {fd}, so the slope at x = {p} is {m}. Tangent: y − y₁ = m(x − x₁) with (x₁, y₁) = ({p}, {y0}). This simplifies to {ans}.',
        t: ['Sign slip in y − y₁ = m(x − x₁): it is x minus x₁.', 'The slope is dy/dx at x = {p}, not the coefficient of x in the curve.', 'The tangent does not keep the curve’s constant term; find c from the point of contact.'] } } },

    { id: 'tan3', type: 'mcq', make(r) {
        let a, b, s;
        do { a = r.int(1, 3); b = r.int(1, 3); s = r.int(1, 2); } while (a === b);
        const c = (a + b) * s * s, num = 2 * s * (a + b), den = 4 * a * b * s * s - 1;
        return { v: { c1: poly([a], [2]), c2: c + ' − ' + (b === 1 ? '' : b) + 'x²', s, y0: a * s * s, m1: 2 * a * s, m2: N(-2 * b * s), num, den },
          ans: fr(num, den), wr: [[fr(num, den + 2), 0], [fr(Math.abs(2 * s * (a - b)), den), 1], [fr(den, num), 2]] };
      },
      T: { en: { q: 'The curves <b>y = {c1}</b> and <b>y = {c2}</b> meet at ({s}, {y0}). Find tan θ, where θ is the acute angle between them there.',
        s: 'Slopes at x = {s}: m₁ = {m1}, m₂ = {m2}. tan θ = |(m₁ − m₂) ⁄ (1 + m₁m₂)| = {num} ⁄ {den} = {ans}.',
        t: ['The formula has 1 + m₁m₂ below; with m₁m₂ negative this is 1 minus a number.', 'm₂ is negative, so m₁ − m₂ adds the sizes of the slopes.', 'Upside down: that is cot θ.'] } } },

    { id: 'tan4', type: 'mcq', make(r) {
        let a, b, s, y0, m, st, wr, ans;
        do {
          a = r.int(1, 3); b = r.int(0, 6); s = r.int(1, 3); y0 = a * s * s + b; m = 2 * a * s; st = r.int(0, 1);
          ans = st ? y0 * m : fr(y0, m);
          wr = [[st ? fr(y0, m) : y0 * m, 0], [m, 1], [st ? s * m : fr(s, m), 2]];
        } while (!uniq(ans, wr));
        return { v: { kindI: st, f: poly([a, b], [2, 0]), s, y0, m }, ans, wr };
      },
      T: { en: { w: { kind: ['subtangent', 'subnormal'] }, q: 'Find the length of the {kind} to <b>y = {f}</b> at the point where x = <b>{s}</b>.',
        s: 'At x = {s}: y = {y0}, dy/dx = {m}. Subtangent = y ⁄ (dy/dx), subnormal = y × (dy/dx). The {kind} = {ans}.',
        t: ['You swapped them: subtangent = y ⁄ y′, subnormal = y × y′.', 'The slope itself is not a length. Combine it with y.', 'Use the y-coordinate of the point, not x.'] } } },

    { id: 'tan5', type: 'mcq', make(r) {
        let x0, k, b, c, d, f, wr;
        do {
          x0 = r.int(-3, 3); k = 2 * r.int(-3, 3); b = k - 2 * x0; c = r.int(-5, 5); d = r.int(-5, 5);
          f = x => x * x + b * x + c;
          wr = [[pt(-b / 2, f(-b / 2)), 0], [pt(x0, k * x0 + d), 1], [pt(k - b, f(k - b)), 2]];
        } while (!k || !uniq(pt(x0, f(x0)), wr));
        return { v: { f: poly([1, b, c], [2, 1, 0]), fd: poly([2, b], [1, 0]), l: poly([k, d], [1, 0]), k: N(k), x0: N(x0) }, ans: pt(x0, f(x0)), wr };
      },
      T: { en: { q: 'At which point on <b>y = {f}</b> is the tangent parallel to the line <b>y = {l}</b>?',
        s: 'Parallel lines have equal slopes: dy/dx = {fd} = {k}, so x = {x0}. Put it in the curve to get y. Point: {ans}.',
        t: ['That is where the tangent is horizontal (slope 0). The slope must be {k}.', 'The point lies on the curve, so find y from the curve, not from the line.', 'd/dx (x²) = 2x: you dropped the 2.'] } } },

    { id: 'tan6', type: 'num', make(r) {
        let a, c, s, y0, m, ans, w;
        do {
          a = r.int(1, 3); c = r.int(0, 3); s = r.pick([1, 2, -1, -2]); y0 = a * s * s + c; m = 2 * a * s; ans = s + m * y0;
          w = [R2(s - y0 / m), s - m * y0, R2(y0 + s / m)];
        } while (!far(ans, w) || new Set(w).size < 3);
        return { v: { f: poly([a, c], [2, 0]), s: N(s), y0, m: N(m) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'The normal to <b>y = {f}</b> at the point where x = <b>{s}</b> meets the x-axis at x = ?',
        s: 'Point ({s}, {y0}), tangent slope m = {m}, so the normal has slope −1 ⁄ m. Normal: y − y₁ = (−1 ⁄ m)(x − x₁). Put y = 0: x = x₁ + m·y₁ = {ans}.',
        t: ['That is where the tangent meets the x-axis, not the normal.', 'Sign slip: with slope −1/m, putting y = 0 gives x = x₁ + m·y₁.', 'That is where the normal meets the y-axis.'] } } }
  ]);
})();
